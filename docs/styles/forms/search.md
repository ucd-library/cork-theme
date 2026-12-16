# Search

The pieces of a search page: the search box, filter and sort buttons, facets to narrow the results, the user's selected filters, and a list of categories to browse. For the search box, use [`cork-search-form`](#search-box); the rest is campus markup.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial for each one you use, from `@ucd-lib/cork-theme/styles/js/4_component/`: `_search-form.css.js` (filter and sort buttons), `_search-filter.css.js`, `_search-facets.css.js`, `_search-selection.css.js`, `_category-filter.css.js`.
- **Icons:** the filter panel's title icon and the selections' remove icons are drawn by the global stylesheet, with no Font Awesome needed. The filter and sort buttons and the filter panel's close button hold Font Awesome icons (`<span class="fa-solid ...">`), which need Font Awesome on the page (see [Icons](../../getting-started/icons.md)); without it, they show no icon.
- **No JavaScript is included** for the filter panel's open and close buttons: your app adds and removes the class (see [Filter panel](#filter-panel)).

## Search box

Use [`cork-search-form`](../../reference/elements/cork-search-form.md) rather than campus's markup: a rounded, light blue search box with a round search button. It submits natively to `form-action`, or fires a `cork-search` event for your app to handle, and can add facet buttons below the box. It also goes in the header's search tray (see [Header and Menus](../navigation/header-and-menus.md)).

```html preview
<cork-search-form placeholder="Search the catalog">
  <button name="books">Books</button>
  <button name="articles">Articles</button>
</cork-search-form>
```

## Filter and sort buttons

Pale gold, italic buttons that go with the search box: one opens the [filter panel](#filter-panel), the other a sort menu. The filter button shows only on screens narrower than 768px, where the filter panel is hidden until it's opened. The sort menu is a native [popover](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API), opened by the button's `popovertarget` with no JavaScript, and placed below the button in browsers with CSS anchor positioning.

```html preview
<div class="search-form__actions">
  <button class="search-form__btn-filter search-form__actions-btn">
    <span class="fa-solid fa-sliders"></span> Filter
  </button>
  <button class="search-form__btn-sort search-form__actions-btn" popovertarget="search-sort-popover">
    <span class="fa-solid fa-arrow-up-short-wide"></span> Sort
  </button>
  <div class="search-form__sort-popover" id="search-sort-popover" popover>
    <ul>
      <li><button>Relevance</button></li>
      <li><button>Title</button></li>
      <li><button>Date Published</button></li>
      <li><a href="#">Author</a></li>
    </ul>
  </div>
</div>
```

The menu's items can be buttons or links.

## Facets

A group of checkboxes to narrow the results, in a `<details>` that opens and closes with a plus or minus on the right of its title. A checked box fills gold with a dark blue tick. Lists longer than about five items scroll.

```html preview
<details class="search-facets" open>
  <summary class="search-facets__title">Format</summary>
  <ul class="search-facets__list">
    <li class="search-facets__item">
      <label class="search-facets__label">
        <input class="search-facets__input" type="checkbox" name="format" value="book">
        Book
      </label>
    </li>
    <li class="search-facets__item">
      <label class="search-facets__label">
        <input class="search-facets__input" type="checkbox" name="format" value="manuscript">
        Manuscript
      </label>
    </li>
    <li class="search-facets__item">
      <label class="search-facets__label">
        <input class="search-facets__input" type="checkbox" name="format" value="photograph">
        Photograph
      </label>
    </li>
  </ul>
</details>
```

Leave out `open` to start it closed.

## Filter panel

Groups the facets. On screens 768px and wider, it's just the facets. Narrower, it becomes a full-screen panel with a "Filters" header, a close button and a "View Results" button, hidden until it's opened. To open it, add `search-filter--open` to `.search-filter`, e.g. from the [filter button](#filter-and-sort-buttons); to close it, remove the class, e.g. from the buttons with `search-filter__closer`. The theme doesn't include this script.

```html preview
<div class="search-filter">
  <div class="search-filter__overlay">
    <header class="search-filter__header">
      <h2 class="search-filter__title">Filters</h2>
      <button class="search-filter__close-btn search-filter__closer" aria-label="Close Filters" data-skip-focus>
        <span class="fa-solid fa-xmark"></span>
      </button>
    </header>
    <details class="search-facets" open>
      <summary class="search-facets__title">Format</summary>
      <ul class="search-facets__list">
        <li class="search-facets__item">
          <label class="search-facets__label">
            <input class="search-facets__input" type="checkbox" name="format" value="book">
            Book
          </label>
        </li>
        <li class="search-facets__item">
          <label class="search-facets__label">
            <input class="search-facets__input" type="checkbox" name="format" value="manuscript">
            Manuscript
          </label>
        </li>
      </ul>
    </details>
    <details class="search-facets" open>
      <summary class="search-facets__title">Collection</summary>
      <ul class="search-facets__list">
        <li class="search-facets__item">
          <label class="search-facets__label">
            <input class="search-facets__input" type="checkbox" name="collection" value="blandings">
            Blandings Castle Archive
          </label>
        </li>
        <li class="search-facets__item">
          <label class="search-facets__label">
            <input class="search-facets__input" type="checkbox" name="collection" value="drones">
            The Drones Club Papers
          </label>
        </li>
      </ul>
    </details>
    <footer class="search-filter__footer">
      <button class="search-filter__footer-btn search-filter__closer">View Results</button>
    </footer>
  </div>
</div>
```

## Selections

The filters the user has chosen, as blue buttons with a remove icon. Clicking one should remove that filter: your app handles the click.

```html preview
<section class="search-selection">
  <h2 class="search-selection__title">Your Selections</h2>
  <ul class="search-selection__list">
    <li><button class="search-selection__btn">Book</button></li>
    <li><button class="search-selection__btn">Blandings Castle Archive</button></li>
    <li><button class="search-selection__btn">1920 to 1939</button></li>
  </ul>
</section>
```

## Category filter

A list of category links, each with a ring in its [category brand color](../utilities/category-brand.md) (`category-brand--<name>` on the `<li>`). The current one, `category-filter__list-item--active`, is a blue bar with a point on its left and a white ring. Others turn light blue on hover.

```html preview
<ul class="category-filter">
  <li class="category-filter__list-item category-filter__list-item--active category-brand--admin-blue">
    <a href="#" class="category-filter__link">All Collections</a>
  </li>
  <li class="category-filter__list-item category-brand--double-decker">
    <a href="#" class="category-filter__link">Blandings Castle</a>
  </li>
  <li class="category-filter__list-item category-brand--tahoe">
    <a href="#" class="category-filter__link">Jeeves and Wooster</a>
  </li>
  <li class="category-filter__list-item category-brand--redbud">
    <a href="#" class="category-filter__link">Psmith</a>
  </li>
  <li class="category-filter__list-item category-brand--quad">
    <a href="#" class="category-filter__link">Ukridge</a>
  </li>
</ul>
```

## Filter fields

Campus's exposed filter is a row of ordinary [fields](fields-and-choices.md), for filtering a list by text or a select, with an Apply button. Its `views-filters` classes have no styles of their own: the fields stack, full width.

```html preview
<div class="views-filters">
  <div class="field-container--small views-filters__text-field">
    <label for="filter-title">Title</label>
    <input type="text" id="filter-title" placeholder="e.g. Heavy Weather">
  </div>
  <div class="field-container--small views-filters__select-field">
    <label for="filter-series">Series</label>
    <select id="filter-series">
      <option>Blandings Castle</option>
      <option>Jeeves and Wooster</option>
      <option>Psmith</option>
    </select>
  </div>
  <div class="field-container--small views-filters__submit-field">
    <a href="#" class="btn--primary">Apply</a>
  </div>
</div>
```

## Classes

| Class | On | Does |
| --- | --- | --- |
| `search-form__actions` | `<div>` | Lays out the filter and sort buttons in a row |
| `search-form__actions-btn` | `<button>` | A pale gold, italic button |
| `search-form__btn-filter` | with `search-form__actions-btn` | Shown only below 768px |
| `search-form__btn-sort` | with `search-form__actions-btn` | Anchors the sort menu |
| `search-form__sort-popover` | a `popover` `<div>` | The sort menu |
| `search-facets`, with `__title`, `__list`, `__item`, `__label`, `__input` | `<details>` | A facet group |
| `search-filter`, with `__overlay`, `__header`, `__title`, `__close-btn`, `__footer`, `__footer-btn` | `<div>` | The filter panel |
| `search-filter--open` | with `search-filter` | Shows the panel, below 768px |
| `search-filter__closer` | buttons in the panel | A hook for your script to close it; no styles |
| `search-selection`, with `__title`, `__list`, `__btn` | `<section>` | The user's selected filters |
| `category-filter`, with `__list-item`, `__link` | `<ul>` | A category list |
| `category-filter__list-item--active` | the current `<li>` | Highlights it |

## Accessibility

- **Label the search box.** `cork-search-form` gives its input a visually hidden label, "Search" by default: set `label-text` if your search is narrower, e.g. "Search the catalog".
- **Icon-only buttons need a name:** keep the filter panel's close button's `aria-label`.
- **Selections:** a button's text is only the filter's name. Add hidden text, or an `aria-label` such as "Remove Book", so screen reader users know clicking removes it.
- **Category filter:** mark the current link with `aria-current="page"` as well as the active class.
- **The filter panel**, when open on a small screen, covers the page. Move focus into it when it opens, and back to the filter button when it closes.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/forms/` (`search-form.hbs`, `search-form-actions.hbs`, `search-facets.hbs` and `~scroll`, `search-filter.hbs`, `search-selection.hbs`, `03-exposed-filter.hbs`), `01-molecules/navigation/category-filter.hbs`
- Sass: `services/package/styles/sass/4_component/` (`_search-form.scss`, `_search-facets.scss`, `_search-filter.scss`, `_search-selection.scss`, `_category-filter.scss`)
