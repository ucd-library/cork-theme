# Cork Theme

- [Upsteam SASS](https://bitbucket.org/ietwebdev/sitefarm-pattern-lab-one/src/redesign/)
- [Patternlab](http://dev.webstyleguide.ucdavis.edu/redesign/)
- [skills](https://www.skills.sh/)
- [cloudflare skills example](https://github.com/cloudflare/security-audit-skill/tree/main)

## Local Development

### Starting Local Dev Environment

todo: init local dev script.

The local development environment is managed via a single docker compose service, which runs the web application along with all CLI scripts. First, start this service:

```bash
cd ./devops/compose/cork-theme-local-dev
docker compose up -d
```

Now, you can:
- Start/restart web app with `./devops/cmds/start-app.sh`
- Watch client asset bundler with `./devops/cmds/watch-client.sh`
- Run npm commands in the container with `./devops/cmds/run-npm.sh`, e.g. `./devops/cmds/run-npm.sh install`. Install packages this way, not on your machine: the container keeps its own `node_modules`, separate from the host's.

  There is a single `services/package.json` for both the published `@ucd-lib/cork-theme` package and the local tooling (docs site, CLI, build). Only packages the published code needs at runtime go in `dependencies`, since apps that install cork-theme get those too. Everything else is a dev dependency: install it with `--save-dev`, e.g. `./devops/cmds/run-npm.sh install --save-dev some-package`.

### Merging Campus (IET) Styles

Our styles are built on top of [IET's SiteFarm styles](https://bitbucket.org/ietwebdev/sitefarm-pattern-lab-one/src/master/). When there are upstream changes, follow these steps to bring IET's changes into ours.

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

The indexes, `docs/reference/readme.md` and `docs/reference/utils/controllers/readme.md`, are rebuilt every time.

#### Custom Element Manifest

`docs cem` builds `services/package/custom-elements.json`, the [Custom Elements Manifest](https://github.com/webcomponents/custom-elements-manifest) for the elements. It's published with the package (`customElements` in `package.json`), and read by tools such as IDE custom data generators, Storybook and api-viewer. It's made by `@custom-elements-manifest/analyzer`, with the config and plugins in `services/package-tools/lib/cem/`. 

The analyzer's own plugins are extended with ours, which read this package's patterns: tag names from `static define()`, superclasses from `Mixin(LitElement).with(...)`, lowercase primitive types (`boolean`, not `Boolean`), and no private (`_`) members.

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
