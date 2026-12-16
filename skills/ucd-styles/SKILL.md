---
name: ucd-styles
description: Give a front end the UC Davis look with cork-theme - the campus brand styles (UC Davis colors, Aggie Blue and Gold, typography, layouts, buttons, cards, panels, forms, heroes) and cork-* elements. Use when asked to make a page, app or component "with UC Davis styles", UC Davis or UC Davis Library branding, or to choose markup, layout or colors for a cork-theme or @ucd-lib project. Works with plain HTML, a CMS, or a Lit app.
---

# UC Davis styles

cork-theme is the UC Davis campus styles (from campus's SiteFarm design system) with the Library's additions, plus `cork-*` elements for the interactive parts. The look comes from campus's markup and classes, documented page by page, with examples. This skill is how to choose and combine them. To set the theme up, use `cork-app` (with a build) or `cork-page` (without).

## Before you start

**Find the docs.** They're markdown, and say more than this skill:
- If `@ucd-lib/cork-theme` is installed, read `node_modules/@ucd-lib/cork-theme/docs/`.
- **If the project's `node_modules` lives in a container**, the installed docs are there, not on the host. Read them through the container:
  - Docker Compose (a compose file): `docker compose exec <service> cat node_modules/@ucd-lib/cork-theme/docs/<page>.md`.
  - Kubernetes with cork-kube (a `.cork-kube-config` file): `cork-kube pod exec <env> <service> -e "cat node_modules/@ucd-lib/cork-theme/docs/<page>.md"`, with the local environment, e.g. `local-dev`. Plain Kubernetes: `kubectl exec -n <namespace> deploy/<name> -- cat ...`.
  - Find the service names and working directory in the project's compose file, `.cork-kube-config`, scripts or readme.
- Otherwise read `https://cork-theme.library.ucdavis.edu/llms.txt`, which lists every page, and fetch the pages you need, e.g. `https://cork-theme.library.ucdavis.edu/docs/styles/readme.md`.

Start with `docs/styles/readme.md`: the index of components by task (foundations, layout, content, forms, navigation, utilities, whole-page examples).

**Follow the project you're in.** In an existing project, look at how its pages already use the styles, and match them: the same layouts, components and class patterns, and its folders and naming. Add new patterns only where it has none.

## Choose the markup

1. **A whole page?** Start from the closest page example in `docs/styles/pages/` (homepage, basic page, article, event, person, search, gallery and others). Each lists the components it's built from, with a skeleton of its layout. The homepage shows a hero banner at the top of a page.
2. **An element first.** Where cork-theme has a `cork-*` element for a component, use it rather than campus's markup: the header and menus, sub navigation, tabs, the pager, accordions, collapses, slideshows, image galleries, modals, toasts. The styles pages say which, and `docs/reference/elements/` documents each.
3. **Otherwise campus's markup**, copied from the component's styles page with its classes exactly: buttons, lists, tables, alerts, panels, cards and teasers, links and promos, heroes, media, forms.
4. **Layout** from `docs/styles/layout/`: `l-container` and the column layouts, layout objects, and sections with background colors or images.

## Design rules

- **Colors:** Aggie Blue and Aggie Gold carry most pages, with the text colors the theme gives (sections and brand classes set their own). The secondary colors are accents: two or three at most, never a page's main color or a large background. Use the CSS variables (`var(--ucd-blue)`, `var(--ucd-gold)`, the tints and the secondary colors in `foundations/colors.md`), never hex values, and no colors from outside the palette.
- **Brand colors on components:** many components take a category brand class (`category-brand--<name>`); see `utilities/category-brand.md` for the names and which read well as text.
- **Typography:** the theme's fonts and heading styles; don't set font families or sizes of your own. See `foundations/typography.md`.
- **Images:** real images, with alt text that describes them (or `alt=""` for decoration), and their `width` and `height`.
- **Forms:** wrap each label and control in `<div class="field-container">`; see `forms/fields-and-choices.md`.
- **Icons:** cork-icon, Font Awesome, or the theme's built-in icons; see `getting-started/icons.md`.

## Without the theme's JavaScript

Some pages can only use the stylesheet, e.g. a CMS that loads `style-ucdlib.css` but no cork-theme scripts. There:
- **`cork-*` elements don't render.** Load the bundle (see the `cork-page` skill) if the page needs them. Otherwise use a static alternative: a plain `panel` rather than a collapsing one, a list of links rather than `cork-pager`. Campus's own interactive markup needs campus's scripts, which cork-theme doesn't ship.
- **Fonts:** the stylesheet doesn't load the theme's fonts by itself. Link the bundle's `fonts.css` next to it (`/bundle/files/<version>/fonts.css` on the docs site; see `getting-started/bundles.md`), or use the app's own font setup (`getting-started/assets.md`). Without them, text falls back to system fonts.
- **Forms** submit as plain HTML forms; filtering or searching is up to the server or a script.

## In a Lit element's shadow DOM

The global stylesheet, `style-ucdlib.css`, doesn't reach inside a shadow root. Either render page-level elements in the light DOM (`MainDomElementMixin`), or import the partials an element uses as Lit styles, e.g. `@ucd-lib/cork-theme/styles/js/2_base_class/_buttons.css.js`. Each styles page names its partials. CSS custom properties do reach inside, so brand variables work everywhere.

## Things that catch people out

The styles pages note campus's quirks where they matter; read the page before relying on a modifier. For example:
- section background colors and images need `layout-section--force-contrast`, or the panels inside cover them (`layout/sections-and-backgrounds.md`);
- in `l-2col--75-25`, `l-second` is the wide left column (`layout/containers-and-columns.md`);
- some components draw their icons with Font Awesome classes, and need it on the page (the styles page says which).

## Accessibility

- Headings in order, one `<h1>` per page.
- Text on a color must be readable: check the color's notes before putting text on it.
- Don't carry meaning with color alone.
- Links and buttons say where they go or what they do; icon-only buttons have a label.
- Each styles page has an Accessibility section: follow it for the components you use.

## Check it

Look at the result in a browser, at desktop and phone widths: the UC Davis fonts and colors applied, components looking like the styles pages' examples, no console errors. Say what you couldn't check.
