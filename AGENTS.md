# AGENTS.md

Guidance for AI coding agents (and people) maintaining cork-theme. The [readme](readme.md) has the full procedures; this file is the conventions and the things that are easy to get wrong. Read it before changing code or docs.

## The repo

`@ucd-lib/cork-theme` is the UC Davis Library's theme for web apps: campus's styles with Library additions, Lit style modules, and UC Davis branded Lit elements.

| Path | What |
| --- | --- |
| `services/package/elements/<tag>/` | The elements: `<tag>.js` (the class, with a static `define()`), `<tag>.tpl.js` (`render` and `styles`), `index.js` (calls `define()`) |
| `services/package/utils/` | Controllers, mixins, assets, layout, registry, slots: each folder's `index.js` is a package export |
| `services/package/styles/sass/` | Campus's Sass, synced from upstream. Our edits are wrapped in `ucdlib-edit` comments |
| `services/package/styles/ucdlib-sass/` | The Library's Sass: additions, overrides, and global partials for elements (`style-ucdlib.scss` is the entry) |
| `services/package/styles/css/`, `styles/js/` | Built from the Sass: the stylesheets, and a Lit `css.js` module per partial |
| `services/client/` | The docs site (localhost:3000 by default): its elements, controllers, element demos (`dev/demos/`) and docs-site-only CSS (`dev/css/`) |
| `services/package-tools/` | The maintenance CLI (`styles`, `docs`, `bundles`), run with `devops/cmds/run-package-tool.sh` |
| `docs/` | Docs: `reference/` is generated; `getting-started/`, `styles/`, `upgrade-guides/` and `extensions/` are written |
| `upstream/` | Campus's Pattern Lab markup, synced (not published) |
| `devops/cmds/` | Scripts for the dev container, campus sync and extensions |

## Dev environment

Everything runs in the local dev container (`cork-theme-local-dev-app-1`); see the readme's [Local Development](readme.md#local-development).

- The maintainer runs `start-app.sh` and `watch-client.sh` in their own terminals. **Don't stop or restart them**; ask.
- `./devops/cmds/run-package-tool.sh styles run-all` builds the styles; `docs run-all` regenerates the docs. Quiet output means no warnings.
- **npm runs in the container only**: `./devops/cmds/run-npm.sh install --save-dev <pkg>`. `node_modules` is a container volume, so a host install doesn't reach it. Runtime dependencies of the published package go in `dependencies`; everything else is a devDependency.
- While extensions are linked (`link-extension.sh`), npm install fails with EBUSY. Use `--package-lock-only`, then rebuild the image (`build-local-dev.sh`) and recreate the container with `docker compose up -d --renew-anon-volumes`, or unlink first.

## Working agreements

- **Don't commit unless asked.** 
- **Verify reversibly.** Check behavior by rendering it, without changing anything you can't undo: build test markup at runtime, use scratch files outside the repo. The `browser-check` skill has the tooling.
- **Say who checks what.** Agents check by rendering in headless Chrome; people do the visual review and the Firefox and Safari checks. Say which checks are left for a person.
- **Ask before acting** on anything irreversible or outward-facing, and before large changes the maintainer hasn't asked for.

## Code

- **Vanilla JavaScript modules**, no TypeScript. Lit for elements. Functions take options as an object: `getBook(id, opts={})`, not a long list of parameters.
- **JSDoc on every class, method and function**, with `@description`, `@param` and `@returns` (or `@property`). Keep it true when you change the code.
- **Element JSDoc** (it becomes the element's reference page and `custom-elements.json`):
  - `@example`s: first the registering import (`import '@ucd-lib/cork-theme/elements/<tag>';`), then, after a comment, the class-only import (`.../elements/<tag>/<tag>.js`), then markup examples.
  - A `@slot` per slot (`@slot - ...` for the default). Elements that parse their light DOM rather than slot it (e.g. with NavController) still get a `@slot` line saying so.
  - `@property` with `Attribute: <name>` (and `(reflected)`), `@event` with its `detail`, `@csspart`, `@cssprop`.
  - **Details go in the tags.** Behavior a property controls, including the default behavior it turns off, is described in that property's tag, not the description. The description says what the element is.
  - No `@import` tags.
- **Elements:** follow an existing element's shape (e.g. `cork-collapse`): a static `define(tagName)` that skips if already defined, `render`/`styles` from the `.tpl.js`, campus partials imported as `css.js` modules (`@ucd-lib/cork-theme/styles/js/<dir>/_<partial>.css.js`).
- **Light DOM elements** (`MainDomElementMixin`, e.g. the docs site's pages): their styles are added as a style tag inside the element, so `:host` doesn't match anything. Use the tag name, and start every rule with it, e.g. `cork-theme-page-search .search-result__summary`, since the styles apply to the whole page.
- **Controllers** (`utils/controllers`) for elements used a few times on a page. For elements used many times (e.g. icons), use a shared singleton (one IntersectionObserver for all instances), not a controller per instance.
- **No console warnings for accessibility problems**, e.g. a missing label. Support the accessible markup well, document it, and leave detection to accessibility tools.
- **Colors:** brand CSS variables only (`var(--ucd-blue)`, `var(--black-20)`, ...), never hex values. See `docs/styles/foundations/colors.md`.

## CSS

- **Package styles ship to every app.** A fix that's only for how the docs site looks goes in `services/client/dev/css/`, not `ucdlib-sass`.
- **Campus Sass:** prefer an override in `ucdlib-sass` to editing `styles/sass`. If you must edit campus's file, wrap the edit:
  ```scss
  // ucdlib-edit-start: why we changed this
  ...
  // ucdlib-edit-end
  ```
- **Campus styles and shadow DOM:**
  - Custom properties cross the shadow boundary and slots: `layout-section--force-contrast` sets `--forced-contrast*`, and `category-brand--<name>` sets `--category-brand*`, so elements built on those variables adapt to section backgrounds and brand classes on their own.
  - Ancestor class selectors don't cross it, and `:host-context` isn't supported in Firefox and Safari. Don't rely on either.
  - Slotted content still matches page selectors, but inherits values from its slot's shadow parent, so a shadow wrapper can reset variables for slotted content (`cork-collapse` does).
  - Markup that campus styles from outside, e.g. an element's light DOM, needs a global partial in `ucdlib-sass` (`@use`d from `style-ucdlib.scss`), e.g. `_collapse.scss`.
- **Icons that sit high in Firefox:** campus centers Font Awesome pseudo-element icons next to text with `align-items: center`. Proxima Nova's font metrics make the text box's center differ between Chrome and Firefox, so the icon sits about 1.4px high in Firefox. Override the container with `align-items: baseline` in a `ucdlib-sass` partial (see `_pager-icons.scss`); `line-height` tweaks don't fix it.
- **Campus bugs** we find go in [docs/upstream-styles-bugs.md](docs/upstream-styles-bugs.md). Known ones that matter for elements:
  - `--category-brand--dark` is invalid for every brand: the compiled CSS has a leaked Sass variable in its `color-mix()`;
  - campus's collapse turns links and headings white inside its white content box in dark force-contrast sections (fixed in `ucdlib-sass/_collapse.scss`);
  - campus's dark-background tabs are white on white (so `cork-nav-tabs` keeps its light bar).

## Docs

- **Generated:** `docs/reference/` (from JSDoc), `custom-elements.json`, `docs/llms.txt`. Don't edit them; regenerate with `docs run-all` (or `docs jsdoc <tag>`, `docs cem`).
- **Util index pages:** a folder's intro text comes from a `@file` block at the top of its `index.js` (see the readme's [Markdown](readme.md#markdown)). An `@example` in that block replaces the import line the generator would otherwise write on the index page, e.g. in `utils/controllers/index.js`.
- **File pages** (a split folder's file, or an extension's file) are headed by the symbol named after the file, or else its first symbol. A file of several equal functions, none named after it, needs a `@file` block, which becomes the page's intro, with a section per function (e.g. spa-router-middleware's `lib/buildInfo.js`).
- **Written:** `docs/getting-started/`, `docs/styles/` (see the `campus-style-docs` skill), `docs/upgrade-guides/`, `docs/extensions/`.
- **American spelling:** color, gray, center, catalog.
- **Examples** use books and P. G. Wodehouse: "Right Ho, Jeeves", "Leave It to Psmith", Blandings Castle. Images are real photos from the Library's website (`https://library.ucdavis.edu/wp-content/uploads/...`), not made-up paths.
- **Form examples** wrap the label and control in `<div class="field-container">`, with the `<label for>` outside any element, and include an example with a visually hidden label (`u-hidden--visually`). Element demos can't have the wrapper (their markup starts with the element), so they use `aria-label`.
- **Relative links** between docs (`../content/buttons.md`), so they work on GitHub, on the docs site and in the npm package.
- **Keep the readme's Contents list** in sync with its headings.

## Campus styles

Campus's styles come from IET's SiteFarm Pattern Lab, merged in with `check-upstream-styles.sh` and `merge-upstream-styles.sh`. Follow the readme's [Merging Campus (IET) Styles](readme.md#merging-campus-iet-styles), then update the styles docs (`styles patterns --check`, and the `campus-style-docs` skill).

## Old theme

cork-theme replaces `@ucd-lib/theme-elements` ([ucdlib-theme](https://github.com/ucd-library/ucdlib-theme)). Before designing a new `cork-*` element, look for the old element it replaces (if checked out next to this repo, in `../ucdlib-theme/elements/brand/` and `ucdlib/`), compare the APIs, and decide early whether to keep compatibility. Every replacement gets an entry in `docs/upgrade-guides/initial-cork-theme-upgrade/elements.md`.

## Skills

Step-by-step procedures, in Agent Skills format (a `SKILL.md` with `name` and `description` frontmatter) under `.claude/skills/`. Claude Code loads them automatically; with other tools, read the `SKILL.md` when the task matches.

| Skill | Use it to |
| --- | --- |
| [`new-element`](.claude/skills/new-element/SKILL.md) | Add a `cork-*` element, or replace an old theme element |
| [`browser-check`](.claude/skills/browser-check/SKILL.md) | Check rendered behavior in headless Chrome: element demos, shadow DOM, styles, screenshots |
| [`campus-style-docs`](.claude/skills/campus-style-docs/SKILL.md) | Write or update the styles docs (`docs/styles/`), e.g. after a campus merge |

### Consumer skills

`skills/` holds skills for people building *with* cork-theme, which they install into their own projects (`npx skills add ucd-library/cork-theme`) and which ship in the npm package (`skills/`):

| Skill | For |
| --- | --- |
| [`cork-app`](skills/cork-app/SKILL.md) | An app with a build step, on the whole cork suite |
| [`cork-page`](skills/cork-page/SKILL.md) | A page without a build, from a prebuilt bundle |
| [`ucd-styles`](skills/ucd-styles/SKILL.md) | Choosing campus markup, elements, layout and colors |
| [`cork-upgrade`](skills/cork-upgrade/SKILL.md) | Moving an app from the old theme to cork-theme, with the upgrade guides |

They point to the docs rather than repeating them, so keep them in step when the getting-started guides, the styles docs or the upgrade guides change. A new upgrade guide should follow the shape of `initial-cork-theme-upgrade` (a readme listing topics in order, each with what to search for and before-and-after code), which `cork-upgrade` relies on. The maintainer skills above have `metadata: internal: true` in their frontmatter, which keeps the `skills` CLI from offering them to consumers; keep it on any new maintainer skill.
