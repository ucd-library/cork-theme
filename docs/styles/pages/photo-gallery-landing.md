# Photo Gallery Landing

A list of photo galleries, each shown as a poster linking to its [photo gallery](photo-gallery.md) page, with a category filter beside them.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), [breadcrumbs](../navigation/breadcrumbs.md) and [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md) (see [Footer](../navigation/footer.md)).
2. **Page title:** `page-title` (see [Text Components](../content/text-components.md)).
3. **Filter:** a [`cork-panel-mobile-collapse`](../../reference/elements/cork-panel-mobile-collapse.md) panel (campus's `panel--mobile-collapse`, which collapses behind its title on phones) holding a [category filter](../forms/search.md) (`category-filter`), whose items each take a [category brand color](../utilities/category-brand.md); `category-filter__list-item--active` marks the current one.
4. **Galleries:** a [panel](../content/panels.md) holding a two-column [poster list](../content/cards-and-teasers.md#poster) (`poster-list poster-list--2-col`), with a [poster](../content/cards-and-teasers.md#poster) for each gallery, each in a [category brand color](../utilities/category-brand.md).

## Layout

`l-container l-basic--flipped` puts the posters in the left two thirds and the filter in a sidebar on the right (`l-sidebar-first`) from 992px; narrower, the filter stacks above the posters, collapsed behind its title. The posters go two across from 768px to 991px and from 1200px, and one per row otherwise.

```html preview
<main class="l-main">
  <section>
    <h1 class="page-title">Photo Galleries</h1>
  </section>
  <div class="l-container l-basic--flipped">

    <div class="l-sidebar-first">
      <cork-panel-mobile-collapse class="o-box">
        <h2 class="panel__title">Filter by Category</h2>
        <div class="panel__content">
          <ul class="category-filter">
            <li class="category-filter__list-item category-filter__list-item--active category-brand--admin-blue">
              <a href="#" class="category-filter__link">Blandings Castle</a>
            </li>
            <li class="category-filter__list-item category-brand--double-decker">
              <a href="#" class="category-filter__link">The Drones Club</a>
            </li>
          </ul>
        </div>
      </cork-panel-mobile-collapse>
    </div>

    <div class="l-content">
      <div class="panel o-box">
        <section class="poster-list poster-list--2-col">
          <a href="#" class="vm-poster category-brand--double-decker">
            <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8243b-2000x1293.jpg" alt="" width="2000" height="1293" loading="lazy">
            <div class="vm-poster__body">
              <div class="vm-poster__body-text">
                <h2 class="vm-poster__title">Sighthounds in the Collection</h2>
                <p>Greyhounds, borzois and an Afghan hound, in bronze, plaster and porcelain.</p>
              </div>
            </div>
          </a>
          <a href="#" class="vm-poster category-brand--poppy">
            <img src="https://library.ucdavis.edu/wp-content/uploads/2024/05/East-Asian-Languages-Collection_16x9-1536x864.jpg" alt="" width="1280" height="720" loading="lazy">
            <div class="vm-poster__body">
              <div class="vm-poster__body-text">
                <h2 class="vm-poster__title">An Evening at the Drones</h2>
                <p>Bread rolls, darts and the annual golf sweepstake.</p>
              </div>
            </div>
          </a>
        </section>
      </div>
    </div>

  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/12-photo-gallery-landing.hbs` (template) and `upstream/patterns/04-pages/11-photo-gallery-landing.hbs` (page)
