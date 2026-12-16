---
name: new-element
description: Add a new cork-* web component to cork-theme, or replace an element from the old theme (@ucd-lib/theme-elements, ucd-theme-* and ucdlib-* tags). Covers checking for a predecessor, agreeing the API, the element's files and JSDoc, styles, the docs site demo and menu, the generated docs, the upgrade guide and the styles docs map, and checking it in a browser.
metadata:
  internal: true
---

# New element

Read `AGENTS.md` first: its Code, CSS and Docs sections are the rules this checklist applies. Use an existing element as the model; `cork-collapse` is a small, complete one.

## 1. Before building

1. **Look for a predecessor** in the old theme: `../ucdlib-theme/elements/brand/` and `ucdlib/`, if checked out next to this repo (otherwise [ucdlib-theme](https://github.com/ucd-library/ucdlib-theme)). Search for the component's name and campus class, e.g. `ucd-theme-collapse` for a collapse.
2. **Look at campus's markup** for the component: `upstream/rendered/` (run `./devops/cmds/run-package-tool.sh styles patterns` if it's missing) and the Sass in `services/package/styles/sass/`. The element should render campus's markup and classes, so campus's styles apply.
3. **Agree the API with the maintainer before writing code:** the tag, properties and attributes, slots or parsed light DOM, events, and, if there's a predecessor, what changes from it and whether to stay compatible. Spell out the old element's implicit defaults (e.g. a `title` attribute that always rendered an `h2`), since the upgrade guide will need them.
4. **Check the existing utils** before writing your own: `services/package/utils/controllers/` (HeadingController for a title from the light DOM, NavController for link lists, MediaQueryController, IntersectionObserverController, PopoverController, ...) and `utils/mixins/` (e.g. MainDomElementMixin for an element that renders in the light DOM). For an element used many times per page, share one observer between instances instead of a controller each.

## 2. The element

In `services/package/elements/<tag>/`:

- **`<tag>.js`:** the class, extending `LitElement` (or `Mixin(LitElement).with(...)`), with `this.render = render.bind(this)` and `static get styles() { return styles(); }`, and a static `define(tagName='<tag>')` that skips if the tag is already defined.
- **`<tag>.tpl.js`:** `export function render()` and `export function styles()`. Import the campus partials it needs as Lit modules, e.g. `import collapseCss from '@ucd-lib/cork-theme/styles/js/4_component/_collapse.css.js';`, and return them with the element's own `css`.
- **`index.js`:** imports the class, calls `define()`, and exports it as the default. The package's `./elements/*` export maps `@ucd-lib/cork-theme/elements/<tag>` to it, so nothing to add in `package.json`.
- **JSDoc**, per `AGENTS.md`: the description (what it is), import and markup `@example`s with book and Wodehouse content, a `@slot` per slot, `@property` with `Attribute: <name>`, `@event` with its `detail`, `@csspart` and `@cssprop`. Behavior a property controls goes in that property's tag. Every method gets JSDoc too.
- **No console warnings** for accessibility problems.

## 3. Styles

- **Shadow DOM styles** come from the campus partials imported in the `.tpl.js`, plus the element's own `css`, using brand CSS variables only.
- **Light DOM** (slotted or rendered in the page) is styled by the global stylesheet. If campus's Sass doesn't cover what the element needs there, add a global partial: `services/package/styles/ucdlib-sass/_<name>.scss`, `@use`d from `style-ucdlib.scss`. Then rebuild: `./devops/cmds/run-package-tool.sh styles run-all`.
- **Section backgrounds and brand classes** reach the shadow DOM only through custom properties (`--forced-contrast*`, `--category-brand*`); build on those, not on ancestor selectors or `:host-context`.

## 4. The docs site

- **Demo:** `services/client/dev/demos/<tag>.js`, imported in `demos/index.js`. Its default export is the starting markup, which must start with the element. Optional exports: `backgroundMenu` (section backgrounds), `categoryBrandMenu` (brand classes), `outputClass`, `background`, `hiddenKnobs`, `actions`. See the readme's [Element Demos](../../../readme.md#element-demos).
- **Menu:** add it to the Elements menu in `services/client/dev/elements/cork-theme-app.tpl.js`, in the right group.

## 5. Docs

1. `./devops/cmds/run-package-tool.sh docs jsdoc <tag>` and `docs cem` (or `docs run-all`). Read the generated page, `docs/reference/elements/<tag>.md`: the reference is the JSDoc, so fix the JSDoc, not the page.
2. **Upgrade guide**, `docs/upgrade-guides/initial-cork-theme-upgrade/elements.md`: a row in the table of old and new elements, and a `## <tag>` section. For a replacement: what replaces what, steps (what to grep for, the import change, before and after markup) and a table of changes, including old implicit defaults. For a new element, say it's new.
3. **Styles docs:** if the element replaces campus markup, map those patterns to it in `docs/styles/_map.json` (`"element": "<tag>"`), and summarize the element on the family's page in `docs/styles/` instead of campus's markup. See the `campus-style-docs` skill.

## 6. Check it

Use the `browser-check` skill on `http://localhost:3000/elements/<tag>`. Check:
- the demo renders, and each knob and event works;
- the markup campus styles looks right in a screenshot;
- on a dark section background (if `backgroundMenu`) and with a brand class (if `categoryBrandMenu`);
- at phone width;
- no console errors.

Then tell the maintainer what's left for a person: the visual review, keyboard and screen reader use, and Firefox and Safari.
