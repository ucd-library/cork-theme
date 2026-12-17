# Elements

The `ucd-theme-*` elements from `@ucd-lib/theme-elements` are replaced by `cork-*` elements in `@ucd-lib/cork-theme`. This section is in progress and grows as more elements move over.

Import an element by its folder to register it:

```js
import '@ucd-lib/cork-theme/elements/cork-quick-links';
```

The import also returns the element's class. To get the class without registering the element (e.g. to subclass it under your own tag name), import its class file instead, and register it with its static `define()`:

```js
import CorkQuickLinks from '@ucd-lib/cork-theme/elements/cork-quick-links/cork-quick-links.js';

class MyQuickLinks extends CorkQuickLinks {}
MyQuickLinks.define('my-quick-links');
```

`define()` does nothing if the tag name is already registered. A class can only be registered under one tag name, so subclass it to use another.

Menu elements read their links with a new markup format: see [Nav Markup](nav-markup.md).

## Moved so far

| Old | New |
| --- | --- |
| `ucd-theme-header` | `cork-header`. See [Header](header.md#cork-header). |
| `ucd-theme-primary-nav` | `cork-primary-nav`. See [Header](header.md#primary-nav). |
| (new) | `cork-nav-lite`. See [Header](header.md#nav-lite). |
| `ucd-theme-search-popup`, `ucd-theme-search-form` | `cork-search-form`, and the new `cork-search-tray` and `cork-search-common`. See [Header](header.md#search). |
| `ucd-theme-quick-links` | `cork-quick-links`. See [Header](header.md#quick-links). |
| `ucdlib-branding-bar` | `cork-branding-bar`. See [Header](header.md#branding-bar). |
| `ucd-theme-subnav` | `cork-nav-sub`. See [cork-nav-sub](#cork-nav-sub). |
| (new) | `cork-nav-tabs`. See [cork-nav-tabs](#cork-nav-tabs). |
| (new) | `cork-nav-footer`. See [cork-nav-footer](#cork-nav-footer). |
| (new) | `cork-footer-collapse`. See [cork-footer-collapse](#cork-footer-collapse). |
| `ucd-theme-pagination` | `cork-pager`. See [cork-pager](#cork-pager). |
| `ucd-theme-list-accordion` | `cork-accordion`. See [cork-accordion](#cork-accordion). |
| `ucd-theme-brand-textbox` | `cork-brand-textbox`. See [cork-brand-textbox](#cork-brand-textbox). |
| `ucd-theme-collapse` | `cork-collapse`. See [cork-collapse](#cork-collapse). |
| `ucdlib-author-profile` | `cork-employee-teaser`. See [cork-employee-teaser](#cork-employee-teaser). |
| `ucd-theme-image-gallery` | `cork-image-gallery`. See [cork-image-gallery](#cork-image-gallery). |
| `ucd-theme-slim-select` | `cork-select`. See [cork-select](#cork-select). |
| `ucdlib-range-slider` | `cork-range-slider`. See [cork-range-slider](#cork-range-slider). |
| (new element; replaces the `.slideshow` class with hand-rolled JS) | `cork-slideshow`. See [cork-slideshow](#cork-slideshow). |
| (new) | `cork-flip-fact`. See [cork-flip-fact](#cork-flip-fact). |
| `ucdlib-pages` | `cork-pages`. See [cork-pages](#cork-pages). |
| (new) | `cork-panel-mobile-collapse`. See [cork-panel-mobile-collapse](#cork-panel-mobile-collapse). |
| `ucdlib-md`, `ucdlib-md-content` | `cork-markdown`. See [cork-markdown](#cork-markdown). |
| (new) | `cork-percentage-counter`. See [cork-percentage-counter](#cork-percentage-counter). |
| `ucdlib-icon`, `ucdlib-iconset`, `ucdlib-icons` | The same, kept for now. See [ucdlib-icon](#ucdlib-icon). |

## Not moving

- `ucdlib-sils-permalink` and `ucdlib-sils-search-redirect`: they're specific to the library's Primo (SILS) catalog, not the theme, so they're moving to their own repo, with the `SilsPrimoController` they use.

  **Action needed** if your app uses either: don't keep `@ucd-lib/theme-elements` installed just for them. Move them, and `SilsPrimoController`, out of it: use them from their new repo, or copy them into your app until that's available. Then remove `@ucd-lib/theme-elements`.

## cork-nav-sub

`ucd-theme-subnav` is replaced by `cork-nav-sub`. The old element was an accordion: each item with children had a toggle that expanded them in place. The new one is campus's drill-down menu, the same one `cork-primary-nav` uses, with an optional title above it. The title moves from attributes into the light DOM.

### Steps

1. Find the old element:

   ```
   grep -rn "ucd-theme-subnav" src
   ```

2. Change the import:

   ```js
   // Before
   import '@ucd-lib/theme-elements/brand/ucd-theme-subnav/ucd-theme-subnav.js';

   // After
   import '@ucd-lib/cork-theme/elements/cork-nav-sub';
   ```

3. Rename the tag, move the title into a heading as the first child, and rewrite the menu as nested `li` items. Old-style `<ul link-text="…">` lists still parse, but are deprecated. See [Nav Markup](nav-markup.md).

   ```html
   <!-- Before -->
   <ucd-theme-subnav nav-title="Services" title-href="/services">
     <li><a href="/services/borrow">Borrowing</a></li>
     <ul link-text="Digital Services" href="/services/digital">
       <li><a href="/services/digital/gis">GIS and Mapping</a></li>
     </ul>
   </ucd-theme-subnav>

   <!-- After -->
   <cork-nav-sub>
     <h2><a href="/services">Services</a></h2>
     <ul>
       <li><a href="/services/borrow">Borrowing</a></li>
       <li>
         <a href="/services/digital">Digital Services</a>
         <ul>
           <li><a href="/services/digital/gis">GIS and Mapping</a></li>
         </ul>
       </li>
     </ul>
   </cork-nav-sub>
   ```

4. Change the remaining attributes, properties and events, as in the table below.
5. If you query the element in code or style it in CSS, change the tag name there too.

### Title

The title is the element's first direct child that is an `h1`-`h6`, or that has the `data-heading` attribute. It's rendered with the same tag, so the heading level is up to you. It's parsed by `HeadingController` (see [Controllers](controllers.md#headingcontroller)).

| Title | Markup |
| --- | --- |
| Plain (was `nav-title`) | `<h2>Services</h2>` |
| Linked (was `nav-title` with `title-href`) | `<h2><a href="/services">Services</a></h2>` |
| Clickable, no link (was `nav-title` with `title-click-event`) | `<h2><button>Services</button></h2>`. Listen for clicks on the button itself, or for `cork-heading-click` on the element. |
| Not a heading | `<div data-heading>Services</div>`, or `<div data-heading="h2">Services</div>` to look like an `h2`. |

### Attributes, properties and events

| Old | New |
| --- | --- |
| `nav-title`, `title-href`, `title-click-event` | A heading child. See [Title](#title). |
| `title-click` event | `cork-heading-click`, with `detail.heading` and `detail.originalEvent`. Fired for linked and button titles. Click listeners on a title `<button>` also run. |
| `item-click` event (items without an `href`), with `detail.linkText` and `detail.location` | `cork-nav-item-click`, fired for every item link and button, with `detail.navItem` and `detail.originalEvent`. For an item without a link, use a `<button>`; its click listeners run. See [Controllers](controllers.md#navcontroller). |
| `nav-aria-label` | Unchanged. Its default is now the title's text, or `Submenu` if there's no title. It was `Sub navigation`. |
| `openNavItem()`, `closeNavItem()` | `focused-nav-item` (`focusedNavItem`): the `navPosition` of the open submenu, e.g. `[1, 0]`, or `"1,0"` as an attribute. Its ancestors open with it. `[]` closes them all. |
| `animation-duration` | Removed. Transitions come from campus's styles, and are off with `prefers-reduced-motion`. |
| `navItems` | On the controller: `this.ctl.nav.navItems`. |
| (new) `auto-height` (`autoHeight`) | On wide screens, the menu is as tall as its first level, and follows that level's size. On narrow screens its height is `auto`. Without it, the menu is as tall as its container, and at least 18rem. |

### Keyboard

- Opening a submenu moves focus into it: to the parent's own link, or its first item. Closing it returns focus to its toggle.
- Escape closes the submenu that has focus (moving up a level), or all submenus if focus isn't in one.

See the [reference](../../reference/elements/cork-nav-sub.md) for every property.

### cork-nav-sub-popover

New, with no old equivalent. It's `cork-nav-sub` in campus's popover: a full-width button that opens a tray with the title and menu. It takes the same light DOM as `cork-nav-sub`, and its menu always uses auto height.

```html
<cork-nav-sub-popover button-label="In this section">
  <h2><a href="/services">Services</a></h2>
  <ul>…</ul>
</cork-nav-sub-popover>
```

- The button says "Submenu", or `button-label`. With `heading-label`, it uses the title's text instead.
- `hide-heading` leaves the title out of the tray.
- The tray closes when the user clicks outside it or presses Escape, and, in apps using cork-app-state, when the location changes (`no-app-state-close` turns that off). Other SPAs can call `hide()` from their router.

See the [reference](../../reference/elements/cork-nav-sub-popover.md) for every property.

## cork-nav-tabs

New, with no old equivalent. It renders campus's navigation tabs (the `tabs` component): the tab bar only, not `tabs__content`. It takes the same light DOM as the other menu elements (see [Nav Markup](nav-markup.md)), shows top-level items only, and highlights the item marked with `data-active`.

```html
<cork-nav-tabs>
  <ul>
    <li data-active><a href="/record/1">Overview</a></li>
    <li><a href="/record/1/holdings">Holdings</a></li>
  </ul>
</cork-nav-tabs>
```

- `secondary` switches to campus's `tabs--secondary` style.
- The tabs are a `<nav>` of links or buttons, not an ARIA tablist, since they don't switch panels on the page. The active one gets `aria-current`. Label the nav with `nav-aria-label` (default 'Tabs').

See the [reference](../../reference/elements/cork-nav-tabs.md) for every property.

## cork-nav-footer

New, with no old equivalent. It renders campus's footer navigation (the `nav-footer` component): an optional title and a flat list of links, for the footer's blue background. It takes the same light DOM as the other menu elements (see [Nav Markup](nav-markup.md)), with the title as an `h1`–`h6` or `[data-heading]`, as in `cork-nav-sub`. Only top-level items are shown.

```html
<cork-nav-footer>
  <h2>Using the Library</h2>
  <ul>
    <li><a href="/hours">Hours</a></li>
    <li><a href="/borrow">Borrowing</a></li>
  </ul>
</cork-nav-footer>
```

- Below 768px wide (the window's width, as campus does), a footer nav with a title collapses: the title becomes a button with `aria-expanded` that slides the links open and closed, and Escape closes it. `open` (reflected) is whether it's open, and `cork-nav-footer-toggle` fires when the user opens or closes it.
- It doesn't collapse without a title, with a title that has campus's `u-hidden--visually` class (or `visually-hidden`), or with `no-collapse`.
- The nav is labelled with `nav-aria-label`, or the title's text, or 'Footer'.
- The collapse is shared with `cork-footer-collapse`, which `cork-nav-footer` extends.

See the [reference](../../reference/elements/cork-nav-footer.md) for every property.

## cork-footer-collapse

New, with no old equivalent. A cross between `cork-nav-footer` and `cork-collapse`: footer content that isn't a menu of links, such as contact details, with an optional title, that collapses on narrow screens exactly like `cork-nav-footer`. Its content is slotted, so anything goes.

```html
<footer class="footer">
  <cork-footer-collapse>
    <h2>Contact Us</h2>
    <p>Shields Library<br>100 NW Quad<br>Davis, CA 95616</p>
    <p><a href="/ask">Ask a Librarian</a></p>
  </cork-footer-collapse>
</footer>
```

- The title is an `h1`–`h6` or `[data-heading]`, as in `cork-collapse`. The rest is the content.
- Below 768px, with a title, it collapses: the title becomes a button with `aria-expanded`, the content slides, and Escape closes it. It doesn't collapse without a title, with a visually hidden title, or with `no-collapse`. `open` (reflected) is whether it's open, and `cork-footer-collapse-toggle` fires when the user opens or closes it.
- The content's text, link and heading colors come from campus's `.footer` wrapper, as for any footer content. For a collapse outside the footer, use `cork-collapse`.

See the [reference](../../reference/elements/cork-footer-collapse.md) for every property.

## cork-pager

`ucd-theme-pagination` is replaced by `cork-pager`. It still builds its links from a base path, or leaves them to the app, but it can also take a page query parameter or a link function, shows ellipses by default, and switches to a mini view on its own when it's narrow.

### Steps

1. Find the old element:

   ```
   grep -rn "ucd-theme-pagination" src
   ```

2. Change the import:

   ```js
   // Before
   import '@ucd-lib/theme-elements/brand/ucd-theme-pagination/ucd-theme-pagination.js';

   // After
   import '@ucd-lib/cork-theme/elements/cork-pager';
   ```

3. Rename the tag, and change `max-pages` to `max-page`:

   ```html
   <!-- Before -->
   <ucd-theme-pagination current-page="2" max-pages="33" base-path="/foo/bar/"></ucd-theme-pagination>

   <!-- After -->
   <cork-pager current-page="2" max-page="33" base-path="/foo/bar/"></cork-pager>
   ```

4. Change the remaining attributes and events, as in the table below. Remove `darkmode`, `size` and `disable-label`.
5. If you listen for `page-change`, listen for `cork-pager-item-click` instead.
6. If you query the element in code or style it in CSS, change the tag name there too.

### Attributes, properties and events

| Old | New |
| --- | --- |
| `current-page` | Unchanged, but no longer reflected back to the attribute. |
| `max-pages` | `max-page` (`maxPage`). |
| `base-path`, `query-params`, `use-hash` | Unchanged. A `base-path` without a trailing slash now gets one (`/search` makes `/search/2`, not `/search2`), and a leading `?` on `query-params` is dropped. The `queryParams` property is now a plain object or a `URLSearchParams` instance, rather than a string, e.g. `.queryParams=${{ q: 'cats' }}`. |
| (new) `page-param` | Puts the page in a query parameter instead of the path: `base-path="/search" page-param="page"` makes `/search?page=2`. |
| (new) `linkFunction`, or a `<script type="text/link-function">` child | Makes each page's link yourself, e.g. `` pager.linkFunction = page => `/search?page=${page}` ``. The script tag needs a CSP that allows `unsafe-eval`. |
| `visible-link-count` | Unchanged, default 7. It now sets the number of page numbers in the ellipses layout too, counting the first and last pages. |
| `ellipses` | Ellipses are now on by default, at any page count. `no-ellipses` turns them off. Ellipses still link to the next hidden page; `static-ellipses` makes them plain text. A gap of one page shows that page instead. |
| `xs-screen` | The mini view ("Page X of Y") now turns on by itself when the pager is under 768px wide (its own width, not the window's). `no-mini` turns that off, `only-mini` always shows it, and `no-max-on-mini` leaves out "of Y". |
| `darkmode` | Removed. The pager's colors use campus's `--forced-contrast` custom property, which campus styles set on dark backgrounds, such as sections with `layout-section--force-contrast`. Put the pager inside one instead. |
| `size`, `disable-label` | Removed. Neither had an effect. |
| `page-change` event, with `detail.page`. Fired only when the pager had no links. | `cork-pager-item-click`, fired for every link and button click, with `detail.page`, `detail.item` and `detail.originalEvent`. It bubbles and is composed. Link clicks with a modifier key (e.g. cmd-click for a new tab) don't fire it. The pager still doesn't change `current-page` itself: set it in response. |
| (new) `nav-aria-label` | Label for the pager's `nav`. Default: `Pagination`. |

### Without links

With no link options set, page items were `<a>` elements with no `href`. They're now `<button>` elements, styled like the links, so they're reachable by keyboard without a `tabindex`. The button styles are in `@ucd-lib/cork-theme/styles/js/ucdlib-sass/_pager-buttons.css.js` and `style-ucdlib.css`, for use outside the element.

See the [reference](../../reference/elements/cork-pager.md) for every property.

## cork-accordion

`ucd-theme-list-accordion` is replaced by `cork-accordion`. Its children still alternate title and content, but it now renders campus's new accordion: a native `<details>`/`<summary>` per item, rather than the legacy `list--accordion` and `list--faq` lists. It also adds campus's new Expand All / Collapse All buttons.

### Steps

1. Find the old element:

   ```
   grep -rn "ucd-theme-list-accordion" src
   ```

2. Change the import:

   ```js
   // Before
   import '@ucd-lib/theme-elements/brand/ucd-theme-list-accordion/ucd-theme-list-accordion.js';

   // After
   import '@ucd-lib/cork-theme/elements/cork-accordion';
   ```

3. Rename the tag, and change `list-style="faq"` to `faq` (drop `list-style="accordion"`: it's the default). The children must be an even number of alternating title and content elements. Use `div`s rather than the old examples' `li`s, which aren't valid outside a list:

   ```html
   <!-- Before -->
   <ucd-theme-list-accordion list-style="faq">
     <li>How far away is the Sun?</li>
     <li>Really far.</li>
   </ucd-theme-list-accordion>

   <!-- After -->
   <cork-accordion faq>
     <div>How far away is the Sun?</div>
     <div>Really far.</div>
   </cork-accordion>
   ```

4. If the accordion shouldn't show Expand All / Collapse All, add `hide-expand-all`. They're new, and show by default when there are two or more items.

5. Replace calls to `toggleItemVisiblity()` and `itemIsExpanded()`, and listen for `cork-accordion-toggle` instead of `item-toggle` (see the changes below).

6. Make sure the app loads `style-ucdlib.css` (see [Stylesheets](stylesheets.md)). The element needs it for link colors in its content inside force-contrast layout sections, and to hide closed content before the element is registered.

### Changes

| Old | New |
| --- | --- |
| `list-style="faq"` | `faq`. `list-style="accordion"` is dropped: it's the default. Other values used to fall back to the accordion style. |
| (new) Expand All / Collapse All | Shown above the items when there are two or more. `hide-expand-all` hides them. Clicks fire `cork-accordion-toggle-all`, with `detail.open`. |
| Children | Still alternate title and content, and must be an even number: an unpaired last title is no longer shown. |
| Rendered markup | Campus's new `.accordion` (`accordion--faq` for the FAQ style), with a native `<details>`/`<summary>` per item, instead of `list--accordion` and `list--faq`. Titles are summaries: focusable, toggled with Enter or Space, and announced with their expanded state. Before, they were `li`s with `tabindex`, and only Enter worked. Don't put links in titles. |
| (new) `data-open` | On a title, opens its item: at first without animating, and later by adding or removing it. Before, items always started closed. |
| `toggleItemVisiblity(index, isPairIndex, dispatchEvent)` | `toggleItem(index, open)`. `index` is always the pair index (the item's number, from 0). `open` forces a state; leave it out to toggle. It never fires events. |
| `itemIsExpanded(index, isPairIndex)` | Removed. |
| (new) `expandAll()`, `collapseAll()` | Open or close every item from code. |
| `item-toggle` | `cork-accordion-toggle`, fired on title clicks only. `detail.isExpanded` is now `detail.open`, and `detail.listItemPairIndex` is now `detail.index`. `detail.title` and `detail.content` are the light DOM elements. `listItemIndex` and `message` are removed. |
| `role` property | Removed. |
| Content in force-contrast layout sections | Links and headings in the content keep their normal colors. Campus's own accordion turns them white on its light box in dark sections; `style-ucdlib.css` now fixes that for campus's markup and `cork-accordion` alike. The FAQ style still takes the section's colors, as campus's does. |
| Animation | Campus's CSS-only animation, in browsers that support `::details-content` and `interpolate-size`; others open and close instantly. It's turned off with `prefers-reduced-motion`. |

See the [reference](../../reference/elements/cork-accordion.md) for every property.

## cork-brand-textbox

`ucd-theme-brand-textbox` is replaced by `cork-brand-textbox`. It's still campus's brand textbox: a box in a brand color, which can optionally collapse to a slim bar.

### Steps

1. Find the old element:

   ```
   grep -rn "ucd-theme-brand-textbox" src
   ```

2. Change the import:

   ```js
   // Before
   import '@ucd-lib/theme-elements/brand/ucd-theme-brand-textbox/ucd-theme-brand-textbox.js';

   // After
   import '@ucd-lib/cork-theme/elements/cork-brand-textbox';
   ```

3. Change the tag name, and move `brand-color` to a brand class on the element. If the box is collapsible, consider a `button-label` that describes it:

   ```html
   <!-- Before -->
   <ucd-theme-brand-textbox brand-color="rec-pool" collapsible>
     <p>Shields Library is closed on Monday.</p>
   </ucd-theme-brand-textbox>

   <!-- After -->
   <cork-brand-textbox class="category-brand--rec-pool" collapsible button-label="Closure notice">
     <p>Shields Library is closed on Monday.</p>
   </cork-brand-textbox>
   ```

4. Make sure the app loads `style-ucdlib.css` (see [Stylesheets](stylesheets.md)). The element needs it for brand classes and its content's colors, for the spacing after the content's last element, and to style the box before the element is registered.

### Changes

| Old | New |
| --- | --- |
| `brand-color` | Removed. Put the brand class on the element itself, e.g. `class="category-brand--rec-pool"`. |
| `collapsible`, `collapsed` | Unchanged. `collapsed` is still reflected, and still only has an effect with `collapsible`. |
| `category-brand__background` on each child | The element adds the class to itself instead, and puts it back if the `class` attribute is overwritten. Campus's brand colors now reach every element in the content, including direct children like a heading or blockquote, which the old element missed. |
| Blockquote color | No longer hard-coded white. It follows the brand's contrast color, and is white in the default blue box. |
| Collapse button | Comes before the content, so screen readers reach it first. It has `aria-expanded` and `aria-controls`, and a short name from the new `button-label` attribute (default "Message") in place of "Toggle this message area open and closed." It has no `title` tooltip, and has a focus outline. |
| (new) | `cork-brand-textbox-toggle` event (`detail.collapsed`), fired on button clicks only. |

See the [reference](../../reference/elements/cork-brand-textbox.md) for every property.

## cork-collapse

`ucd-theme-collapse` is replaced by `cork-collapse`. It's still campus's collapse: a title bar that slides its content open and closed. The title moves from an attribute into the light DOM, as a heading with a real button in it.

### Steps

1. Find the old element:

   ```
   grep -rn "ucd-theme-collapse" src
   ```

2. Change the import:

   ```js
   // Before
   import '@ucd-lib/theme-elements/brand/ucd-theme-collapse/ucd-theme-collapse.js';

   // After
   import '@ucd-lib/cork-theme/elements/cork-collapse';
   ```

3. Move the title into a heading. The old element always rendered `title` as an `h2`, so write `<h2>` to keep the same heading level, or pick the level that suits the page. Every level looks the same. For a title that shouldn't be a heading, use `<div data-heading>`. Move `brand-class` to the element's `class`, and rename `opened` to `open`:

   ```html
   <!-- Before -->
   <ucd-theme-collapse title="How do I renew a book?" brand-class="category-brand--rec-pool" opened>
     <p>Sign in to your library account.</p>
   </ucd-theme-collapse>

   <!-- After -->
   <cork-collapse class="category-brand--rec-pool" open>
     <h2>How do I renew a book?</h2>
     <p>Sign in to your library account.</p>
   </cork-collapse>
   ```

4. Replace calls to `open()`, `close()` and `toggle()` by setting `open`, and listen for `cork-collapse-toggle` instead of `accordion-toggle`.

5. Make sure the app loads `style-ucdlib.css` (see [Stylesheets](stylesheets.md)). The element needs it for brand classes, for link colors in its content inside force-contrast layout sections, and to hide closed content before the element is registered.

### Changes

| Old | New |
| --- | --- |
| `title` | Removed. The title is the first `h1`-`h6` child, or a child with `data-heading`. It's rendered with the same tag, with a `<button>` in it that has `aria-expanded` and `aria-controls`. Before, it was always an `h2` with `tabindex="0"`. |
| `opened` | `open`. Still reflected. Starting open no longer animates. |
| `brand-class` | Removed. Put the brand class on the element itself. |
| `open()`, `close()`, `toggle()` | Removed. Set `open`. Changes from code animate too. |
| `accordion-toggle` (`detail.isOpen`) | `cork-collapse-toggle` (`detail.open`). Fired on title clicks only, as before. |
| Content in force-contrast layout sections | Links and headings in the content keep their normal colors. Campus's own collapse turns them white on its white box in dark sections; `style-ucdlib.css` now fixes that for campus's markup and `cork-collapse` alike. |
| Animation | Uses campus's `slide-element` library, which respects `prefers-reduced-motion`. |

See the [reference](../../reference/elements/cork-collapse.md) for every property.

## cork-flip-fact

New, with no old equivalent. It renders campus's flip fact (the `flip-fact` component): a square card with a stat and icon on the front, that flips to show a heading and content on the back.

```html
<cork-flip-fact class="category-brand--rec-pool" stat="5 million" label="Books and Journals" back-label="Our Collections">
  <cork-icon icon="fas.book"></cork-icon>
  <p>Find print and online titles in <a href="/search">the library catalog</a>.</p>
</cork-flip-fact>
```

- The icon can be a `cork-icon`, a `ucdlib-icon` or a Font Awesome icon (e.g. `<i class="fa-solid fa-book"></i>`), as a direct child. The element puts it in the `icon` slot, and a copy of it on the back. To show a different icon on the back, give it `slot="back-icon"`. `plain-icon` drops the gold (or category brand) icon color.
- The text can be set with the `stat`, `label` and `back-label` attributes, or with slots of the same names (e.g. `<span slot="stat">5 million</span>`). A slot's text, without its markup, sets the property and wins over the attribute.
- Campus's markup makes the whole card a button. Here, the control is a real button in the corner, with `aria-expanded` and a name made from the back label (e.g. "More about Our Collections", or set `button-label`). A click anywhere else on the card still flips it, except on a link or when selecting text. The face that's turned away is `inert`, so the back's content can hold links.
- `flipped` (reflected) is whether the back is showing. `cork-flip-fact-toggle` fires when the user flips it.
- With a category brand class, campus gives both faces the same colors: the brand color's contrast as the background, and the brand color as the text.

See the [reference](../../reference/elements/cork-flip-fact.md) for every property, slot and CSS part.

## cork-pages

`ucdlib-pages` is now `cork-pages`. It works the same way: it shows the child that `selected` matches, by index or by attribute, and hides the rest.

### Steps

1. Find the old element:

   ```
   grep -rn "ucdlib-pages" src
   ```

2. Change the import:

   ```js
   // Before
   import '@ucd-lib/theme-elements/ucdlib/ucdlib-pages/ucdlib-pages.js';

   // After
   import '@ucd-lib/cork-theme/elements/cork-pages';
   ```

3. Rename the tag. The attributes are unchanged:

   ```html
   <!-- Before -->
   <ucdlib-pages selected=${this.page} attr-for-selected="page-id">
     <app-home page-id="home"></app-home>
     <app-search page-id="search"></app-search>
   </ucdlib-pages>

   <!-- After -->
   <cork-pages selected=${this.page} attr-for-selected="page-id">
     <app-home page-id="home"></app-home>
     <app-search page-id="search"></app-search>
   </cork-pages>
   ```

4. If you query the element in code (e.g. `querySelector('ucdlib-pages')`) or style it in CSS, change the tag name there too.

### Changes

| Old | New |
| --- | --- |
| `fallbackSelection` | Now an attribute too, `fallback-selection`. Before, it could only be set as a property. |
| `fallbackSelection` matching | Now matched like `selected`: a whole number is a child index, anything else an attribute value. Before, it was treated as an index whenever `selected` contained a digit, whatever the fallback's own value. |
| `attrForSelected` | Unchanged, but it now reads `'id'` when left unset, rather than `undefined`. |
| (new) `prop-for-selected` | Match `selected` against a property of each child instead of an attribute, e.g. `pageId`. Takes precedence over `attr-for-selected` when set. |
| (new) `inline-display-value` | The selected child's inline `display`, e.g. `flex`. Default: `block`, as before. |
| `console.warn` when nothing matches | Removed. Every child is hidden, as before. |

See the [reference](../../reference/elements/cork-pages.md) for every attribute.

## cork-panel-mobile-collapse

New, with no old equivalent. It replaces campus's `panel--mobile-collapse` script: a panel whose content collapses behind its title on screens narrower than 992px. On wider screens it's an ordinary panel.

To move from campus's markup, rename the `div`. Campus's classes can stay, or be left out, since the element adds them:

```html
<cork-panel-mobile-collapse class="o-box">
  <h2>Library Hours</h2>
  <section>
    <p>Shields Library is open 7:30am to midnight on weekdays.</p>
  </section>
</cork-panel-mobile-collapse>
```

- It has no shadow DOM, so every campus panel class works on it, such as `o-box` (on the element or an ancestor), `panel--flush`, or `panel--intro`. It adds `panel` and `panel--mobile-collapse` to itself, and `panel__title` and `panel__content` to its title and content.
- The title is the first child with `panel__title` (e.g. a `div` that shouldn't be a heading), or else the first `h1`–`h6`. The content is the element right after it.
- When collapsed, the title's contents move into a `<button>` with `aria-expanded`, rather than campus's `role="button"` on the title, so the title stays a heading. They move back on wide screens. The nodes themselves are moved, so a title rendered by a Lit template keeps updating.
- `open` (reflected) is whether the content is showing, and `cork-panel-mobile-collapse-toggle` fires when the user opens or closes it.

See the [reference](../../reference/elements/cork-panel-mobile-collapse.md) for every property.

## cork-markdown

`ucdlib-md` is now `cork-markdown`. It still renders markdown as sanitized HTML in the light DOM, with marked and DOMPurify. `ucdlib-md-content` is replaced by a script tag.

### Steps

1. Find the old elements:

   ```
   grep -rn "ucdlib-md" src
   ```

2. Change the import:

   ```js
   // Before
   import '@ucd-lib/theme-elements/ucdlib/ucdlib-md/ucdlib-md.js';

   // After
   import '@ucd-lib/cork-theme/elements/cork-markdown';
   ```

3. Rename the tag, and replace `ucdlib-md-content` with a `<script type="text/markdown">`:

   ```html
   <!-- Before -->
   <ucdlib-md>
     <ucdlib-md-content>
       ## A heading
       Some **bold** text
     </ucdlib-md-content>
   </ucdlib-md>

   <!-- After -->
   <cork-markdown>
     <script type="text/markdown">
       ## A heading
       Some **bold** text
     </script>
   </cork-markdown>
   ```

4. Rename the `data` property to `markdown`:

   ```html
   <!-- Before -->
   <ucdlib-md .data=${this.doc}></ucdlib-md>

   <!-- After -->
   <cork-markdown .markdown=${this.doc}></cork-markdown>
   ```

5. Move `renderer`, `use` and `options` into a single `markedOptions` object, which takes the same object as `marked.use()`:

   ```js
   // Before
   ele.renderer = { heading(token) { … } };
   ele.options = { breaks: false };

   // After
   ele.markedOptions = {
     breaks: false,
     renderer: { heading(token) { … } }
   };
   ```

6. If you query the element in code or style it in CSS, change the tag name there too.

### Changes

| Old | New |
| --- | --- |
| `ucdlib-md-content` | A `<script type="text/markdown">` child. Its text isn't parsed as HTML, so `<`, `&` and autolinks like `<https://…>` reach marked as written. |
| Inline indentation | Only the indentation shared by all lines is removed. Before, every line was trimmed, which broke nested lists and indented code. |
| `data` | Renamed `markdown`. |
| `renderer`, `use`, `options` | One `markedOptions` property, merged over the defaults rather than replacing them. A renderer method can return `false` to fall back to the default. |
| marked settings | Each element has its own marked instance. Before, options were set on the shared `marked` object, so one element's options affected every other, and extensions piled up on each update. |
| Ordered lists | Now `<ol class="list--multilevel">`, so they're numbered, with letters for nested lists. Before, they were rendered as `<ul>`. |
| (new) Heading ids | Headings get GitHub-style ids with an `md-` prefix, e.g. `## Slots` gets `id="md-slots"`, and the `#hash` of relative links gets the same prefix, so `[Slots](#slots)` still works. The prefix stops DOMPurify from removing ids such as `children` or `title`. Change it with `heading-id-prefix`. |
| Rendered wrapper | The HTML is rendered directly in the element, not in a `<div rendered>`. |
| marked, DOMPurify | marked 18 (was 16) and DOMPurify 3 (was 2), plus marked-gfm-heading-id. |

See the [reference](../../reference/elements/cork-markdown.md) for every property.

## cork-percentage-counter

New, with no old equivalent. It renders campus's percentage counter (the `percentage-counter` component): a ring that fills to a percentage, with a title below.

```html
<cork-percentage-counter percent="87">Of undergraduates use the library each quarter</cork-percentage-counter>
```

- The ring and number count up from 0 when the ring is 75% in view, and from the old value to the new one when `percent` changes. Campus's arc and number took different times; here they finish together.
- Users who prefer reduced motion, and `no-animation`, get the final value straight away.
- `reset()` sets it back to 0 and counts up again, when it's in view. `reset({ animate: false })` keeps it at 0. With `reset-on-app-state-update`, in an SPA using cork-app-state, it resets when the app state's location changes.
- Screen readers hear the percent once, with the title, e.g. "87% Of undergraduates use the library each quarter".
- Add a category brand class to change its color.

See the [reference](../../reference/elements/cork-percentage-counter.md) for every property.

## cork-image-gallery

Replaces `ucd-theme-image-gallery`. It uses campus's current lightbox, PhotoSwipe 5 (the old element used PhotoSwipe 4), and campus's item markup.

### Steps

1. Change the import to `@ucd-lib/cork-theme/elements/cork-image-gallery`.
2. Wrap each image in a link to its full size image, with the full size image's dimensions, and move a caption to the link's `title`:

   ```html
   <!-- Before -->
   <ucd-theme-image-gallery modifier="poster">
     <img src="thumb.jpg" alt="Reading room" width="352" height="198"
       big-src="full.jpg" big-width="2000" big-height="1125" title="The reading room">
   </ucd-theme-image-gallery>

   <!-- After -->
   <cork-image-gallery poster>
     <h2>Shields Library</h2>
     <a href="full.jpg" data-pswp-width="2000" data-pswp-height="1125" title="The reading room">
       <img src="thumb.jpg" alt="Reading room">
     </a>
   </cork-image-gallery>
   ```

   A plain `img` still works, and opens its own `src`.
3. Replace `openLightBox(index)` with `open(index)`, and the `open-lightbox` event with `cork-image-gallery-open`.

### Changes

| Old | New |
| --- | --- |
| `modifier="poster"` | `poster`. Campus has no other gallery modifier. |
| `big-src`, `big-width`, `big-height` on the `img` | A wrapping link: `href`, `data-pswp-width`, `data-pswp-height`. The links open the full size images without JavaScript, too. |
| `width` and `height` required | The full size dimensions are optional: without them, the image is measured when its slide opens. Include them for the smoothest open. |
| No title | A heading child: shown below a poster, and the gallery's name for screen readers. Without a poster, the title isn't shown, so use `group-label` instead to name the gallery for screen readers. |
| `openLightBox(index, dispatchEvent)`, `open-lightbox` | `open(index)` and `close()`; `cork-image-gallery-open` (`detail.index`) and `cork-image-gallery-close` always fire. |
| PhotoSwipe's CSS in the element | PhotoSwipe now puts its lightbox in `document.body`. The element adds PhotoSwipe's CSS to the document itself, so apps don't load it. |

See the [reference](../../reference/elements/cork-image-gallery.md) for every property.

## cork-slideshow

New. It doesn't replace an old `ucd-theme-*` element: it replaces campus's `.slideshow` and `.slideshow-nav` markup, and the script each app wrote to run it, such as the WordPress theme's jQuery slick-carousel setup. Switch that markup to `cork-slideshow`, and delete the script.

### Steps

1. Install Web Awesome in the app. `cork-slideshow` is built on its carousel, which `@ucd-lib/cork-theme` lists as an optional peer dependency, so apps without a slideshow don't download it:

   ```
   npm install @awesome.me/webawesome
   ```

2. Import the element: `import '@ucd-lib/cork-theme/elements/cork-slideshow';`
3. Replace the slideshow markup. Each slide is a `figure`, with an `img`, an optional `data-title`, and an optional `figcaption`; or just an `img`. A caption's text formatting (e.g. `strong`, `em`) is kept, but links show as plain text: as in campus's slideshow, the caption doesn't take clicks, so dragging and swiping work anywhere on the slide. The thumbnail strip is made from the slides, so campus's separate thumbnail markup goes:

   ```html
   <cork-slideshow thumbnails>
     <figure data-title="Reading Room">
       <img src="reading-room.jpg" alt="Long tables under tall windows">
       <figcaption>Open <strong>24 hours</strong> during finals.</figcaption>
     </figure>
     <img src="stacks.jpg" alt="Rows of shelves">
   </cork-slideshow>
   ```

### Notes

- It has campus's previous and next buttons, dots, mouse dragging and looping, always on. There's no autoplay.
- `thumbnails` shows the thumbnail strip, from each image's `data-thumb-src` (on the `img` or its `figure`) or its `src`. `aspect-ratio` (default `16/9`) sets the slides' and thumbnails' shape, and `contain` shows whole images instead of cropping them.
- `goToSlide(index)` moves to a slide, and `cork-slideshow-change` fires with `detail.index` when the slide changes.
- The element shows copies of the slides, so the carousel can loop. Changes to the slides are picked up.
- Web Awesome registers `wa-carousel` when it's imported. An app that also loads its own copy of Web Awesome's carousel will get a registration error.

See the [reference](../../reference/elements/cork-slideshow.md) for every property.

## cork-select

Replaces `ucd-theme-slim-select`. It's built on Web Awesome's select (`wa-select`), which campus now uses, instead of the slim-select library. The markup is the same: a native `<select>` inside the element.

### Steps

1. Install Web Awesome in the app. `cork-select` is built on its select, which `@ucd-lib/cork-theme` lists as an optional peer dependency:

   ```
   npm install @awesome.me/webawesome
   ```

2. Change the import to `@ucd-lib/cork-theme/elements/cork-select`, and the tag to `cork-select`. Keep the `<select>` inside it, and its `<label for>` outside it:

   ```html
   <!-- Before -->
   <div class="field-container">
     <label for="format">Format</label>
     <ucd-theme-slim-select listbox-aria-label="Formats">
       <select id="format" name="format" multiple>…</select>
     </ucd-theme-slim-select>
   </div>

   <!-- After -->
   <div class="field-container">
     <label for="format">Format</label>
     <cork-select>
       <select id="format" name="format" multiple>…</select>
     </cork-select>
   </div>
   ```

   For a select without a visible label, use a visually hidden one, with text that includes the placeholder's words:

   ```html
   <div class="field-container">
     <label for="library" class="u-hidden--visually">Choose a library</label>
     <cork-select>
       <select id="library" name="library">
         <option value="">Choose a library</option>
         <option value="shields">Shields Library</option>
       </select>
     </cork-select>
   </div>
   ```

3. Remove `listbox-aria-label`. The menu is named by the select's label (or the select's `aria-label`). The label must point at the select with `for` and the select's `id`: a `<label>` without `for`, or wrapped around the element, doesn't name the menu.
4. Replace `change` listeners with `cork-select-change`, and update how they read the event: see below.

### The change event

The old element fired `change`, with `detail` set to slim-select's own data for the selected option. That was an object for a single select, and an array of objects for a multiple select. `cork-select` fires `cork-select-change`, with the same shape either way:

```js
e.detail = {
  value: 'journal',          // the selected option's value: '' if none. With multiple, an array of values: ['book', 'journal'], or []
  selectedOptions: [         // always an array, empty if nothing is selected
    { value: 'journal', text: 'Journal', data: { code: 'J' } }
  ]
}
```

| | `ucd-theme-slim-select` | `cork-select` |
| --- | --- | --- |
| Event name | `change` | `cork-select-change` |
| Bubbles, composed | No | Yes |
| Single select, `detail` | One option object | `{ value: 'journal', selectedOptions: [option] }` |
| Multiple select, `detail` | Array of option objects | `{ value: ['book', 'journal'], selectedOptions: [option, option] }` |
| Nothing selected, single | `{ text: '', placeholder: 'Select Value' }` | `{ value: '', selectedOptions: [] }` |
| Nothing selected, multiple | `[]` | `{ value: [], selectedOptions: [] }` |

Each old option object had these fields. Here's where each one went:

| Old field | New | Notes |
| --- | --- | --- |
| `value` | `selectedOptions[i].value`, or `detail.value` | `detail.value` is the value (single) or array of values (multiple). |
| `text` | `selectedOptions[i].text` | The option's text, trimmed. |
| `data` | `selectedOptions[i].data` | The option's `data-` attributes, as before (a copy of its `dataset`). |
| `id` | Removed | A random number slim-select assigned. Use `value`, or a `data-` attribute. |
| `innerHTML` | Removed | Options are text. Use `text`. |
| `selected` | Removed | Every option in `selectedOptions` is selected. |
| `disabled` | Removed | A disabled option can't be selected. |
| `placeholder` | Removed | An empty selection is `value: ''` and `selectedOptions: []`. |
| `class`, `style` | Removed | Not passed through. Read them from the `<option>` itself if needed: it's still in the page. |
| `mandatory` | Removed | slim-select's `data-mandatory` option. Not supported. |

Common changes:

```js
// Before: single select
el.addEventListener('change', e => {
  const value = e.detail.value;
  const label = e.detail.text;
  const code = e.detail.data.code;
});

// After
el.addEventListener('cork-select-change', e => {
  const value = e.detail.value;
  const label = e.detail.selectedOptions[0]?.text;
  const code = e.detail.selectedOptions[0]?.data.code;
});

// Before: multiple select
el.addEventListener('change', e => {
  const values = e.detail.map(o => o.value);
  const labels = e.detail.map(o => o.text);
});

// After
el.addEventListener('cork-select-change', e => {
  const values = e.detail.value;
  const labels = e.detail.selectedOptions.map(o => o.text);
});
```

The `<select>` itself now also fires native `change` and `input` events when the user changes it. A listener on the `<select>` (rather than the element) gets a plain event, without `detail`, and reads `select.value` or `select.selectedOptions` as usual.

### Other changes

- **No search box.** slim-select showed one. Web Awesome's select doesn't filter options. Typing still jumps to a matching option.
- **The form submits the chosen value.** The old element ran slim-select on a copy of the `<select>`, so the `<select>` in the form never changed. Now the user's choice is set on the `<select>`'s options, so forms, `FormData` and `select.value` see it. Only the options' `selected` property is set, never their markup, so templates (e.g. Lit's) that render the `<select>` aren't disturbed.
- **Setting the selection from code:** change the `<select>`'s options and fire `change` on it, or reset its form, and the element follows. To set it without an event (e.g. a Lit property binding), set the element's `value` instead: `<cork-select .value=${format}>`.
- **Option groups** (`optgroup`) are shown as headings, with dividers between groups, as in campus's markup.
- **Empty option:** in a single select, an option with an empty value (`<option value="">Choose…</option>`) is the empty choice. It isn't listed, and its text is the placeholder, unless the element has a `placeholder` attribute.
- **New attributes:** `placeholder`, `with-clear` (a button that clears the selection) and `max-options-visible` (how many tags a multiple select shows before "+n"). `multiple`, `disabled` and `required` are read from the `<select>`.
- **Required:** with `required` on the `<select>`, submitting the form with nothing chosen shows the browser's message on the element.
- Web Awesome registers `wa-select` when it's imported. An app that also loads its own copy of Web Awesome's select will get a registration error.

See the [reference](../../reference/elements/cork-select.md) for every property.

## cork-employee-teaser

Replaces `ucdlib-author-profile`. It still shows a person from the library website's directory, fetched by email, but it's been rewritten: it uses campus's teaser styles (`vm-teaser`), and doesn't need the theme's global stylesheet.

### Steps

1. Change the import to `@ucd-lib/cork-theme/elements/cork-employee-teaser`, and the tag:

   ```html
   <!-- Before -->
   <ucdlib-author-profile email="someone@ucdavis.edu" sidebar></ucdlib-author-profile>

   <!-- After -->
   <cork-employee-teaser email="someone@ucdavis.edu"></cork-employee-teaser>
   ```

2. Check `host`. It's the whole origin of the website whose directory to use, and now defaults to `https://library.ucdavis.edu`, instead of the page's own origin, so apps on other hosts can usually drop it.
3. Remove `sidebar`. The layout now follows the element's own width: the photo is beside the text, or above it when the element is narrow.
4. If your code read the old per-field properties (e.g. `nameFirst`, `contactEmail`), read `data` instead: the directory's response, as is.

### Changes

| Old | New |
| --- | --- |
| A property per field (`nameFirst`, `nameLast`, `positionTitle`, `contactEmail`, …) | `data`, the directory's response. Set it yourself to show a person without a fetch. |
| `link`, set from the response | `link` overrides the name's link. By default it's the person's directory profile. |
| `sidebar` | Removed. A container query stacks the photo above the text when the element is narrower than 400px. |
| `host` defaulted to the page's origin | Defaults to `https://library.ucdavis.edu`. |
| A grey loading skeleton | Nothing is shown while loading. |
| "Person does not exist!" on an error | "Employee information could not be loaded." Change it with `error-text`, or show nothing with `no-error-text`. |
| No events | `cork-employee-teaser-fetch-start` (`{ email, url }`), `-fetch-complete` (`{ email, data }`) and `-fetch-error` (`{ email, error, status }`). |
| Always fetched when `email` changed | Still does, unless `no-auto-fetch` is set. Then call `fetchEmployee()`. |
| The first phone and email, and an appointment link | Every email, phone and website (the website wasn't shown before), and the appointment link, in the library website's order. Limit them with `email-max`, `phone-max` and `website-max` (`0` shows none). Labels, `ariaLabel` and `additionalText` from the directory are used. |
| — | The person's library (e.g. Shields Library), on a line below the contact links. |
| Position and one department | Position and every department (`departments`). |
| Photo alt text "First_Last_Img" | Empty alt text: the name is right beside the photo. |
| Name in an `h4` | An `h3`. Change it with `heading-level`. |

See the [reference](../../reference/elements/cork-employee-teaser.md) for every property.

## cork-range-slider

Replaces `ucdlib-range-slider`. It looks the same: a histogram, a slider, two number inputs and an "Include unknown/unspecified" checkbox. But the slider is now Web Awesome's range slider (`wa-slider`), so it works with the keyboard and screen readers, and several bugs are fixed.

### Steps

1. Install Web Awesome in the app. `cork-range-slider` is built on its slider, which `@ucd-lib/cork-theme` lists as an optional peer dependency:

   ```
   npm install @awesome.me/webawesome
   ```

2. Change the import to `@ucd-lib/cork-theme/elements/cork-range-slider`, and the tag. `data` is still `[{ stat, value }]`. Set it as a property, as before, or from a JSON script tag inside the element:

   ```html
   <!-- Before -->
   <ucdlib-range-slider .data=${years} light-color="#FFF4D2" medium-color="#FFDF80" dark-color="#FFBF00"></ucdlib-range-slider>

   <!-- After -->
   <cork-range-slider
     label="Publication year"
     .data=${years}
     style="--cork-range-slider-light: var(--ucd-gold-40); --cork-range-slider-medium: var(--ucd-gold-70); --cork-range-slider-dark: var(--ucd-gold);">
   </cork-range-slider>

   <!-- Or, from server-rendered markup -->
   <cork-range-slider label="Publication year">
     <script type="application/json">
       { "data": [{ "stat": 2020, "value": 42 }, { "stat": 2021, "value": 52 }] }
     </script>
   </cork-range-slider>
   ```

3. Add a `label`, which names the slider and number inputs for screen readers. It isn't shown. The default is "Range".
4. Replace `initialMin` and `initialMax` with `min-value` and `max-value` (`minValue` and `maxValue`). They can be set at any time, not just before the first render.
5. Replace the `light-color`, `medium-color` and `dark-color` attributes with the CSS custom properties `--cork-range-slider-light`, `--cork-range-slider-medium` and `--cork-range-slider-dark`. The defaults are the same colors as before, as brand variables.
6. Replace `range-slider-change` listeners with `cork-range-slider-change`. Its detail is unchanged: `{ min, max, includeUnknown }`.
7. Remove calls to `refresh()`. The element follows changes to `data` and its width by itself.

### Changes

| Old | New |
| --- | --- |
| Mouse and touch only. The thumbs couldn't be focused, and had no names | Web Awesome's slider: arrow keys move a focused thumb, and screen readers read each thumb, e.g. "Publication year (minimum value)". The number inputs have hidden labels. |
| `range-slider-change`, which didn't bubble out of a shadow root, and fired after every drag | `cork-range-slider-change`. It bubbles, is composed, and only fires when the selection or checkbox actually changed. |
| `initialMin`, `initialMax`, read once | `min-value`, `max-value`. Settable at any time, and set by the user's changes. |
| The range always came from the first and last items in `data` | `min` and `max` set it. They default to the lowest and highest stat, in any order. |
| `light-color`, `medium-color`, `dark-color` (hex) | `--cork-range-slider-light`, `-medium` and `-dark`. |
| `showUnknown` hid the checkbox when set | `hide-unknown` removes it. `unknown-label` changes its text, and `exclude-unknown` unchecks it. |
| `hide-histogram` broke the slider: its ends were stuck at 0 | Fixed. |
| Fewer than 5 stats set `hideHistogram` for good | The histogram hides itself without changing `hideHistogram`, and shows again when there's more data. `no-auto-hide-histogram` shows it whatever the number of stats. |
| At most 50 bars | Still the default. Change it with `max-bars`. |
| Merged bars counted only the first and last stats in each group | Each bar counts every stat in its group. |
| Bars were spaced by position in `data`, so gaps in the stats put the thumbs out of line with the bars | Bars are placed by stat, so each thumb sits over its stat's bar. |
| `refresh()` | Removed. |
| `reset()` | Kept. It goes back to the whole range, with the checkbox checked, and doesn't fire an event. |

### Notes

- The old element had labels above the thumbs, but they were never shown (they were scaled to 0). The new element doesn't have them. The number inputs show the selection.
- Web Awesome registers `wa-slider` when it's imported. An app that also loads its own copy of Web Awesome's slider will get a registration error.

See the [reference](../../reference/elements/cork-range-slider.md) for every property.

## cork-modal

New, with no old equivalent. A modal dialog: a box over the page, with a title, scrolling content and a row of buttons. It's a native `<dialog>` opened with `showModal()`, so the browser keeps focus inside it and puts it above everything else, with no z-index needed.

```html
<cork-modal heading="Renew your books?">
  <p>Right Ho, Jeeves and two other books will be due in three weeks.</p>
  <button type="button" class="btn btn--invert" data-cork-modal-close>Cancel</button>
  <button type="button" class="btn btn--primary" onclick="renewBooks()">Renew</button>
</cork-modal>
```

- Open it with `show()`, or the `open` attribute, and close it with `close()`, or from a button (or anything) inside it with the `data-cork-modal-close` attribute. The close button and the Escape key close it too, unless `cork-modal-close-request` is prevented.
- Direct child buttons go in the `actions` slot, at the bottom, and the first direct child `h1`-`h6` in the `heading` slot, unless they have a `slot` attribute. The content and buttons keep the page's styles. A button in the actions slot can submit a form in the content, with `type="submit"` and `form="<the form's id>"`. See the reference's form example.
- Only the content scrolls, so the title and buttons stay in view.
- A `category-brand--<name>` class on a `.btn--primary` or `.btn--invert` button, on an element around it, or on the modal colors it, as campus's `alignable-promo__buttons` does. This needs the theme's global stylesheet.

See the [reference](../../reference/elements/cork-modal.md) for every property, slot and event.

## cork-app-modal

Replaces the `cork-app-dialog-modal` element that apps copied from one another, and the dialog methods they added to their `AppStateModel`. It's in cork-app-utils, not cork-theme, since it's driven by a cork-app-utils model, `CorkModalModel`, and it's built on `cork-modal`.

### Steps

1. Update `@ucd-lib/cork-app-utils`, which has the element, and install `lit` and `@ucd-lib/cork-theme` if the app doesn't have them already.
2. Replace the app's `<cork-app-dialog-modal>` with `<cork-app-modal>`, and its import with:

   ```js
   import '@ucd-lib/cork-app-utils/elements/cork-app-modal';
   ```

3. Replace the `AppStateModel` calls. The options keep their names (`title`, `content`, `actions`, `data`, `actionCallback`, `fullWidth` and `reloadLast`):

   | Old | New |
   | --- | --- |
   | `this.AppStateModel.showDialogModal(opts)` | `this.CorkModalModel.show(opts)` |
   | `this.AppStateModel.closeDialogModal()` | `this.CorkModalModel.close()` |
   | `this.AppStateModel.requestDialogUpdate()` | `this.CorkModalModel.requestUpdate()` |

   Elements inject the model with `this._injectModel('CorkModalModel')`. It can also be imported: `import { CorkModalModel } from '@ucd-lib/cork-app-utils'`.
4. Rename the handlers: `_onAppDialogAction(e)` becomes `_onAppModalAction(e)`, and `_onAppDialogClose` becomes `_onAppModalClose`. `e.action` and `e.data` are the same.
5. Delete the old element, and the dialog methods and events from the app's `AppStateModel` and `AppStateStore`.

### Changes

- **`actionCallback` is called with the action object,** `(action, modalElement)`, not the action's value. Change `value === 'renew'` to `action.value === 'renew'`. A callback that compares the old argument stops matching, silently.
- **To change an open modal's title, buttons or content,** call `CorkModalModel.show()` again with the new options: it replaces them, and the modal stays open. It also turns off loading. Don't set them on the element.
- `CorkModalModel.setLoading(true)` replaces setting `loading` on the element from an `actionCallback`.
- The close button and the Escape key send the dismiss action (or the `customDismissAction`) even when no button has the `dismiss` value. Before, the close button did nothing then.
- An action's new `form` option makes its button submit a form in the content: e.g. `{ text: 'Save', value: 'save', form: 'book-form' }`. The action is sent once the form is valid, with its values as `e.data.formData`.
- The content is rebuilt each time the modal opens, so a form starts empty.
- `reloadLast` now reopens the last modal as it was. Before, closing cleared it, so there was nothing to reload.
- No JavaScript sizes the content: the dialog is at most the window's height, and only the content scrolls.

See the [reference](../../reference/extensions/cork-app-utils/elements/cork-app-modal.md) for every option, and [CorkModalModel](../../reference/extensions/cork-app-utils/CorkModalModel.md).

## cork-toast

New, with no old equivalent. A toast: a short message at the bottom of the window, which hides itself after a few seconds. It's at the bottom left by default, and `position` puts it at the bottom center or right. It's a popover in the browser's top layer, so it shows above everything, with no z-index needed.

```html
<cork-toast type="success">
  Right Ho, Jeeves was added to your list.
  <a href="/lists">See your list</a>
</cork-toast>
```

- Show it with `show()`, which resolves when it hides, or the `open` attribute. `duration` sets how long it shows (5000ms by default, 0 to keep it until closed).
- `type` is `basic`, `success` or `error`, each with its own icon and color. `color` (a brand color name), `alert` and the `icon` slot make other kinds.
- Screen readers announce it when it shows: errors straight away, others politely. Its timer pauses while the pointer is over it or focus is in it, and it has a close button, unless `no-close-button` is set.
- While a modal dialog is open, the browser makes the toast inert: it shows, but can't be used, and isn't announced. Show it after the modal closes.

See the [reference](../../reference/elements/cork-toast.md) for every property, slot and event.

## cork-app-toast

Replaces the `cork-app-toast` element that apps copied from one another, and the `showToast()` method they added to their `AppStateModel`. It's in cork-app-utils, not cork-theme, since it's driven by a cork-app-utils model, `CorkToastModel`, and it's built on `cork-toast`.

### Steps

1. Update `@ucd-lib/cork-app-utils`, which has the element, and install `lit` and `@ucd-lib/cork-theme` if the app doesn't have them already.
2. Replace the app's own `<cork-app-toast>` element with the one from cork-app-utils. The tag name is the same, so only the import changes:

   ```js
   import '@ucd-lib/cork-app-utils/elements/cork-app-toast';
   ```

3. Replace `this.AppStateModel.showToast(text, opts)` with `this.CorkToastModel.show(text, opts)`. The options keep their names (`type`, `link`, `displayTime`, `animationTime` and `showOnPageLoad`). Elements inject the model with `this._injectModel('CorkToastModel')`, or import it: `import { CorkToastModel } from '@ucd-lib/cork-app-utils'`.
4. Delete the old element, `showToast()` and `toastOnPageLoad` from the app's `AppStateModel`, and the `APP_TOAST_SHOW` event from its `AppStateStore`.

### Changes

- `showOnPageLoad` is handled by the model: the toast shows once cork-app-state's location changes. The app no longer needs to show `toastOnPageLoad` itself.
- An unknown `type` shows as `basic`, with a console warning. Before, the toast was dropped.
- Types can be added, or the built-in ones replaced, with `CorkToastModel.registerType()`.
- `CorkToastModel.clear()` hides the toast showing now, and drops the rest.
- The error icon is an exclamation, not an X, since the toast now has an X close button.

See the [reference](../../reference/extensions/cork-app-utils/elements/cork-app-toast.md), and [CorkToastModel](../../reference/extensions/cork-app-utils/CorkToastModel.md) for examples.

## ucdlib-icon

`ucdlib-icon`, `ucdlib-iconset` and the iconsets are kept, under the same tag names, so apps can upgrade without changing their icons at once. They're legacy and will be retired: use `cork-icon` for new work. Only the imports change:

| Old | New |
| --- | --- |
| `@ucd-lib/theme-elements/ucdlib/ucdlib-icon/ucdlib-icon.js` | `@ucd-lib/cork-theme/elements/ucdlib-icon` |
| `@ucd-lib/theme-elements/ucdlib/ucdlib-iconset/ucdlib-iconset.js` | `@ucd-lib/cork-theme/elements/ucdlib-iconset` |
| `@ucd-lib/theme-elements/ucdlib/ucdlib-icons/ucdlib-icons.js` (the default `ucdlib` set) | `@ucd-lib/cork-theme/elements/ucdlib-icons`, which also defines `ucdlib-icon` and `ucdlib-iconset` |
| `@ucd-lib/theme-elements/ucdlib/ucdlib-icons/academic.js` (or `editor.js`, `sitefarm.js`) | `@ucd-lib/cork-theme/elements/ucdlib-icons/academic.js` (or `editor.js`, `sitefarm.js`) |
| `@ucd-lib/theme-elements/ucdlib/ucdlib-icons/utils.js` (`renderIconSet`) | `@ucd-lib/cork-theme/elements/ucdlib-icons/utils.js` |

Fixes:

- An icon added before its set, or before the set has that icon, appears once it does. Each waiting icon used to add another window listener on every update, and never removed them.
- Clearing `icon` removes the icon.
- Iconset names with characters like dots work.
- Icons are hidden from screen readers, as `cork-icon`'s are by default: give their buttons and links a name.

See the [reference](../../reference/elements/ucdlib-icon.md).
