# Photo Gallery

A page for one gallery: an introduction, a grid of thumbnails that open full size in a lightbox, and the gallery's category and tags. Linked from a [photo gallery landing](photo-gallery-landing.md) page.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), [breadcrumbs](../navigation/breadcrumbs.md) and [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md) (see [Footer](../navigation/footer.md)).
2. **Page title:** `page-title` (see [Text Components](../content/text-components.md)).
3. **Content:** a [panel](../content/panels.md) holding:
   - share links, then an introduction, spaced from the gallery with `u-space-mb--large` (see [Utility Classes](../utilities/u-classes.md)). Campus's sample loads a third-party share widget; use the [social share links](../navigation/social-links.md) instead;
   - the gallery: a [`cork-image-gallery`](../../reference/elements/cork-image-gallery.md) (see [Media](../content/media.md)), which replaces campus's `gallery` markup and its PhotoSwipe lightbox. Its heading names the gallery for screen readers, and isn't shown;
   - the category and tags: `heading--auxiliary` headings and [tags](../content/text-components.md) (`tags__tag`).

## Layout

One full-width column: `l-container` holding `l-content`. The gallery's thumbnails fill as many columns as fit, two across on a phone.

```html preview
<main class="l-main">
  <section>
    <h1 class="page-title">Sighthounds in the Collection</h1>
  </section>
  <div class="l-container">

    <div class="l-content">
      <div class="panel o-box">
        <div class="u-space-mb--large">
          <!-- social share links -->
          <p>Greyhounds, borzois and an Afghan hound, in bronze, plaster and porcelain.</p>
        </div>

        <cork-image-gallery>
          <h2>Sighthounds in the Collection</h2>
          <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8134-2000x1395.jpg" data-pswp-width="2000" data-pswp-height="1395" title="Two greyhounds at rest">
            <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8134-768x536.jpg" alt="A bronze sculpture of two greyhounds lying side by side" width="352" height="246" loading="lazy">
          </a>
          <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8191b-2000x1673.jpg" data-pswp-width="2000" data-pswp-height="1673" title="An Afghan hound, in plaster">
            <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8191b-768x642.jpg" alt="A pale sculpture of a standing Afghan hound" width="352" height="294" loading="lazy">
          </a>
          <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8218b-2000x1707.jpg" data-pswp-width="2000" data-pswp-height="1707" title="A greyhound and the dressing table">
            <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8218b-768x655.jpg" alt="A bronze greyhound with its front paws on a stool beside a dressing table" width="352" height="300" loading="lazy">
          </a>
        </cork-image-gallery>

        <h2 class="heading--auxiliary">Category</h2>
        <a href="#" class="tags__tag">Shropshire</a>

        <h2 class="heading--auxiliary">Tags</h2>
        <a href="#" class="tags__tag">Castles</a>
        <a href="#" class="tags__tag">Gardens</a>
        <a href="#" class="tags__tag">Pigs</a>
      </div>
    </div>

  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/11-photo-gallery.hbs` (template) and `upstream/patterns/04-pages/10-photo-gallery.hbs` (page)
