# Breadcrumbs

A trail of links from the home page to the current page, at the top of the page's content. Use them on sites more than a level or two deep.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial: `@ucd-lib/cork-theme/styles/js/4_component/_breadcrumbs.css.js`.

## Breadcrumbs

An ordered list, in small italic text, with a dot between items. Each item but the last is a link; the last is the current page, as plain text.

```html preview
<nav aria-label="Breadcrumb">
  <ol class="breadcrumbs">
    <li><a href="#">Home</a></li>
    <li><a href="#">Collections</a></li>
    <li><a href="#">Blandings Castle Archive</a></li>
    <li aria-current="page">Letters of Lord Emsworth</li>
  </ol>
</nav>
```

The list and the dots are inset on each side by the theme's containers' edge spacing, so they don't need another padded box around them.

## Dots

Campus follows the breadcrumbs with a row of five dots, gold by default. To change their color, add a [category brand class](../utilities/category-brand.md), e.g. `category-brand--redbud`.

```html preview
<div class="breadcrumbs__dots"></div>
<div class="breadcrumbs__dots category-brand--redbud"></div>
```

## Classes

| Class | On | Does |
| --- | --- | --- |
| `breadcrumbs` | `<ol>` | The breadcrumb trail |
| `breadcrumbs__dots` | an empty `<div>` | A row of dots, in the category brand color (gold by default) |

## Accessibility

- **Wrap the list in `<nav aria-label="Breadcrumb">`,** as above, so screen readers can find it as navigation. Campus's demo leaves this out.
- **Mark the current page** with `aria-current="page"` on its item.
- **The dots** are decoration, with no text: screen readers skip them.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/navigation/breadcrumbs.hbs`
- Sass: `services/package/styles/sass/4_component/_breadcrumbs.scss`
