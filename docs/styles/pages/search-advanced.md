# Advanced Search

A search page for browsing a catalog: a search form across the top, facet filters down the side, sort and selection controls, and a grid of result cards. For searches with several facets, such as a list of programs or collections; for plain keyword search, see [Search](search.md).

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), [breadcrumbs](../navigation/breadcrumbs.md) and [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md) (see [Footer](../navigation/footer.md)).
2. **Top:** a flush [panel](../content/panels.md) (`panel--flush`) holding a [`cork-search-form`](../../reference/elements/cork-search-form.md) (see [Search](../forms/search.md)). Campus caps its form at 55 characters wide (`search-form__input-wrapper--short`); cork-search-form has no such option, so it spans the row.
3. **Side:** the [search filter](../forms/search.md) (`search-filter`), holding a group of [search facets](../forms/search.md) (`details.search-facets`) for each facet. On phones it's a full-screen overlay, hidden until the page adds `search-filter--open` to `.search-filter`: your app does that when the Filter button is clicked, and removes it on the close and View Results buttons.
4. **Middle:** the [search form actions](../forms/search.md): a Filter button (phones only) and a Sort button that opens a popover, beside the [search selection](../forms/search.md) list of chosen facets. The buttons' icons are Font Awesome classes, so they need Font Awesome's webfont CSS on the page; the filter title's icon on phones does too.
5. **Results:** a panel with `search-results search-results--grid`, holding a [content card](../content/cards-and-teasers.md#content-card) for each result (its button, and the optional badge left out here, also need Font Awesome), then a [`cork-pager`](../../reference/elements/cork-pager.md) (see [Pager](../navigation/pager.md)).

## Layout

`l-container` then `l-search` set a grid from 768px: the search form across the top (`l-top`), the filters in a left column (`l-first`), and the controls (`l-middle`) above the results (`l-content`) on the right, with the cards three across where they fit. Narrower, the regions stack, the cards go one per row, and the filters are hidden behind the Filter button. `l-search` is at least the window's height, and the row with the controls stretches to fill it, so a short list of results sits well below them.

```html preview
<main class="l-main">
  <section>
    <h1 class="page-title">Search the Collections</h1>
  </section>
  <div class="l-container">
    <div class="l-search">
      <div class="l-top">
        <div class="panel panel--flush">
          <cork-search-form placeholder="Search..."></cork-search-form>
        </div>
      </div>

      <div class="l-first">
        <div class="search-filter">
          <div class="search-filter__overlay">
            <header class="search-filter__header">
              <h2 class="search-filter__title">Filters</h2>
              <button class="search-filter__close-btn search-filter__closer" aria-label="Close Filters" data-skip-focus>
                <span class="fa-solid fa-xmark"></span>
              </button>
            </header>
            <details class="search-facets" open>
              <summary class="search-facets__title">Author</summary>
              <ul class="search-facets__list">
                <li class="search-facets__item">
                  <label class="search-facets__label">
                    <input class="search-facets__input" type="checkbox" name="author" value="wodehouse">
                    P. G. Wodehouse
                  </label>
                </li>
              </ul>
            </details>
            <footer class="search-filter__footer">
              <button class="search-filter__footer-btn search-filter__closer">View Results</button>
            </footer>
          </div>
        </div>
      </div>

      <div class="l-middle">
        <div class="search-form__controls">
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
              </ul>
            </div>
          </div>
          <section class="search-selection">
            <h2 class="search-selection__title">Your Selections</h2>
            <ul class="search-selection__list">
              <li><button class="search-selection__btn">P. G. Wodehouse</button></li>
            </ul>
          </section>
        </div>
      </div>

      <div class="l-content">
        <div class="panel search-results search-results--grid">
          <section class="content-card">
            <div class="content-card__figure">
              <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/24-hour-study-768x576.jpg" alt="" width="640" height="480" loading="lazy">
            </div>
            <div class="content-card__body">
              <div class="content-card__pre-title">Novels</div>
              <div class="content-card__title">Summer Lightning</div>
              <div class="content-card__subtitle">Blandings Castle</div>
              <div class="content-card__content">Lord Emsworth's prize pig, the Empress of Blandings, goes missing.</div>
              <footer class="content-card__cta">
                <a href="#" class="btn btn--icon btn--round-corners fa-solid fa-book">Read Online</a>
              </footer>
            </div>
          </section>
        </div>
        <cork-pager current-page="1" max-page="7" page-param="page"></cork-pager>
      </div>

    </div>
  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/10-search-advanced.hbs` (template; campus has no page version)
