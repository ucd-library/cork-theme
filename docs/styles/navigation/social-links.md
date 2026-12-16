# Social Links

Links to the site's social media accounts, as a row of round icons. Campus puts them in the [footer](footer.md), and sometimes in a page's content.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial: `@ucd-lib/cork-theme/styles/js/4_component/_social-follow.css.js`.
- **Needs Font Awesome's webfont CSS** on the page, e.g. `@fortawesome/fontawesome-free/css/all.min.css`. See [below](#font-awesome).

## Social follow

Each link is a Font Awesome brand icon, white in a dark blue circle, with its name hidden for screen readers. On hover, the circle turns a lighter blue.

```html preview
<div class="social-follow">
  <ul>
    <li>
      <a href="#">
        <i aria-hidden="true" class="fab fa-facebook fa-2x" title="Facebook"></i>
        <span class="u-hidden--visually">Facebook</span>
      </a>
    </li>
    <li>
      <a href="#">
        <i aria-hidden="true" class="fab fa-instagram fa-2x" title="Instagram"></i>
        <span class="u-hidden--visually">Instagram</span>
      </a>
    </li>
    <li>
      <a href="#">
        <i aria-hidden="true" class="fab fa-linkedin fa-2x" title="LinkedIn"></i>
        <span class="u-hidden--visually">LinkedIn</span>
      </a>
    </li>
    <li>
      <a href="#">
        <i aria-hidden="true" class="fab fa-x-twitter fa-2x" title="X"></i>
        <span class="u-hidden--visually">X</span>
      </a>
    </li>
    <li>
      <a href="#">
        <i aria-hidden="true" class="fab fa-youtube fa-2x" title="YouTube"></i>
        <span class="u-hidden--visually">YouTube</span>
      </a>
    </li>
  </ul>
</div>
```

Any Font Awesome brand icon works: change the `fa-` class, and the hidden name.

In the [footer](footer.md), the icons are smaller, dark blue in light blue circles; on hover, the circle turns white and the icon tilts slightly.

### Font Awesome

The circle is styled on the `<i class="fab">` itself, and the icon is drawn from Font Awesome's webfont, so it needs **Font Awesome's webfont CSS** on the page. Without it, the links show as empty circles. The global stylesheet's built-in Font Awesome subset doesn't cover these icons.

This is an exception to the [icons guide](../../getting-started/icons.md)'s advice to use Font Awesome's SVG+JS: SVG+JS replaces the `<i>` with an svg, and campus's styles are written for the `<i>`.

## Social share

Campus's social share pattern is a `social-share` wrapper, which only adds space above and below, around a sharing widget from AddThis. AddThis has shut down, so campus's widget no longer works. To offer share links, put your own in a `social-share` wrapper.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `social-follow` | `<div>` around a `<ul>` | A row of round social icons |
| `social-share` | `<div>` | Space above and below a share widget |
| `u-hidden--visually` | `<span>` in each link | The link's name, for screen readers only |

## Accessibility

- **Name each link.** The icon is hidden from screen readers (`aria-hidden="true"`), so the link's only name is the `u-hidden--visually` text: keep it, and name the service, e.g. "Facebook", or "The Library on Facebook".

## Sources

- Campus patterns: `upstream/patterns/01-molecules/components/01-social-follow.hbs`, `00-social-share.hbs`
- Sass: `services/package/styles/sass/4_component/_social-follow.scss`, `_social-share.scss`
