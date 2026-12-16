# Basic Page

A page of text in a main column, with a sidebar on the right for the section's navigation and other panels. Use it for most content pages: about pages, policies, help and how-tos.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), then [breadcrumbs](../navigation/breadcrumbs.md) under the page title, and the [footer](../navigation/footer.md), with [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md), at the bottom.
2. **Above the title (optional):** a full-width image as a [title banner](../content/hero-banners.md), and a [`cork-nav-sub-popover`](../../reference/elements/cork-nav-sub-popover.md) button that opens the section's navigation. Campus shows these in its "featured image" variant.
3. **Title:** the [page title](../content/text-components.md). An [error alert](../content/alerts.md) can follow the breadcrumbs, for an emergency notice.
4. **Main column:** one [boxed panel](../layout/layout-objects.md) of text: an [underlined heading](../foundations/typography.md), a [figure with a caption](../content/media.md) floated right at half width (`u-align--right u-width--half`, see [Utility Classes](../utilities/u-classes.md)), paragraphs, then a [download list](../content/lists.md) and [tags](../content/text-components.md) under [auxiliary headings](../foundations/typography.md).
5. **Sidebar:** the section's [sub navigation](../navigation/sub-nav.md), with [`cork-nav-sub`](../../reference/elements/cork-nav-sub.md), and a "Follow Us" panel of [social links](../navigation/social-links.md). The social icons are Font Awesome classes, so need Font Awesome on the page.

## Layout

`l-container l-basic--flipped` puts `l-content` on the left, two-thirds wide, and the sidebars (`l-sidebar-first`, then `l-sidebar-second`) on the right. Below 992px they stack, content first. Each region holds `panel o-box` panels.

```html preview
<main class="l-main">
  <section class="">
    <h1 class="page-title">About the Library</h1>
  </section>

  <div class="l-container l-basic--flipped">
    <div class="l-content">
      <div class="panel o-box">
        <h2 class="heading--underline">Our Story</h2>
        <div class="u-align--right u-width--half">
          <figure>
            <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/24-hour-study-768x576.jpg" alt="Long study tables in a library reading room" width="640" height="480" loading="lazy" />
            <figcaption>The library, where Lord Emsworth keeps Whiffle on The Care of the Pig</figcaption>
          </figure>
        </div>
        The castle library has stood in the west wing since 1872. Its shelves hold the family papers, the Earl's agricultural reading and, in a locked case, the Hon. Galahad Threepwood's unpublished memoirs.
        <h3>Visiting the reading room</h3>
        The reading room is open to scholars by appointment. Beach, the butler, will show you in.

        <h2 class="heading--auxiliary">Documents</h2>
        <ul class="list--download ">
          <li><a class="icon icon--link icon--download" href="">Reading Room Rules</a></li>
        </ul>

        <h2 class="heading--auxiliary">Tags</h2>
        <a href="" class="tags__tag">History</a>
        <a href="" class="tags__tag">Visit</a>
      </div>
    </div>

    <div class="l-sidebar-second">
      <div class="panel o-box">
        <cork-nav-sub>
          <h2><a href="#">About the Library</a></h2>
          <ul>
            <li><a href="#">Collections</a></li>
            <li><a href="#">Hours</a></li>
            <li><a href="#">History</a></li>
          </ul>
        </cork-nav-sub>
      </div>
      <div class="panel o-box">
        <h2 class="panel__title">Follow Us</h2>
        <div class="social-follow ">
          <ul>
            <li>
              <a href="#">
                <i aria-hidden="true" class="fab fa-instagram fa-2x" title="Instagram"></i>
                <span class="u-hidden--visually">Instagram</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</main>
```

With a featured image, a title banner image and the sub-nav popover come first in `<main>`, before the page title:

```html
<img src="https://library.ucdavis.edu/wp-content/uploads/2022/11/OER-Discovery-workshop-featured-image-2000x462.jpeg" alt="Books stacked on a table by a window" width="2000" height="460" loading="lazy" />
<cork-nav-sub-popover button-label="In this section">
  <h2><a href="#">About the Library</a></h2>
  <ul>
    <li><a href="#">Collections</a></li>
  </ul>
</cork-nav-sub-popover>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/01-basic-page.hbs` (template) and `upstream/patterns/04-pages/01-basic-page.hbs` (page, and its `~featured` variant)
