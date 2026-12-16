# Panels

A panel is a titled block of content, e.g. in a sidebar or a column of a landing page: a heading, then whatever goes under it. Modifiers change the heading's style or add an icon to it. For a block whose content opens and closes, use [`cork-collapse`](#collapse); for a panel that collapses on phones, [`cork-panel-mobile-collapse`](#collapsing-on-small-screens).

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partials: `@ucd-lib/cork-theme/styles/js/4_component/_panel.css.js`, and for the feed list, `@ucd-lib/cork-theme/styles/js/4_component/_rss-feed.css.js`.
- **Title icons** (`panel--icon-<name>`) are drawn by the global stylesheet's built-in Font Awesome glyphs: no Font Awesome needed. A custom icon needs Font Awesome, or cork-icon (see [Custom icon](#custom-icon)).

## The panel

A `panel` with a `panel__title` heading and a `<section>` for its content. The title is bold and dark blue, and the panel has a white background and a bottom margin.

```html preview
<div class="panel">
  <h2 class="panel__title">Library Hours</h2>
  <section>
    <p>Shields Library is open from 7:30am until midnight on weekdays.</p>
  </section>
</div>
```

## Title styles

Add one of these to the panel to change its title:

```html preview
<div class="panel panel--intro">
  <h2 class="panel__title">New Acquisitions</h2>
  <section>
    <p>Twelve Wodehouse first editions, from the estate of a Shropshire peer.</p>
  </section>
</div>

<div class="panel panel--weighted-underline">
  <h2 class="panel__title">New Acquisitions</h2>
  <section>
    <p>Twelve Wodehouse first editions, from the estate of a Shropshire peer.</p>
  </section>
</div>

<div class="panel panel--center-underline">
  <h2 class="panel__title">New Acquisitions</h2>
  <section>
    <p>Twelve Wodehouse first editions, from the estate of a Shropshire peer.</p>
  </section>
</div>

<div class="panel panel--auxiliary">
  <h2 class="panel__title">New Acquisitions</h2>
  <section>
    <p>Twelve Wodehouse first editions, from the estate of a Shropshire peer.</p>
  </section>
</div>
```

| Class | Title looks like |
| --- | --- |
| `panel--intro` | Large and light, with a row of gold dots under it |
| `panel--weighted-underline` | Much the same as `panel--intro` |
| `panel--center-underline` | Large, bold and centered, with gold dots under it |
| `panel--auxiliary` | Bold italic |

They use the heading styles of the same names: see [Typography](../foundations/typography.md).

## Title icons

Add `panel--icon` and an icon class for an icon before the title, in the icon's own color. Without an icon class, it's a dark blue light bulb.

```html preview
<div class="panel panel--icon panel--icon-mustang">
  <h2 class="panel__title">About the Library</h2>
  <section>
    <p>Four libraries, and some three million volumes.</p>
  </section>
</div>
```

| Class | Icon |
| --- | --- |
| `panel--icon-mustang` | A horse's head, dark blue |
| `panel--icon-flask` | A flask, green |
| `panel--icon-bullhorn` | A bullhorn, orange |
| `panel--icon-feed` | An RSS feed, yellow |
| `panel--icon-line-chart` | A line chart, teal |
| `panel--icon-bulb` | A light bulb, yellow |
| `panel--icon-alerts` | A warning triangle, red |
| `panel--icon-twitter` | The Twitter bird, in Twitter's blue |
| `panel--icon-instagram` | The Instagram logo, purple |

To change the icon's color, add `panel--icon-<brand>` with a [category brand color](../utilities/category-brand.md)'s name, e.g. `panel--icon-quad`:

```html preview
<div class="panel panel--icon panel--icon-alerts panel--icon-strawberry">
  <h2 class="panel__title">Closures</h2>
  <section>
    <p>The Blandings Room is closed for cleaning on Monday.</p>
  </section>
</div>
```

### Custom icon

For any other icon, add `panel--icon-custom`, which removes the built-in icon, and put the icon in the title, with the `panel__custom-icon` class for its spacing and color. Campus's markup uses a Font Awesome class:

```html
<div class="panel panel--icon panel--icon-custom">
  <h2 class="panel__title"><span class="panel__custom-icon fab fa-accessible-icon"></span>Accessibility Services</h2>
  <section>
    <p>Equipment and help for anyone who needs it.</p>
  </section>
</div>
```

That needs Font Awesome on the page; without it, the title shows with no icon. Or use a [`<cork-icon>`](../../getting-started/icons.md) with the same class, which loads just that icon:

```html
<h2 class="panel__title"><cork-icon class="panel__custom-icon" icon="fab.accessible-icon"></cork-icon>Accessibility Services</h2>
```

## Collapsing on small screens

Use [`cork-panel-mobile-collapse`](../../reference/elements/cork-panel-mobile-collapse.md) rather than campus's `panel--mobile-collapse`: a panel whose content collapses behind its title, as a button, on screens narrower than 992px. On wider screens it's an ordinary panel. It has no shadow DOM, so the panel modifiers above still work on it.

```html preview
<cork-panel-mobile-collapse class="panel--intro">
  <h2 class="panel__title">Library Hours</h2>
  <section class="panel__content">
    <p>Shields Library is open from 7:30am until midnight on weekdays.</p>
  </section>
</cork-panel-mobile-collapse>
```

## Collapse

Use [`cork-collapse`](../../reference/elements/cork-collapse.md) rather than campus's `collapse` markup: a box with a title bar that shows and hides its content. Its first heading is the title; everything else is the content. Add a [category brand class](../utilities/category-brand.md) to change the title bar's color.

```html preview
<cork-collapse>
  <h3>How do I renew a book?</h3>
  <p>Sign in to your <a href="#">library account</a> and choose Renew.</p>
</cork-collapse>
```

## In a brand-colored box

Campus also shows a panel inside a `brand-textbox`, a box in a brand color. For that box, use [`cork-brand-textbox`](../../reference/elements/cork-brand-textbox.md): see [Stats and Highlights](stats-and-highlights.md).

## Feed list

`rss-feed` is a list of items from a feed, e.g. news: each item's linked title and summary, with an optional square thumbnail, in a [bordered list](lists.md#bordered), and a button to load more. Campus fills it from an RSS feed on the server; you supply the items.

```html preview
<div class="rss-feed">
  <ul class="rss-feed__list">
    <li class="rss-feed__item">
      <div>
        <h3 class="rss-feed__title">
          <a href="#">Wodehouse letters added to Special Collections</a>
        </h3>
        <div class="rss-feed__body">
          <p>Forty letters to his publisher, from 1915 to 1940.</p>
        </div>
      </div>
    </li>
    <li class="rss-feed__item">
      <div class="rss-feed__figure">
        <a href="#"><img src="https://library.ucdavis.edu/wp-content/uploads/2025/08/20250304-weathering-books-square-135x135.jpg" alt="" width="135" height="135" loading="lazy"></a>
      </div>
      <div>
        <h3 class="rss-feed__title">
          <a href="#">Right Ho, Jeeves returns to the reading room</a>
        </h3>
        <div class="rss-feed__body">
          <p>The 1934 first edition is back on display, after repairs to its binding.</p>
        </div>
      </div>
    </li>
  </ul>
  <button class="btn btn--primary">load more</button>
</div>
```

An item with an `rss-feed__figure` puts the thumbnail beside its text; one without has just the text. Thumbnails are cropped square.

## Other modifiers

- `panel--flush`: no bottom margin.
- `panel--transparent`: no white background, e.g. on a colored section.
- `panel--center`: centers the panel's text.
- `panel--nested`, on an element around several panels: removes their bottom margins and spaces them with top margins instead. Campus puts it on `<main>`.
- The panel's background is `--panel-bg`, white by default. Set it to change the background.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `panel` | `<div>` | A panel |
| `panel__title` | the heading | The panel's title |
| `panel__content` | the content `<section>` | The content, in a [mobile-collapsing panel](#collapsing-on-small-screens) |
| `panel--intro`, `panel--weighted-underline`, `panel--center-underline`, `panel--auxiliary` | with `panel` | The title's style |
| `panel--icon` | with `panel` | An icon before the title |
| `panel--icon-<name>` | with `panel--icon` | Which icon (see [Title icons](#title-icons)) |
| `panel--icon-<brand>` | with `panel--icon` | The icon's color, from a category brand |
| `panel--icon-custom` | with `panel--icon` | No built-in icon: put your own in the title |
| `panel__custom-icon` | an icon in the title | Spaces and colors it |
| `panel--flush` | with `panel` | No bottom margin |
| `panel--transparent` | with `panel` | No background |
| `panel--center` | with `panel` | Centered text |
| `panel--nested` | around panels | Spaces the panels between, not after |
| `rss-feed`, with `__list`, `__item`, `__figure`, `__title`, `__body` | `<div>` | A feed list |

## Accessibility

- **Headings:** campus uses `<h2>` for panel titles and `<h3>` for feed items. Use the level that fits your page's outline, keeping the classes.
- **Icons:** the title icons are drawn by CSS and aren't announced. A custom icon is decorative too: Font Awesome marks its icons hidden from screen readers, and a `<cork-icon>` without a `label` is hidden.
- **Feed thumbnails:** a thumbnail next to a linked title says nothing the title doesn't, so give it an empty `alt=""`.
- **Load more:** after loading more items, move focus to the first new one, or announce how many were added, so keyboard and screen reader users know something happened.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/blocks/00-panel.hbs`, `01-rss-feed.hbs`, `01-molecules/components/16-collapse.hbs`
- Sass: `services/package/styles/sass/4_component/_panel.scss`, `_rss-feed.scss`, `_collapse.scss`
