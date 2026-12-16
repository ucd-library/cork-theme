# Styles

How to use the UC Davis campus styles: the markup for each component, its variants and classes, and where cork-theme has an element that does the work for you.

The styles come from campus's SiteFarm design system, merged into cork-theme as it changes, with the Library's additions on top. The examples on these pages are campus's own markup, from its Pattern Lab.

## Using them

- **In a page:** add the global stylesheet, `style-ucdlib.css`, once, and write the markup on these pages. See [Without a Build](../getting-started/bundles.md) or [With a Build](../getting-started/build.md) for adding it.
- **In a Lit element's shadow DOM:** the global stylesheet doesn't reach inside a shadow root, so import the partials the element uses as Lit styles, e.g. `@ucd-lib/cork-theme/styles/js/2_base_class/_buttons.css.js`. Each page names its partials.
- **Fonts, images and icons:** see [Images and Fonts](../getting-started/assets.md) and [Icons](../getting-started/icons.md).
- **Elements first:** where cork-theme has a `cork-*` element for a component, such as the header, accordions or the pager, use it rather than campus's markup. The pages here say where.

## Foundations

- [Colors](foundations/colors.md)
- [Typography](foundations/typography.md)
- [Images and Logos](foundations/images-and-logos.md)
- [Icons](../getting-started/icons.md): cork-icon, Font Awesome and the theme's built-in icons

## Layout

- [Containers and Columns](layout/containers-and-columns.md)
- [Layout Objects](layout/layout-objects.md)
- [Sections and Backgrounds](layout/sections-and-backgrounds.md)

## Content

- [Buttons](content/buttons.md)
- [Lists](content/lists.md)
- [Tables](content/tables.md)
- [Alerts](content/alerts.md)
- [Panels](content/panels.md)
- [Text Components](content/text-components.md)
- [Cards and Teasers](content/cards-and-teasers.md)
- [Links and Promos](content/links-and-promos.md)
- [Stats and Highlights](content/stats-and-highlights.md)
- [Hero Banners](content/hero-banners.md)
- [Media](content/media.md)

## Forms

- [Fields and Choices](forms/fields-and-choices.md)
- [Search](forms/search.md)

## Navigation

- [Header and Menus](navigation/header-and-menus.md)
- [Breadcrumbs](navigation/breadcrumbs.md)
- [Pager](navigation/pager.md)
- [Tabs](navigation/tabs.md)
- [Sub Navigation](navigation/sub-nav.md)
- [Footer](navigation/footer.md)
- [Social Links](navigation/social-links.md)

## Utilities

- [Utility Classes](utilities/u-classes.md)
- [Category Brand Colors](utilities/category-brand.md)

## Page Examples

Whole pages, as campus composes them from the components above:

- [Homepage](pages/homepage.md)
- [Basic Page](pages/basic-page.md)
- [Article](pages/article.md) and [Articles Landing](pages/articles-landing.md)
- [Event](pages/event.md) and [Event Landing](pages/event-landing.md)
- [Person](pages/person.md) and [Person Directory](pages/person-directory.md)
- [Taxonomy Term](pages/taxonomy-term.md)
- [Search](pages/search.md) and [Advanced Search](pages/search-advanced.md)
- [Photo Gallery](pages/photo-gallery.md) and [Photo Gallery Landing](pages/photo-gallery-landing.md)
- [CAS Login](pages/cas-login.md)
