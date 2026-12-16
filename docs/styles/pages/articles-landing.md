# Articles Landing

A news or blog index: one featured story, then the latest stories as a paged list, with top stories, categories and tags in a sidebar. Use it as the landing page for a set of [articles](article.md).

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), the [page title](../content/text-components.md) followed by [breadcrumbs](../navigation/breadcrumbs.md), and the [footer](../navigation/footer.md), with [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md).
2. **Main column:** a [featured](../content/cards-and-teasers.md) story (`vm-featured`) in its own panel, then a "Latest News" panel: a [latest news list](../content/cards-and-teasers.md) of [teasers](../content/cards-and-teasers.md), with a [`cork-pager`](../../reference/elements/cork-pager.md) at the end.
3. **Sidebar:** "Top Stories" as an [article list](../content/cards-and-teasers.md) of listings, a [category filter](../forms/search.md), and [tags](../content/text-components.md).

## Layout

`l-container l-basic--flipped` puts the stories in `l-content`, two-thirds wide on the left, and `l-sidebar-second` on the right. Below 992px they stack, the stories first. Each region holds `panel o-box` panels.

```html preview
<main class="l-main">
  <section class="">
    <h1 class="page-title">News</h1>
  </section>

  <div class="l-container l-basic--flipped">
    <div class="l-content">
      <div class="panel o-box">
        <section class="vm-featured">
          <img src="https://library.ucdavis.edu/wp-content/uploads/2025/09/Open-Access-Book-Covers-2018-2025-1536x864.jpg" alt="Rows of book covers on a yellow background" width="1280" height="720" loading="lazy" />
          <h2 class="vm-featured__title">Lord Emsworth's Pig Wins Again</h2>
          <h3 class="vm-featured__subtitle">The Empress of Blandings takes the silver medal at the Shropshire Agricultural Show for the third year running...</h3>
        </section>
      </div>
      <div class="panel o-box">
        <h2 class="panel__title">Latest News</h2>
        <section class="latest-news">
          <article class="vm-teaser   ">
            <div class="vm-teaser__body">
              <h3 class="vm-teaser__title "><a href="">Psmith joins the reference desk</a></h3>
              <ul class="vm-teaser__byline">
                <li><span class="byline">by Reginald Jeeves</span></li>
                <li>August 10, 2026</li>
              </ul>
              <ul class="vm-teaser__categories">
                <li class="vm-teaser__cat-marker admin-blue"><a href="">Library News</a></li>
              </ul>
            </div>
          </article>
          <cork-pager current-page="1" max-page="7" base-path="/news"></cork-pager>
        </section>
      </div>
    </div>

    <div class="l-sidebar-second">
      <div class="panel o-box">
        <h2 class="panel__title">Top Stories</h2>
        <section class="article-list">
          <div class="vm-listing ">
            <div class="vm-listing__body">
              <h3 class="vm-listing__title "><a href="">Beach the butler retires his bicycle</a></h3>
            </div>
          </div>
          <a href="#" class="icon icon--circle-arrow-right">View All</a>
        </section>
      </div>
      <div class="panel o-box">
        <h2 class="panel__title">Categories</h2>
        <ul class="category-filter">
          <li class="category-filter__list-item  category-brand--admin-blue">
            <a href="" class="category-filter__link">Library News</a>
          </li>
        </ul>
      </div>
      <div class="panel o-box">
        <h2 class="panel__title">Tags</h2>
        <a href="" class="tags__tag">Pigs</a>
      </div>
    </div>
  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/03-articles-landing.hbs` (template) and `upstream/patterns/04-pages/03-articles-landing.hbs` (page)
