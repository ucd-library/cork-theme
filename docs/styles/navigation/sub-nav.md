# Sub Navigation

A menu of the pages in the current section, usually beside the page's content. Use [`cork-nav-sub`](#sub-menu) in a sidebar, or [`cork-nav-sub-popover`](#sub-menu-in-a-popover) to put it behind a button, rather than campus's markup: they draw campus's drill-down menu and do the work its JavaScript does.

## With cork-theme

- **The elements** carry their own styles: import `@ucd-lib/cork-theme/elements/cork-nav-sub` or `@ucd-lib/cork-theme/elements/cork-nav-sub-popover`.

## Sub menu

[`cork-nav-sub`](../../reference/elements/cork-nav-sub.md) is campus's sub nav: an optional title, then the menu as a drill-down, where a nested list opens as its own level. Write the title as a heading, linked or not, then the menu as nested lists.

```html preview
<cork-nav-sub>
  <h2><a href="#">Blandings Castle Archive</a></h2>
  <ul>
    <li>
      <a href="#">Letters</a>
      <ul>
        <li><a href="#">Lord Emsworth</a></li>
        <li><a href="#">Lady Constance Keeble</a></li>
      </ul>
    </li>
    <li><a href="#">Photographs</a></li>
    <li><a href="#">Estate Records</a></li>
  </ul>
</cork-nav-sub>
```

- **Title:** a heading with a link gives campus's linked-title variant; a plain heading, a heading holding a `<button>`, or a `<div data-heading="h2">` also work.
- `auto-height` makes the drill-down as tall as its first level on wide screens, like campus's auto-height drill-down.

## Sub menu in a popover

[`cork-nav-sub-popover`](../../reference/elements/cork-nav-sub-popover.md) takes the same markup, and puts it behind a full-width button that opens it in a tray. Use it where there's no room for a sidebar, e.g. on small screens. The tray closes when the user clicks outside it or presses Escape.

```html preview
<cork-nav-sub-popover button-label="In this collection">
  <h2><a href="#">Blandings Castle Archive</a></h2>
  <ul>
    <li><a href="#">Letters</a></li>
    <li><a href="#">Photographs</a></li>
    <li><a href="#">Estate Records</a></li>
  </ul>
</cork-nav-sub-popover>
```

`heading-label` uses the title as the button's text, and `hide-heading` leaves the title out of the tray.

## Accessibility

- Each is a `<nav>` labeled with its title's text, or "Submenu" without one. Set `nav-aria-label` if the title doesn't say what the menu is.
- Mark the current page with `data-active` on its item, which gets `aria-current`.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/navigation/nav-sub.hbs` (and `~linked-title`), `nav-sub-popover.hbs`
- Sass: `services/package/styles/sass/4_component/_nav-sub.scss`, `_nav-sub-popover.scss`, `_nav-drill.scss`
