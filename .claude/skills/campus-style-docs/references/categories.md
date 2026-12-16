# Categories

The styles docs are organized by what a developer is trying to do, not by Pattern Lab's atomic levels (atoms, molecules, organisms). Each category is a folder in `docs/styles/`, with a page per component family. The coverage map, `docs/styles/_map.json`, is the full list of pages.

| Category | Folder | Pages |
| --- | --- | --- |
| Foundations | `foundations/` | colors, typography, images-and-logos (also: icons, which points to the icons guide) |
| Layout | `layout/` | containers-and-columns, layout-objects, sections-and-backgrounds |
| Content | `content/` | buttons, lists, tables, alerts, panels, text-components, cards-and-teasers, links-and-promos, stats-and-highlights, hero-banners, media |
| Forms | `forms/` | fields-and-choices, search |
| Navigation | `navigation/` | header-and-menus, breadcrumbs, pager, tabs, sub-nav, footer, social-links |
| Utilities | `utilities/` | u-classes, category-brand |
| Page examples | `pages/` | one per campus template: homepage, basic-page, article, articles-landing, event, event-landing, taxonomy-term, person, person-directory, search, search-advanced, photo-gallery, photo-gallery-landing, cas-login |

## Placing a new pattern

1. **Does a `cork-*` element replace it?** Then map it with `element`, and the page where that element is summarized (the family it belongs to, e.g. a new nav pattern → `navigation/header-and-menus.md`).
2. **Does it belong to an existing family?** A new variant of a card, list, button and so on goes on that family's page. Most new patterns do.
3. **Is it a new family?** Add a page in the closest category, and add it to `docs/styles/readme.md`, and to the docs site's Styles menu (`services/client/dev/elements/cork-theme-app.tpl.js`).
4. **Isn't it page markup?** E.g. Pattern Lab filler, Drupal-only UI, or site setup such as the favicon. Map it with `skip` and a short reason.

How Pattern Lab's folders usually map:

| Pattern Lab | Usually |
| --- | --- |
| `00-atoms/global`, `text` | foundations |
| `00-atoms/images` | foundations/images-and-logos, or the component the image belongs to |
| `00-atoms/layouts`, `quad-layouts`, `01-molecules/objects`, `layout-section` | layout |
| `00-atoms/buttons`, `lists`, `tables`, `media`; `01-molecules/components`, `view-modes`, `hero-banners`, `messaging`, `text`, `media` | content |
| `00-atoms/forms`, `01-molecules/forms` | forms |
| `01-molecules/navigation`, `02-organisms/global` | navigation (mostly elements) |
| `00-atoms/utility-helpers` | utilities |
| `02-organisms/sections` | the page of the items they list |
| `03-templates`, `04-pages` | pages |
