# Article

A news story or blog post: a featured image, title and byline, then the story, with related people and articles in a sidebar. Use it for any dated piece of writing with an author.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), [breadcrumbs](../navigation/breadcrumbs.md) at the top of `<main>` (an article has no separate page title: its `<h1>` is in the content), and the [footer](../navigation/footer.md), with [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md).
2. **Main column, the header:** a featured [image with its caption](../content/media.md) (`figcaption--left` aligns the caption left), the `article__title` (`<h1>`) and `article__subtitle`, then a [byline](../content/text-components.md) and date in a [pipe list](../content/lists.md) (`list--pipe byline byline--italic`), [social share](../navigation/social-links.md) links, and a [quick summary](../content/stats-and-highlights.md) of the story's points.
3. **Main column, the body:** paragraphs and `<h2>`s, with images and a [feature block](../content/links-and-promos.md) floated right at half width (`u-align--right u-width--half`, see [Utility Classes](../utilities/u-classes.md)), a [figure with a caption](../content/media.md) and a [pull quote](../content/text-components.md). It's wrapped in `u-clearfix`, so the floats stay inside it.
4. **Main column, the footer:** media resources, then the primary and secondary categories and the tags, each as [tags](../content/text-components.md) under an [auxiliary heading](../foundations/typography.md).
5. **Sidebar:** the author's [card](../content/cards-and-teasers.md), a "People" panel of [listings](../content/cards-and-teasers.md), a [category filter](../forms/search.md), and "Related Articles" as an [article list](../content/cards-and-teasers.md).

## Layout

`l-container l-basic--flipped` puts the article in `l-content`, two-thirds wide on the left, and `l-sidebar-second` on the right. Below 992px they stack, the article first. Each region holds `panel o-box` panels.

```html preview
<main class="l-main">
  <div class="l-container l-basic--flipped">
    <div class="l-content">
      <div class="panel o-box">
        <div class="figcaption--left">
          <figure>
            <img src="https://library.ucdavis.edu/wp-content/uploads/2025/02/Kids-Activity-Kit_1600x900-1536x864.jpg" alt="Children's books, puzzles and puppets arranged on a table" width="1280" height="720" loading="lazy" />
            <figcaption>The library's collection of children's books and toys.</figcaption>
          </figure>
        </div>

        <h1 class="article__title">Lord Emsworth's Pig Wins Again</h1>
        <h2 class="article__subtitle">The Empress of Blandings takes the silver medal at the Shropshire Agricultural Show for the third year running</h2>

        <ul class="list--pipe byline byline--italic">
          <li><span class="byline">by Reginald Jeeves</span></li>
          <li>August 14, 2026</li>
        </ul>

        <div class="quick-summary">
          <h2 class="quick-summary__title">Quick Summary</h2>
          <div class="quick-summary__body">
            <ul class="list--arrow">
              <li>Third silver medal in a row</li>
              <li>Pig keeper Wellbeloved credited</li>
            </ul>
          </div>
        </div>

        <div class="u-clearfix">
          <p>Lord Emsworth was found in the pig enclosure at dawn, reading Whiffle on The Care of the Pig aloud to the champion.</p>
          <h2>A rival from Matchingham</h2>
          <div class="u-align--right u-width--half">
            <img src="https://library.ucdavis.edu/wp-content/uploads/2025/09/Varied-special-collections-materials_4x3-768x576.jpg" alt="Folders, bound volumes and photographs from special collections, on a table" width="640" height="480" loading="lazy" />
          </div>
          <p>Sir Gregory Parsloe-Parsloe's Pride of Matchingham was again the Empress's closest rival, and again lost by a length of snout.</p>
          <blockquote class="pullquote ">
            <p>She has never looked better. It is the potatoes.</p>
            <p><em>&mdash; Clarence, Ninth Earl of Emsworth</em></p>
          </blockquote>
        </div>

        <h2 class="heading--auxiliary">Tags</h2>
        <a href="" class="tags__tag">Pigs</a>
        <a href="" class="tags__tag">Agricultural Shows</a>
      </div>
    </div>

    <div class="l-sidebar-second">
      <div class="panel o-box">
        <h2 class="panel__title">People</h2>
        <div class="vm-listing ">
          <div class="vm-listing__body">
            <h3 class="vm-listing__title"><a href="">Reginald Jeeves</a></h3>
          </div>
        </div>
      </div>
      <div class="panel o-box">
        <h2 class="panel__title">Related Articles</h2>
        <section class="article-list">
          <div class="vm-listing ">
            <div class="vm-listing__body">
              <h3 class="vm-listing__title "><a href="">Beach the butler retires his bicycle</a></h3>
            </div>
          </div>
          <a href="#" class="icon icon--circle-arrow-right">View All</a>
        </section>
      </div>
    </div>
  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/02-article.hbs` (template), `upstream/patterns/04-pages/02-article.hbs` (page) and `upstream/patterns/02-organisms/body-content/00-article-body.hbs` (the body)
