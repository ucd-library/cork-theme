# Cork Theme

IN ACTIVE DEVELOPMENT

`@ucd-lib/cork-theme` is the UC Davis Library's brand theme for web applications: the official UC Davis styles, with Library additions, compiled stylesheets and Lit style modules, plus a library of UC Davis-branded Lit web components. 

This repo holds:
- The package (`services/package`)
- Generated docs for the package and associated extensions (`docs/`)
- The [docs site](https://cork-theme.library.ucdavis.edu) that demos it (`services/client`)
- CLI tools for maintaining the package (`services/package-tools`)

For more information about using `@ucd-lib/cork-theme`, see the [docs site](https://cork-theme.library.ucdavis.edu).

Working on it with an AI agent? [AGENTS.md](AGENTS.md) has the conventions and gotchas, and `.claude/skills/` has step-by-step skills (adding an element, checking in a browser, the styles docs). Claude Code reads both automatically, through `CLAUDE.md`. For apps that *use* cork-theme, `skills/` has skills for their agents (see [For AI agents](docs/getting-started/readme.md#for-ai-agents)).

## Contents

- [Local Development](#local-development)
  - [Starting Local Dev Environment](#starting-local-dev-environment)
  - [Docs Search](#docs-search)
  - [Merging Campus (IET) Styles](#merging-campus-iet-styles)
    - [1. Check for updates](#1-check-for-updates)
    - [2. Read the report](#2-read-the-report)
    - [3. Share the update](#3-share-the-update)
    - [4. Merge](#4-merge)
    - [5. Rebuild and review](#5-rebuild-and-review)
    - [6. Add, Commit, and Push](#6-add-commit-and-push)
    - [Notes](#notes)
  - [Web Awesome Tokens](#web-awesome-tokens)
  - [Generating Docs](#generating-docs)
    - [Markdown](#markdown)
    - [Styles Docs](#styles-docs)
    - [Custom Element Manifest](#custom-element-manifest)
  - [Extensions](#extensions)
    - [Adding an extension](#adding-an-extension)
    - [cork-theme's own notes about an extension](#cork-themes-own-notes-about-an-extension)
    - [Developing an extension locally](#developing-an-extension-locally)
    - [Releasing an extension's changes to the docs site](#releasing-an-extensions-changes-to-the-docs-site)
    - [Peer ranges](#peer-ranges)
  - [Docs in the npm package](#docs-in-the-npm-package)
  - [Element Demos](#element-demos)
- [Releasing a New Version](#releasing-a-new-version)
  - [1. Choose the version](#1-choose-the-version)
  - [2. Bump it](#2-bump-it)
  - [3. Regenerate](#3-regenerate)
  - [4. Commit and tag](#4-commit-and-tag)
  - [5. Publish to npm](#5-publish-to-npm)
  - [6. Build and upload the bundles](#6-build-and-upload-the-bundles)
  - [7. Deploy the docs site](#7-deploy-the-docs-site)
- [References](#references)

## Local Development

### Starting Local Dev Environment

The first time, you'll need Docker, cork-kube, and gcloud signed in with access to the `digital-ucdavis-edu` project. Then run:

```bash
./devops/cmds/init-local-dev.sh
```

It builds the local dev image (from `main`, or pass a version), gets the bucket key into `secrets/`, creates an empty `.env` for compose, starts the containers, and builds the client bundle once. It's safe to run again.

The local development environment is managed via docker compose: an `app` service, which runs the web application along with all CLI scripts, and an `elasticsearch` service for the docs search (see [Docs Search](#docs-search)). After the first time, start them with:

```bash
cd ./devops/compose/cork-theme-local-dev
docker compose up -d
```

Now, you can:
- Start/restart web app with `./devops/cmds/start-app.sh`
- Watch client asset bundler with `./devops/cmds/watch-client.sh`
- Run npm commands in the container with `./devops/cmds/run-npm.sh`, e.g. `./devops/cmds/run-npm.sh install`. Install packages this way, not on your machine: the container keeps its own `node_modules`, separate from the host's.

  There is a single `services/package.json` for both the published `@ucd-lib/cork-theme` package and the local tooling (docs site, CLI, build). Only packages the published code needs at runtime go in `dependencies`, since apps that install cork-theme get those too. Everything else is a dev dependency: install it with `--save-dev`, e.g. `./devops/cmds/run-npm.sh install --save-dev some-package`.

### Docs Search

The docs site's search (the header's search tray, the `/search` page, and `GET /api/search`) is backed by an internal Elasticsearch index of the docs.

- **The index** (`services/client/lib/search-index.js`) is built when the web app starts, from every docs page that has a page on the site. It's named after a hash of the docs, so a restart with unchanged docs reuses it. After editing the docs, restart the web app to reindex.
- **The API** (`services/client/controllers/search.js`): `GET /api/search?q=<text>&section=<value>&page=1&perPage=10`. `section` filters by a part of the docs (`getting-started`, `styles`, `elements`, `utils`, `extensions`, `upgrade-guides`), and can be repeated; the response's `facets` count every section.
- **Without Elasticsearch,** the site works as before: the search API returns 503, and the search page says search isn't available.
- **Production** needs an Elasticsearch service too, reachable at `http://elasticsearch:9200`, or set `ELASTICSEARCH_URL` (and `ELASTICSEARCH_INDEX` for the index's name, default `cork-theme-docs`). It only needs enough memory for a small single-node index; security can stay off as long as it isn't exposed outside the cluster.

### Merging Campus (IET) Styles

Our styles are built on top of [IET's SiteFarm styles](https://bitbucket.org/ietwebdev/sitefarm-pattern-lab-one/src/master/). When there are upstream changes, follow these steps to bring IET's changes into ours.

The sync brings in campus's Sass, images and fonts (into `services/package/styles/`), and its Pattern Lab markup: the templates, their data and its Handlebars helpers (into `upstream/`, which isn't published). The markup is the source for the [styles docs](docs/styles/readme.md).

#### 1. Check for updates

```bash
git switch main
git pull
./devops/cmds/check-upstream-styles.sh
```

This saves any new campus changes to the dedicated vendor branch (`upstream-styles`) and prints a report. It is safe to run as often as you like, and it never changes our own code.

If it says **Up to date**, you're done.

#### 2. Read the report

- **Campus updates**: what campus changed, in their own words.
- **Files campus changed**: pay extra attention to anything renamed or deleted.
- **Files we customised that campus also changed**: make sure our edits still make sense.
- **Merge preview**: which files, if any, will need fixing by hand.

#### 3. Share the update

```bash
git push origin upstream-styles
```

This simply updates the vendor branch in Github. 

#### 4. Merge

```bash
./devops/cmds/merge-upstream-styles.sh
```

If some files need fixing by hand, the script tells you which ones and how. To back out at any point before finishing, run `git merge --abort`.

#### 5. Rebuild and review

Rebuild everything generated from the styles, such as the compiled CSS and the Lit `css.js` modules. The local dev container must be running.

```bash
./devops/cmds/run-package-tool.sh styles run-all
```

You can verify what changed with:
```bash
git status
git diff --stat
```
Look over what changed in `services/package/styles/` before committing. This is where problems the merge can't detect show up, such as a renamed class or a new rule that overrides one of ours. 

Then check the styles docs against campus's new markup:

```bash
./devops/cmds/run-package-tool.sh styles patterns --check
```

It lists patterns campus added, and patterns whose markup changed since their docs page was written. Update those pages, then stamp them: see [Styles Docs](#styles-docs).

#### 6. Add, Commit, and Push

Now, commit and push the generated content to the main branch, e.g.
```bash
git add --all
git commit -m 'generated files from upstream merge (e039219)'
git push
```


#### Notes

- When we change a campus style file, we wrap our edit in comments so it's easy to spot:

  ```scss
  // ucdlib-edit-start: why we changed this
  ...
  // ucdlib-edit-end
  ```

- Every campus update is recorded in [docs/upstream-styles-log.md](docs/upstream-styles-log.md).
- Bugs we find in campus's styles and markup are listed in [docs/upstream-styles-bugs.md](docs/upstream-styles-bugs.md). Add to it when you find one, and after a merge, update the entries campus has fixed.

### Web Awesome Tokens

Elements built on Web Awesome components (e.g. `cork-select`, `cork-slideshow`, `cork-range-slider`) get Web Awesome's theme tokens from `services/package/styles/ucdlib-sass/_web-awesome-tokens.scss`, mapped to our brand colors. When an element starts using another Web Awesome component, or Web Awesome is upgraded, check that file still defines every token they need:

```bash
./devops/cmds/run-package-tool.sh styles web-awesome-tokens
```

It lists any missing tokens, and any that nothing uses. It's not part of `styles run-all`.

### Generating Docs

Before publishing, generate all docs with: 

```bash
./devops/cmds/run-package-tool.sh docs run-all
```

The local dev container must be running.

#### Markdown

The element and util reference pages in [docs/reference](docs/reference/readme.md) are generated from the JSDoc in `services/package`. Don't edit them by hand. After changing an element or util's JSDoc, rebuild them. 

```bash
./devops/cmds/run-package-tool.sh docs jsdoc
```

This rebuilds every page and clears out pages for deleted sources. To rebuild only some pages, name the elements or util folders:

```bash
./devops/cmds/run-package-tool.sh docs jsdoc cork-header controllers
```

Controllers get a page each, under `docs/reference/utils/controllers/`. Name one to rebuild only its page (e.g. `docs jsdoc NavController`), or `controllers` for all of them. To split another util folder the same way, add it to `SPLIT_UTILS` in `services/package-tools/lib/docs.js`.

To add intro text to a util's page (e.g. `utils/mixins.md`), or a split folder's index page, put a `@file` block at the top of the folder's `index.js`. Its text goes under the page title, and markdown and `{@link}` work as in other descriptions:

```js
/**
 * @file Lit reactive controllers for theme elements and your own components.
 *
 * Most attach to a host element with `new XController(this, opts)`.
 */
import AppStateController from './AppStateController.js';
```

A page for a single file, i.e. a split folder's file or an extension's file, is usually headed by the symbol named after the file (e.g. `loaders` in `loaders.js`), or else its first one. If a file has several functions of equal standing, and none named after it, give it a `@file` block instead: its text becomes the page's intro, above the import line, and every function and constant gets its own section, e.g. spa-router-middleware's `lib/buildInfo.js`.

The indexes, `docs/reference/readme.md` and `docs/reference/utils/controllers/readme.md`, are rebuilt every time.

`docs run-all` also builds the extensions' pages (see [Extensions](#extensions)) and `docs/llms.txt`, an index of every markdown page with its URL on the docs site (served at `/llms.txt`), so a person or an AI agent can find any page from one file. Build them alone with `docs extensions` and `docs llms`.

#### Styles Docs

[docs/styles](docs/styles/readme.md) shows app developers how to use campus's markup: a page per component family, with examples, classes and what cork-theme offers instead. Unlike the reference, it's written, not generated: `docs run-all` doesn't touch it. Its source is campus's Pattern Lab markup, which the campus sync brings into `upstream/` (see [Merging Campus (IET) Styles](#merging-campus-iet-styles)).

The `campus-style-docs` skill (`.claude/skills/campus-style-docs/`) has the procedure, the page template and the writing rules, for you or an AI agent. Ask an agent to use it after a campus merge, or to write or fix a page. In short:

```bash
./devops/cmds/run-package-tool.sh styles patterns                # render the patterns to upstream/rendered (gitignored)
./devops/cmds/run-package-tool.sh styles patterns --check        # what's unmapped, missing, or changed by campus
./devops/cmds/run-package-tool.sh styles patterns --stamp <ids>  # mark patterns' pages as up to date
```

- **Coverage map:** `docs/styles/_map.json` maps every campus pattern to the page that documents it, the `cork-*` element that replaces it, or a reason to skip it. `--stamp` records a hash of each pattern's rendered HTML, so `--check` can tell which pages campus's changes affect. It exits with an error while there's something to do.
- **Examples:** taken from the rendered patterns, with placeholder text swapped for book and Wodehouse examples, and images from the Library's website. Code blocks fenced as ` ```html preview ` get buttons on the docs site to show the example rendered and to edit it live; elsewhere they read as plain HTML.
- **Check by rendering:** describe what the markup actually does in a browser, not what the Sass suggests. Campus's bugs go in [docs/upstream-styles-bugs.md](docs/upstream-styles-bugs.md).
- **New pages** go in the index (`docs/styles/readme.md`) and the docs site's Styles menu (`services/client/dev/elements/cork-theme-app.tpl.js`).

The container reads `upstream/` from a mount (`/upstream`), so recreate the container if `styles patterns` can't find it.

#### Custom Element Manifest

`docs cem` builds `services/package/custom-elements.json`, the [Custom Elements Manifest](https://github.com/webcomponents/custom-elements-manifest) for the elements. It's published with the package (`customElements` in `package.json`), and read by tools such as IDE custom data generators, Storybook and api-viewer. It's made by `@custom-elements-manifest/analyzer`, with the config and plugins in `services/package-tools/lib/cem/`. 

The analyzer's own plugins are extended with ours, which read this package's patterns: tag names from `static define()`, superclasses from `Mixin(LitElement).with(...)`, lowercase primitive types (`boolean`, not `Boolean`), and no private (`_`) members.

### Extensions

Extensions are packages that work with cork-theme, and are part of the overall UC Davis Library front-end stack, but are installed separately, such as `@ucd-lib/cork-app-utils`. cork-theme never imports one: elements reach them loosely, e.g. `AppStateController` finds cork-app-state through cork-app-utils' global registry, and does nothing without it. cork-theme declares the versions it works with as optional `peerDependencies` in `services/package.json`.

Their docs are part of the docs site, under the Extensions menu, generated from the version installed here.

#### Adding an extension

1. Install it as a dev dependency: `./devops/cmds/run-npm.sh install --save-dev @ucd-lib/cork-app-utils`
2. Clone a working copy to the parent directory of this repo, so they are siblings. (see Developing an extension locally)
3. List it in `services/package-tools/extensions.json`:

   ```json
   { "name": "@ucd-lib/cork-app-utils", "slug": "cork-app-utils", "repo": "cork-app-utils" }
   ```

   `slug` is its folder in the docs (`docs/reference/extensions/<slug>/`) and its URL (`/extensions/<slug>`). `repo` is the folder name of its local checkout, for `link-extension.sh`. Two optional fields are also for `link-extension.sh`:
   - `dir`: the package's folder in its repo, if it isn't the root, e.g. `"src"` for cork-icon;
   - `keep`: folders of the installed package to keep when it's linked, rather than the checkout's, e.g. `["iconsets"]` for cork-icon's downloaded iconsets.
4. In the extension, say what to document, with a `corkTheme` field in its `package.json`:

   ```json
   "corkTheme": {
     "title": "Cork App Utils",
     "docs": ["index.js", "lib/*.js", "!lib/globals.js"],
     "guides": ["README.md"],
     "elements": ["elements/*/*.js", "!**/*.tpl.js", "!**/index.js"],
     "demos": ["demos/*.js"]
   }
   ```

   - `docs`: globs of the source files to document. A glob starting with `!` leaves files out, e.g. internal ones. Each file with documented exports gets a page. Write its JSDoc as cork-theme's is written.
   - `guides`: markdown files to copy in. The default is `README.md`. When a guide is copied in:
     - images it links to are copied with it;
     - links to the docs site (`https://cork-theme.library.ucdavis.edu/...`) become relative links to the generated pages, so they work on any host, including localhost. So a README can link to the docs site for people reading it on GitHub;
     - links to other files in the repo point to the repo (from `repository` in its `package.json`);
     - text between `<!-- cork-theme:skip -->` and `<!-- /cork-theme:skip -->` is left out, for parts only useful in the repo itself, such as a link to the docs site. GitHub and npm don't show the comments.
   - `elements`: globs of the extension's element files, each in a folder named by its tag (`elements/<tag>/<tag>.js`), as cork-theme's are. Each gets an element page, written as cork-theme's elements are (with `static define()`, and JSDoc with `@slot`, `@event` and the rest), at `docs/reference/extensions/<slug>/elements/<tag>.md`. They're also run through cork-theme's manifest analyzer into the extension's `custom-elements.json` in the same folder. The docs site shows them at `/elements/<tag>`, with a demo and knobs, like cork-theme's own.
   - `demos`: globs of demo modules for those elements, each named by its tag (`demos/<tag>.js`), with the same exports as cork-theme's (see [Element Demos](#element-demos)). They're imported from the installed package, so the extension's `package.json` must let them be imported, e.g. with an `exports` entry of `"./*": "./*"`.

   `docs extensions` also writes `services/client/dev/extensions.generated.js`, which gives the docs site the extensions' manifests, element pages and demos. Commit it with the docs.

   Until a release of the extension has the field, `extensions.json` can hold a `fallback` with the same keys.
5. Add it to the Extensions menu (the `cork-quick-links` in `services/client/dev/elements/cork-theme-app.tpl.js`), linking to `/extensions/<slug>`.
6. Generate the docs: `./devops/cmds/run-package-tool.sh docs run-all` (or `docs extensions <slug>` for just its pages).

#### cork-theme's own notes about an extension

Write them in `docs/extensions/<slug>/`, which the generator never touches, so it will not be automatically overwritten. `readme.md` is shown at the top of the extension's index page, under "With cork-theme", with its own title left out. Any other pages are linked from the index page. Use them for what's only true in cork-theme, e.g. which elements work with the extension, or other ways cork-theme offers to do the same thing.

#### Developing an extension locally

Clone it next to the cork-theme directory (e.g. `../cork-app-utils`), then:

```bash
./devops/cmds/link-extension.sh cork-app-utils   # or several, or --all
./devops/cmds/link-extension.sh --status
./devops/cmds/link-extension.sh --unlink         # back to the installed versions
```

This mounts the checkout (or its `dir`) over the installed copy in the container's `node_modules`, so the docs site, its watch and `docs extensions` use your working copy. The checkout's own `node_modules` is hidden, and its dependencies come from the container's install: if you add a dependency to the extension, install it in the container too. Its `keep` folders show the installed copy's contents, not the checkout's. The mounts are written to `devops/compose/cork-theme-local-dev/compose.override.yaml` (gitignored), which docker compose reads with `compose.yaml`. Linking recreates the container, so start `start-app.sh` and `watch-client.sh` again afterwards. Set `CORK_EXTENSIONS_DIR` if your checkouts aren't next to cork-theme.

In the container, `node_modules/@ucd-lib/cork-theme` points to the local package (`/services`), so an extension that depends on cork-theme uses your local copy, not the published one npm installs for it. `run-npm.sh` and the Dockerfile put the link back after each install.

#### Releasing an extension's changes to the docs site

Release the extension, then:

```bash
./devops/cmds/update-extension.sh cork-app-utils   # or --all
```

It installs the latest release, regenerates the docs, warns if the new version is outside cork-theme's peer range for it, and lists what changed. Review, commit and deploy. Each extension's index page records the version it documents, and `docs jsdoc` warns when that isn't the installed version.

#### Peer ranges

cork-theme declares a caret range for each extension it works with, e.g. `"@ucd-lib/cork-app-state": "^3.0.0"`. Change it when an extension has a major release (widen it, e.g. `"^3.0.0 || ^4.0.0"`, or move it, which is a breaking change for apps on the old version), or when cork-theme starts needing something added in a minor release (raise the floor). `update-extension.sh` warns about the first.

### Docs in the npm package

The published package includes the docs, under `docs/`: the getting started guides, the styles docs, the reference (with extensions), the extension notes, the upgrade guides and `llms.txt`; and the consumer skills, under `skills/`. `npm pack` and `npm publish` copy them from the repo's `docs/` and `skills/` into `services/docs/` and `services/skills/` (gitignored) just before packing, and remove them after.

### Element Demos

Each element page on the docs site starts with a live demo: the element, knobs for its properties, an events log, and its HTML, which can be edited and applied. The demo is `cork-theme-element-demo` (`services/client/dev/elements/components/`), built on [api-viewer](https://api-viewer.open-wc.org/)'s `@api-viewer/demo` and driven by `custom-elements.json`, so re-run `docs cem` after changing an element's API.

The starting markup for each demo is in `services/client/dev/demos/`, one module per element. Each imports the elements its markup uses, and is listed in `demos/index.js`. An element with no demo module gets no demo. Only `boolean`, `string` and `number` properties get knobs. Object and array properties, such as `ctl`, are left out.

A demo module can export:

| Export | Type | Description | Example |
| --- | --- | --- | --- |
| `default` | `String` | Required. The demo's starting markup: the element, with its attributes and children. | Every demo |
| `hiddenKnobs` | `String[]` | Property names to leave out of the knobs, on top of those left out automatically. | `cork-markdown` hides `markdown`, which its script fills |
| `background` | `String` | A CSS background for the demo area, using brand variables, for elements that sit on a colored background. | `cork-primary-nav` uses `var(--ucd-blue)` |
| `backgroundMenu` | `Boolean` | Shows a Background menu above the demo, which puts the element in a campus section background (`layout-section--<name>` with `layout-section--force-contrast`). For elements that adapt to sections. | `cork-collapse` |
| `categoryBrandMenu` | `Boolean` | Shows a Category Brand menu above the demo, which adds a campus category brand class (`category-brand--<name>`) to the element's markup. For elements that support brand classes. | `cork-brand-textbox` |
| `outputClass` | `String` | Classes put on the demo output area, around the element, for elements that rely on a campus wrapper's styles. The area then drops its own white background, so the wrapper's shows. | `cork-footer-collapse` and `cork-nav-footer` use `footer`, campus's footer |
| `actions` | `Array` | Buttons shown above the demo, each `{ label, run(element) }`, which call `run` with the demo element. For elements that need something done to them to show, since the demo renders only the element itself. | `cork-modal` opens the modal |

## Releasing a New Version

A release has three parts:

- the npm package, `@ucd-lib/cork-theme`, published from `services/`;
- the prebuilt bundles for that version, uploaded to the `cork-theme` bucket;
- the docs site, which serves the docs and the bundles.

Do them in this order, so the bundles match what's on npm. The local dev container must be running.

### 1. Choose the version

The version follows [semantic versioning](https://semver.org/):

- **Patch** (`1.0.1`): fixes only.
- **Minor** (`1.1.0`): new elements, utils, options or styles that existing apps don't have to change for.
- **Major** (`2.0.0`): anything apps must change for, such as a removed or renamed element, property, event, class or export. Add an upgrade guide for it in [docs/upgrade-guides](docs/upgrade-guides/readme.md).

A version number can only be used once: npm won't take it twice, and the bucket refuses to replace a version's bundles (see step 6).

### 2. Bump it

```bash
./devops/cmds/run-npm.sh version 1.1.0 --no-git-tag-version
```

This sets `version` in `services/package.json` and its lockfile. The git tag comes in step 4, after the regenerated files are committed.

### 3. Regenerate

```bash
./devops/cmds/run-package-tool.sh styles run-all
./devops/cmds/run-package-tool.sh docs run-all
```

Then check the docs site, and that `git status` only shows changes you expect.

### 4. Commit and tag

```bash
git add -A
git commit -m "v1.1.0"
git tag v1.1.0
git push && git push --tags
```

### 5. Publish to npm

From `services/`, logged in to npm as an account that can publish to `@ucd-lib`:

```bash
cd services
npm publish --access public
```

`prepack` copies the docs into the package first (see [Docs in the npm package](#docs-in-the-npm-package)). To see what will be published without publishing, run `npm pack --dry-run`.

### 6. Build and upload the bundles

The docs site serves prebuilt bundles at `/bundle` (see [docs/getting-started/bundles.md](docs/getting-started/bundles.md)). Build the new version's bundles, check them, and upload them to `gs://cork-theme/bundles/<version>/`:

```bash
./devops/cmds/run-package-tool.sh bundles build
# check it at http://localhost:3000/bundle/test?ver=1.1.0
./devops/cmds/run-package-tool.sh bundles upload
```

Both commands use the version in `services/package.json`, unless you give one (`build --ver <version>`, `upload <version>`).

- **Credentials:** uploading needs the bucket key in `secrets/gc-key.json`, from `./devops/cmds/get-gc-key.sh`. The local dev container mounts it.
- **Builds:** `bundles build --builds theme-cork suite-cork` builds only some bundles, for a quicker check.
- **List:** `bundles list` shows the versions built locally and in the bucket.

`upload` refuses to replace a version that's already in the bucket. Browsers keep a version's bundle for up to a year once they have it, so a replaced bundle wouldn't reach them: release a new version instead. `upload --force` replaces it anyway, for a mistake caught straight after uploading, before anything uses it.

### 7. Deploy the docs site

Build and deploy the docs site's image. The image build will download every version's bundles from the bucket. That step is commented out in `services/Dockerfile` until the deploy is set up: see the comment there for the build secret it needs.

[devops/compose/cork-theme-prod/compose.yaml](devops/compose/cork-theme-prod/compose.yaml) runs the released image with its Elasticsearch service (see [Docs Search](#docs-search)). Update its image tag to the new version, then:

```bash
cd devops/compose/cork-theme-prod
touch .env   # compose requires it; it can stay empty
docker compose pull && docker compose up -d
```

The app runs in production mode: the dist bundle, versioned by its hash. The image doesn't build the dist bundle yet: `npm run client-build-dist` is commented out in `services/Dockerfile` until the extensions it needs are released. Uncomment it before deploying.

## References

- [Upsteam SASS](https://bitbucket.org/ietwebdev/sitefarm-pattern-lab-one/src/redesign/)
- [Patternlab](http://dev.webstyleguide.ucdavis.edu/redesign/)
- [AI Skills](https://www.skills.sh/)