# Search

A site search results page: a search form and a list of results, with checkbox filters beside them. For a simple keyword search; see [Advanced Search](search-advanced.md) for facets, sorting and a grid of results.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), [breadcrumbs](../navigation/breadcrumbs.md) and [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md) (see [Footer](../navigation/footer.md)).
2. **Page title:** `page-title` (see [Text Components](../content/text-components.md)).
3. **Filters:** a [`cork-panel-mobile-collapse`](../../reference/elements/cork-panel-mobile-collapse.md) panel (campus's `panel--mobile-collapse`, which collapses behind its title on phones) holding a filter list of [checkboxes](../forms/fields-and-choices.md) (`list--filter checkbox`, see [Lists](../content/lists.md)).
4. **Search form:** a [panel](../content/panels.md) holding a [`cork-search-form`](../../reference/elements/cork-search-form.md) (see [Search](../forms/search.md)).
5. **Results:** a [panel](../content/panels.md) with the [search findings](../content/text-components.md) heading, a [search result](../content/text-components.md) for each result, and a [`cork-pager`](../../reference/elements/cork-pager.md) (see [Pager](../navigation/pager.md)). It switches to its mini view ("Page 1 of 7") below 768px of its own width, which in this column is most screen widths; add `no-mini` to keep the page numbers.

## Layout

`l-container l-basic--flipped` puts the search form and results in the left two thirds and the filters in a sidebar on the right (`l-sidebar-first`) from 992px; narrower, the filters stack above the form, collapsed behind their title.

```html preview
<main class="l-main">
  <section>
    <h1 class="page-title">Site Search</h1>
  </section>
  <div class="l-container l-basic--flipped">

    <div class="l-sidebar-first">
      <cork-panel-mobile-collapse class="o-box">
        <h2 class="panel__title">Filters</h2>
        <div class="panel__content">
          <ul class="list--filter checkbox">
            <li>
              <input id="filter-novels" name="filter" type="checkbox">
              <label for="filter-novels">Novels (23)</label>
            </li>
            <li>
              <input id="filter-stories" name="filter" type="checkbox">
              <label for="filter-stories">Short Stories (8)</label>
            </li>
          </ul>
        </div>
      </cork-panel-mobile-collapse>
    </div>

    <div class="l-content">
      <div class="panel o-box">
        <cork-search-form placeholder="Search..."></cork-search-form>
      </div>
      <div class="panel o-box">
        <h2 class="search-findings">Your search returned 5 results.</h2>
        <div class="search-result">
          <h3 class="search-result__title"><a href="#">Leave It to Psmith, newly digitized</a></h3>
          <p>The 1923 first edition, in which Psmith takes a job at Blandings Castle, is now online with its original dust jacket.</p>
          <div class="search-result__info"><span class="byline">by Bertie Wooster</span> | February 10, 2026</div>
        </div>
        <cork-pager current-page="1" max-page="7" page-param="page"></cork-pager>
      </div>
    </div>

  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/10-search.hbs` (template) and `upstream/patterns/04-pages/09-search.hbs` (page)
