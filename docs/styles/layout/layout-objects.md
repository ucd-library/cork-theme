# Layout Objects

Small, unstyled layout helpers, for the arrangement inside a region rather than the page's columns: padding (`o-box`), spacing between siblings (`o-flow`), an image beside text (`o-media`) and rows of items (`o-pack`, `o-flex-region`). They add no colors or borders, except `o-box-wrapper`'s white background. For the page's columns, see [Containers and Columns](containers-and-columns.md).

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the objects partial, which has them all: `@ucd-lib/cork-theme/styles/js/3_objects/_index.css.js`.
- **Box padding:** campus sets `o-box`'s padding to none, as its own design no longer uses it. cork-theme keeps it, at 0.75rem.

## Box

`o-box` pads its content on every side, 0.75rem by default. Add `o-box--small` for less, `o-box--large` for more (from 992px; the default below that), or `o-box--flush` for none.

```html preview
<section class="o-box">
  The Library's reading room is open to all, including Bertie Wooster.
</section>

<section class="o-box o-box--small u-bg--opaque u-space-mb">
  A small box, for a short note: <em>Right Ho, Jeeves</em> is due back on Friday.
</section>

<section class="o-box o-box--large u-bg--opaque u-space-mb">
  A large box, for room around a feature: the Blandings Castle archive.
</section>
```

The box adds no background or border: campus's `u-bg--opaque` gives it a white background, and `u-space-mb` a bottom margin (see [Utility Classes](../utilities/u-classes.md)). The last element in a box has no bottom margin, so the padding is even.

## Box wrapper

`o-box-wrapper` pads a group of regions, gives them a white background, and adds a bottom margin of 2rem. Campus puts it on a [content and sidebar layout](containers-and-columns.md#content-and-sidebars):

```html preview
<section class="o-box-wrapper l-basic">
  <div class="l-content">
    Psmith arrives at Blandings Castle, posing as a Canadian poet.
  </div>
  <div class="l-sidebar-first">
    <strong>Leave It to Psmith</strong>
  </div>
</section>
```

Its padding is 1rem: `o-box-wrapper--small` makes it 0.5rem, and `o-box-wrapper--large` 2rem. `o-box-wrapper--flush` removes the bottom margin. On a white page, the background doesn't show: use it on a colored one.

## Flow

`o-flow` puts the same space, 1rem, between each of its children, whatever they are, and removes the last one's bottom margin:

```html preview
<section class="o-flow">
  <div>
    <p>Jeeves's reading list, in order:</p>
  </div>
  <ul>
    <li>Spinoza's Ethics</li>
  </ul>
  <blockquote>
    <p>"You would not enjoy Nietzsche, sir. He is fundamentally unsound."</p>
  </blockquote>
  <div>
    <p>Spinoza, then, it is.</p>
  </div>
</section>
```

## Media

An image beside its text: the image keeps its size, and the text fills the rest of the width. Add `o-media--rev` to put the image on the right.

```html preview
<div class="o-media">
  <div class="o-media__figure">
    <a href="#"><img src="https://library.ucdavis.edu/wp-content/uploads/2023/05/ChineseCookbook_1991_CoverThumb-135x135.jpg" alt="The cover of Chinese Cookery, 1911" width="135" height="135" loading="lazy"></a>
  </div>
  <div class="o-media__body">
    <h2><a href="#">Right Ho, Jeeves</a></h2>
    <p>Bertie Wooster takes charge of his friends' troubles, against Jeeves's advice, and Gussie Fink-Nottle presents the prizes at Market Snodsbury Grammar School.</p>
  </div>
</div>
```

- The gap between image and text is 1rem. `o-media--small` makes it 0.5rem, `o-media--large` 2rem, and `o-media--flush` removes it.
- It stays side by side on phones. For a list of articles or events, [listings and teasers](../content/cards-and-teasers.md) are styled versions of this.

## Pack

`o-pack` keeps its children in one row, each the same width, at every width. It doesn't wrap, so use it for a few short items.

```html preview
<section class="o-pack o-pack--small">
  <div class="o-pack__item">
    <p>Jeeves</p>
  </div>
  <div class="o-pack__item">
    <p>Wooster</p>
  </div>
  <div class="o-pack__item">
    <p>Psmith</p>
  </div>
  <div class="o-pack__item">
    <p>Ukridge</p>
  </div>
</section>
```

- **Gutters:** none by default. `o-pack--small` adds 1rem between items, and `o-pack--large` 2rem; both keep the row's outer edges in line with the content around it.
- `o-pack--auto` is meant to size each item by its content, but has no effect: the stylesheet's equal-width rule comes after it and wins.
- `o-pack--rev` reverses the items' order, right to left.

## Flex region

`o-flex-region` lays out its children by the space it has: one to a row on phones, two to a row from 768px, and all in one row from 992px, each sized by its content (at least a fifth of the width).

```html preview
<section class="o-flex-region">
  <div class="o-flex-region__item">
    <p>The Drones Club</p>
    <p>Members: Bertie Wooster, Bingo Little and Gussie Fink-Nottle.</p>
  </div>
  <div class="o-flex-region__item">
    <p>Blandings Castle</p>
  </div>
  <div class="o-flex-region__item">
    <p>Brinkley Court</p>
  </div>
  <div class="o-flex-region__item">
    <p>Totleigh Towers</p>
  </div>
</section>
```

Each item has a bottom margin of 1rem. The styles apply to any child: `o-flex-region__item` has none of its own.

## Changing the spacing

Each object's spacing is a custom property. Set its `-default` property, e.g. on `:root`, to change it for every one on the page:

```css
:root {
  --o-box-spacer-default: 1rem;
  --o-flow-spacer-default: 1.5rem;
}
```

The properties are `--o-box-spacer-default`, `--o-box-wrapper-spacer-default`, `--o-flow-spacer-default`, `--o-media-gutter-default`, `--o-pack-spacer-default` and `--o-flex-region-spacer-default`. The size modifiers, such as `o-box--small`, still set their own.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `o-box` | any block | Pads its content, 0.75rem |
| `o-box--small`, `o-box--large`, `o-box--flush` | with `o-box` | Less, more (from 992px) or no padding |
| `o-box-wrapper` | a wrapper | Padding, a white background and a bottom margin |
| `o-box-wrapper--small`, `o-box-wrapper--large` | with `o-box-wrapper` | Less or more padding |
| `o-box-wrapper--flush` | with `o-box-wrapper` | No bottom margin |
| `o-flow` | a wrapper | 1rem between its children |
| `o-media`, with `__figure`, `__body` | a wrapper | An image beside its text |
| `o-media--rev` | with `o-media` | Image on the right |
| `o-media--small`, `o-media--large`, `o-media--flush` | with `o-media` | A smaller, larger or no gap |
| `o-pack` | a wrapper | Children in one row, equal widths |
| `o-pack--small`, `o-pack--large` | with `o-pack` | Gutters between items |
| `o-pack--auto` | with `o-pack` | Meant to size items by their content; has no effect (see [Pack](#pack)) |
| `o-pack--rev` | with `o-pack` | Items right to left |
| `o-flex-region` | a wrapper | Children one, two, or all to a row, by width |

## Accessibility

- **Visual order:** `o-media--rev` and `o-pack--rev` change only where things show, not the order screen readers and keyboards follow. Put the content in the order it should be read.
- **Images:** in a media object, give the image an empty `alt=""` if it only repeats the linked title beside it.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/objects/` (`00-o-box.hbs` to `05-o-flow.hbs`)
- Sass: `services/package/styles/sass/3_objects/` (`_o-box.scss`, `_o-box-wrapper.scss`, `_o-flow.scss`, `_o-media.scss`, `_o-pack.scss`, `_o-flex-region.scss`); cork-theme's padding for `o-box` is set in `services/package/styles/ucdlib-sass/_config.scss`
