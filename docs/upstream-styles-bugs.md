# Campus Styles Bugs

A running list of bugs and oddities in campus's styles and Pattern Lab markup, found while working on cork-theme. Maintained by hand: add to it when you find one (the `campus-style-docs` skill does too), and update an entry's status when campus fixes it or we work around it. Useful when reporting to campus, and to check after a campus merge whether a bug is gone.

Status is one of:
- **Open:** still in campus's code.
- **Overridden:** fixed in our copy of the Sass (wrapped in comments, as the readme describes).
- **Reported:** reported to campus.
- **Fixed:** campus fixed it. Remove the entry after a merge or two.

Where the styles docs work around a bug, the entry says how.

## CSS

| Bug | Where | Status | Docs |
| --- | --- | --- | --- |
| `.u-space-p--flush` sets `margin: 0`, not padding | Utilities, spacing | Open | Left out of [Utility Classes](styles/utilities/u-classes.md) |
| `o-pack--auto` has no effect: the base `.o-pack > *` rule comes later in the CSS and wins, so items stay equal widths | `3_objects`, o-pack | Open | Documented as having no effect, on [Layout Objects](styles/layout/layout-objects.md) |
| `l-container--edge` has no CSS | Layouts | Open | Noted on [Sections and Backgrounds](styles/layout/sections-and-backgrounds.md) |
| `l-2col--75-25` is reversed: `l-second` goes in the wide left column, `l-first` in the narrow right one | Layouts | Open | Documented on [Containers and Columns](styles/layout/containers-and-columns.md) |
| `l-force` on phones: every column after the first keeps its stacked top margin, so it sits lower than the first | Layouts | Open | Documented on Containers and Columns |
| `u-align--left` and `u-align--right` float at every width; campus's demo says they stop floating when there isn't room, but no rule does that | Utilities, alignment | Open | Documented on Utility Classes, pointing to `u-align--stack` |
| `brand--primary`, `brand--secondary` and `u-inline-block`, used in campus's demos, have no CSS | Utilities | Open | Left out |
| `responsive-iframe--16x9` has no CSS (16:9 is the default anyway) | Media | Open | Noted on [Media](styles/content/media.md) |
| `is-error`, `is-valid`, `.error` and `.valid`, used in the form demos, have no CSS | Forms | Open | Noted on [Fields and Choices](styles/forms/fields-and-choices.md) |
| `btn--block` on a form's submit button has no effect | Forms | Open | Noted on Fields and Choices |
| Below 400px, `alert--icon`'s icon shrinks and overhangs the alert's left edge | Alerts | Open | Documented on [Alerts](styles/content/alerts.md) |
| A plain `btn` in a `layout-section--force-contrast` section keeps dark blue text on dark colors; filled buttons, links and headings adapt | Sections, buttons | Open | Documented on Sections and Backgrounds |
| `l-search` has `min-height: 100vh` with `grid-template-rows: auto 1fr`, leaving a large gap between the controls and few results | Search layout | Open | Noted on [Advanced Search](styles/pages/search-advanced.md) |
| `panel--intro` and `panel--weighted-underline` render the same | Panels | Open | Documented on [Panels](styles/content/panels.md) |
| `table--bordered` adds only a gold line under the header, no borders | Tables | Open | Documented on [Tables](styles/content/tables.md) |
| When a `list--pipe` row wraps, the line before the break ends with a dangling separator | Lists | Open | Noted on [Lists](styles/content/lists.md) |
| Category marker text (`vm-teaser__cat-marker`) isn't brand colored; only the dot is | Cards and teasers | Open | Documented on [Cards and Teasers](styles/content/cards-and-teasers.md) |
| `category-brand--<name>` on the page title section doesn't color the title | Taxonomy term page | Open | Noted on [Taxonomy Term](styles/pages/taxonomy-term.md) |
| When a deeper submenu opens, the parent's `nav-drill__submenu-wrapper` is only moved out of view with `transform`, so its links and toggles can still be reached with Tab and are still exposed to screen readers. This happens below 1000px, in the 2-column layout (1000–1199px) and in the 3-column layout (1200px and up). `cork-primary-nav` (NavController) has the same problem | Nav drill | Open | Not documented |

## Markup and sample data

These are in campus's Pattern Lab templates and demo data, so they affect what campus's demos show, not the CSS. The docs' examples fix them.

| Bug | Pattern | Status |
| --- | --- | --- |
| A list of objects prints as `[object Object]` | `01-molecules/view-modes/00-listing-person`, `04-card`; `03-templates/02-article` | Open |
| `~left` renders `alignable-promo--right`, and `~right` renders `--left` | `02-organisms/container-queries/00-alignable-promo-in-layout` | Open |
| Article body text printed as `<p><p>…</p></p>` | Article template, `organisms-article-body` | Open |
| An `l-1col` closes after its first panel, leaving the second promo outside it (band 7) | Homepage | Open |
| `search-result__info` renders as "\|  , " with an empty `<p>` | Search page | Open |
| Event teasers' map and details links are empty: `<a class="icon icon--map" href=""></a>` | Event landing | Open |
| Event images have the wrong alt text ("Foal", "Swaddled baby"), and the event body has an empty `<p></p>` | Event | Open |
| Gallery links have `title="false"`, and a poster has two `<img>` elements | Photo gallery, photo gallery landing | Open |
| `<label for="office-hours">` on a `<p>`, which isn't a form control | Person page (kept as campus renders it in the docs) | Open |
| "Service(CAS)" is missing a space | CAS login | Open |
| Social share embeds the AddThis widget, which has shut down | `molecules-social-share`, article, event, photo gallery | Open |
| Social follow labels the `fa-x-twitter` icon "Twitter" | `molecules-social-follow` | Open |
| Breadcrumbs have no `<nav>` wrapper or `aria-current` | `molecules-breadcrumbs` | Open |
| Labels have `for` but their inputs have no `id`; two selects share `id="select"` | Text fields, exposed filter | Open |
| Sign-up form: `type="sign-up-form--short"` on the input, a `label for` that doesn't match the input, and a `<legend>` outside any `<fieldset>` | `molecules-sign-up-form--short` | Open |
| Circle ranking's `<svg><title>` is read as part of the link's text | `molecules-circle-ranking` | Open |
| Modern Aggie Video playlist iframe has no `responsive-iframe` wrapper, so it renders at 300×150 | `atoms-video-aggie-playlist-modern` | Open |
| Video fallback is `<img src="">` | `atoms-video` | Open |
| Priority links, tags and RSS feed have `href=""`; the RSS feed's first item has an empty `<p></p>` | `organisms-priority-links`, `molecules-tags`, `molecules-rss-feed` | Open |
| The white-arrow list demo is on an inline `#dddddd` background, where the white arrows barely show | `atoms-white-arrow` | Open |
| The ordered list demo's text says "unordered list" | `atoms-ordered` | Open |
| A stray `<div>test</div>` | `atoms-sibling-grid` | Open |
| The pattern file is named `10-quad-66-33` but its class is `l-quad--67-33` | `atoms-quad-66-33` | Open |
| A stray closing `</div>` | `molecules-percentage-counter` | Open |
| Empty `style=""` attributes | `molecules-layout-section` | Open |
| The fonts demo shows out-of-date font stacks | `atoms-fonts` | Open |
