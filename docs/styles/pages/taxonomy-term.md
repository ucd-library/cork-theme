# Taxonomy Term

Everything tagged with one category or tag: the term's name as the title, then a paged list of article teasers. Use it for a category, subject or tag page, where there's no sidebar to show.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), the [page title](../content/text-components.md) followed by [breadcrumbs](../navigation/breadcrumbs.md), and the [footer](../navigation/footer.md), with [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md). A full-width image as a [title banner](../content/hero-banners.md) can come first, as on the [basic page](basic-page.md).
2. **Title:** campus gives the page title's `<section>` the term's [category brand class](../utilities/category-brand.md), e.g. `category-brand--redbud`. On its own it doesn't change how the title looks: the title stays blue.
3. **Main column:** article [teasers](../content/cards-and-teasers.md), each with its byline, date, categories and summary, then a [`cork-pager`](../../reference/elements/cork-pager.md).

## Layout

One column: `l-container` with only `l-content` in it, which fills the container's width at every screen size. The teasers sit in a `panel o-box`.

```html preview
<main class="l-main">
  <section class="category-brand--redbud">
    <h1 class="page-title">Pig-Keeping</h1>
  </section>

  <div class="l-container">
    <div class="l-content">
      <div class="panel o-box">
        <article class="vm-teaser   ">
          <div class="vm-teaser__body">
            <h3 class="vm-teaser__title "><a href="">Lord Emsworth's Pig Wins Again</a></h3>
            <ul class="vm-teaser__byline">
              <li><span class="byline">by Reginald Jeeves</span></li>
              <li>August 14, 2026</li>
            </ul>
            <ul class="vm-teaser__categories">
              <li class="vm-teaser__cat-marker redbud"><a href="">Pig-Keeping</a></li>
              <li class="vm-teaser__cat-marker tahoe"><a href="">Agricultural Shows</a></li>
            </ul>
            <div class="vm-teaser__summary">The Empress of Blandings takes the silver medal at the Shropshire Agricultural Show for the third year running. [...]</div>
          </div>
        </article>
        <cork-pager current-page="1" max-page="7" base-path="/topics/pig-keeping"></cork-pager>
      </div>
    </div>
  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/06-taxonomy-term.hbs` (template) and `upstream/patterns/04-pages/06-taxonomy-term.hbs` (page)
