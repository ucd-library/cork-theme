# Header and Menus

The site header: the UC Davis bar at the top, the site's branding, and the trays that open from it for the main menu, search and quick links. Use [`cork-header`](#the-header) and the elements that go in it, rather than campus's markup: they do the work campus's JavaScript does, in any page or app. The only campus markup on this page is the [dropdown](#dropdown) button.

## With cork-theme

- **The header elements** carry their own styles: import each element (see its page). The header's background images and fonts are loaded from where you host them: see [Images and Fonts](../../getting-started/assets.md), or cork-header's `image-url` and `font-url`.
- **The dropdown, in a page:** the global stylesheet, `style-ucdlib.css`, includes its styles. **In a Lit element's shadow DOM:** import `@ucd-lib/cork-theme/styles/js/4_component/_dropdown.css.js`, with `@ucd-lib/cork-theme/styles/js/2_base_class/_buttons.css.js`.

## The header

Use [`cork-header`](../../reference/elements/cork-header.md) rather than campus's markup. It draws campus's header bar, with the UC Davis logo and buttons that open a tray for each child: the main menu, search and quick links. The bar sticks to the top of the screen as the page scrolls. `backdrop`, `1` to `7`, picks one of campus's header bar backgrounds.

Put the pieces in it as children; each goes in its place.

```html preview
<cork-header backdrop="3">
  <cork-branding-bar site-name="UC Davis Library" slogan="Blandings Castle Archive"></cork-branding-bar>
  <cork-primary-nav>
    <ul>
      <li>
        <a href="#">Collections</a>
        <ul>
          <li><a href="#">Letters</a></li>
          <li><a href="#">Photographs</a></li>
          <li><a href="#">Estate Records</a></li>
        </ul>
      </li>
      <li><a href="#">Visit</a></li>
      <li><a href="#">About</a></li>
    </ul>
  </cork-primary-nav>
  <cork-search-form placeholder="Search the archive"></cork-search-form>
  <cork-quick-links>
    <a href="#">Hours</a>
    <a href="#">Reading Room</a>
    <a href="#">Contact</a>
  </cork-quick-links>
</cork-header>
```

| Campus pattern | Element |
| --- | --- |
| Header (`header`, `header__bar`, `nav-tray`) | [`cork-header`](../../reference/elements/cork-header.md) |
| Branding text (`site-branding`) | [`cork-branding-bar`](../../reference/elements/cork-branding-bar.md) |
| Primary nav and nav drill (`nav-primary`, `nav-drill`) | [`cork-primary-nav`](../../reference/elements/cork-primary-nav.md) |
| Nav lite (the header's `~lite` variant) | [`cork-nav-lite`](../../reference/elements/cork-nav-lite.md) |
| Header links (account, cart) | [`cork-nav-icons`](../../reference/elements/cork-nav-icons.md) |
| Quick links, and their two-column, highlight and home site variants | [`cork-quick-links`](../../reference/elements/cork-quick-links.md) |
| Search tray, and its facet buttons | [`cork-search-tray`](../../reference/elements/cork-search-tray.md), with [`cork-search-form`](../../reference/elements/cork-search-form.md) and [`cork-search-common`](../../reference/elements/cork-search-common.md) |

## Branding

[`cork-branding-bar`](../../reference/elements/cork-branding-bar.md) is the site's masthead below the header bar: a logo and the site name, with an optional slogan, linking to the site's homepage. It shows the Library's logo and name unless you set `site-name`, or put your own `<img>` in it.

```html
<cork-branding-bar site-name="UC Davis Library" site-url="/digital" slogan="Digital Collections"></cork-branding-bar>
```

## Main menu

[`cork-primary-nav`](../../reference/elements/cork-primary-nav.md) is the main menu, opened from the header's menu button. Write it as nested lists: a nested `<ul>` is a sub menu. Mark the current page's item with `data-active`.

```html
<cork-primary-nav>
  <ul>
    <li>
      <a href="/collections">Collections</a>
      <ul>
        <li data-active><a href="/collections/blandings">Blandings Castle Archive</a></li>
        <li><a href="/collections/drones">The Drones Club Papers</a></li>
      </ul>
    </li>
    <li><a href="/visit">Visit</a></li>
  </ul>
</cork-primary-nav>
```

For a site with only a few top-level links, add [`cork-nav-lite`](../../reference/elements/cork-nav-lite.md) to show them in the header bar itself on larger screens. Smaller screens still use the menu tray, so keep the `cork-primary-nav`; `copy-from-primary-nav` copies its top-level links, so you write them once.

```html
<cork-header>
  <cork-nav-lite copy-from-primary-nav></cork-nav-lite>
  <cork-primary-nav>…</cork-primary-nav>
</cork-header>
```

For icon-only links in the header bar, e.g. a user's account, use [`cork-nav-icons`](../../reference/elements/cork-nav-icons.md). Each link's text becomes its accessible name.

```html
<cork-nav-icons>
  <a href="/account"><cork-icon icon="fas.user"></cork-icon>My library account</a>
</cork-nav-icons>
```

## Quick links

[`cork-quick-links`](../../reference/elements/cork-quick-links.md) is a short list of links outside the main menu, opened from the header's lightning bolt button. Its attributes give campus's variants:

- `two-columns`: two columns of links, when there's room.
- `highlight`: the first three links as large highlighted buttons.
- `home-site`: adds the ucdavis.edu home site's icons to the first three links.

```html
<cork-quick-links highlight two-columns>
  <a href="/hours">Hours</a>
  <a href="/give">Give</a>
  <a href="/contact">Contact</a>
  <button>Chat with a librarian</button>
</cork-quick-links>
```

An icon as a child, e.g. a `<cork-icon>`, replaces the lightning bolt.

## Search tray

A bare [`cork-search-form`](../../reference/elements/cork-search-form.md) in the header opens in its search tray. For more in the tray, e.g. a list of common searches, wrap it in [`cork-search-tray`](../../reference/elements/cork-search-tray.md) with a [`cork-search-common`](../../reference/elements/cork-search-common.md). Buttons in the form become facet buttons below the box, like campus's search tray buttons.

```html
<cork-header>
  <cork-search-tray>
    <cork-search-form>
      <button name="books">Books</button>
      <button name="articles">Articles</button>
    </cork-search-form>
    <cork-search-common>
      <a href="/hours">Hours</a>
    </cork-search-common>
  </cork-search-tray>
</cork-header>
```

See [Search](../forms/search.md) for the form on its own.

## Dropdown

A gold button with a chevron, which shows a list of links below it on hover, or when the button has focus. It's CSS only: the list overlays the content below.

```html preview
<div class="dropdown">
  <button class="dropdown__btn">Browse the Collections</button>
  <ul class="dropdown__content">
    <li class="dropdown__item"><a href="#">Blandings Castle Archive</a></li>
    <li class="dropdown__item"><a href="#">The Drones Club Papers</a></li>
    <li class="dropdown__item"><a href="#">Psmith Correspondence</a></li>
  </ul>
</div>
```

The chevron is drawn by the global stylesheet: no Font Awesome needed.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `dropdown` | `<div>` | A dropdown |
| `dropdown__btn` | `<button>` | The gold button, with a chevron |
| `dropdown__content` | `<ul>` | The list, shown on hover or focus |
| `dropdown__item` | `<li>` | A link in the list |

## Accessibility

- **Header elements:** they render campus's buttons with their labels, and manage the trays' focus. Write menu and link text as it should be read; for icon-only links in `cork-nav-icons`, the link text is the only name.
- **The dropdown** opens on hover and focus, but doesn't tell screen readers it's a menu, or whether it's open. Its links are hidden until then, so keyboard users can't tab to them until the button has focus. Use it for a few secondary links, not for main navigation.

## Sources

- Campus patterns: `upstream/patterns/02-organisms/global/00-header.hbs` (and `~homesite`, `~lite`), `02-organisms/branding/00-branding-text.hbs`, `01-molecules/navigation/` (`nav-primary.hbs`, `nav-drill.hbs`, `nav-lite.hbs`, `nav-quicklinks*.hbs`, `dropdown.hbs`), `01-molecules/components/12-search-tray.hbs` and `12-search-tray-buttons.hbs`
- Sass: `services/package/styles/sass/4_component/_dropdown.scss`; the header's styles are in its elements
