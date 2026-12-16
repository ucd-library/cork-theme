# Pager

Links to the pages of a long list, such as search results. Use [`cork-pager`](../../reference/elements/cork-pager.md) rather than campus's markup: it works out which page numbers to show, and makes the links for you.

## With cork-theme

- **cork-pager** carries its own styles: import the element, `@ucd-lib/cork-theme/elements/cork-pager`.

## The pager

[`cork-pager`](../../reference/elements/cork-pager.md) draws campus's pager: previous and next arrows around a window of page numbers, centered on the current page, with the first and last pages and ellipses for the gaps. Give it the current page and the number of pages.

```html preview
<cork-pager current-page="3" max-page="20" base-path="/search" query-params="q=psmith" page-param="page"></cork-pager>
```

- **Links or buttons:** with `base-path` (or a `linkFunction`), the items are links, e.g. `/search?q=psmith&page=4`. Without, they're buttons that fire `cork-pager-item-click`, for your app to load the page.
- **Mini view:** campus's mini pager, previous, "Page 3 of 20" and next, is shown automatically when the pager is narrower than 768px. `only-mini` always shows it; `no-mini` never does.
- **Fewer numbers:** `visible-link-count` sets how many page numbers to show (7 by default); `no-ellipses` drops the first, last and ellipses.

```html preview
<cork-pager current-page="3" max-page="20" only-mini></cork-pager>
```

## Accessibility

- cork-pager is a `<nav>` labeled "Pagination", and marks the current page for screen readers. If a page has more than one pager, give each a different `nav-aria-label`.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/navigation/pager.hbs`, `pager-mini.hbs`
- Sass: `services/package/styles/sass/4_component/_pager.scss`
