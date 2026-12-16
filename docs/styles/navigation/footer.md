# Footer

The site footer: a dark blue band at the bottom of every page, with the site's menus, its contact details and social links, and the UC Davis footer. Lay it out with campus's markup, and use [`cork-nav-footer`](#footer-menus) for its menus.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partials from `@ucd-lib/cork-theme/styles/js/4_component/`: `_footer.css.js`, `_site-credits.css.js`, `_uc-footer.css.js`, and `_social-follow.css.js` for the social links.
- **cork-nav-footer** and **cork-footer-collapse** carry their own styles: import the elements.
- **Background art:** the footer's background image is set with `--cork-image-footer-bg`. Without it, the footer is plain dark blue. See [Images and Fonts](../../getting-started/assets.md).
- **Social links** need Font Awesome's webfont CSS: see [Social Links](social-links.md).

## The footer

`footer` is the dark blue band, with white text and links. Inside `footer__container`, `footer__flex` holds the menus, in up to four columns, and `footer__primary` holds the site's credits and social links. On screens 992px and wider, the primary block sits on the left, a third of the width, with the menus to its right; narrower, everything stacks. The [UC Davis footer](#uc-davis-footer) goes last.

```html preview
<footer class="footer dark-background">
  <div class="footer__container">
    <div class="footer__flex">
      <cork-nav-footer>
        <h2>Using the Library</h2>
        <ul>
          <li><a href="#">Hours</a></li>
          <li><a href="#">Borrowing</a></li>
          <li><a href="#">Reading Rooms</a></li>
        </ul>
      </cork-nav-footer>
      <cork-nav-footer>
        <h2>Collections</h2>
        <ul>
          <li><a href="#">Blandings Castle Archive</a></li>
          <li><a href="#">The Drones Club Papers</a></li>
          <li><a href="#">Psmith Correspondence</a></li>
        </ul>
      </cork-nav-footer>
    </div>
    <div class="footer__primary">
      <div class="site-credits">
        <div class="site-credits__logo">
          <a href="#"><img loading="lazy" src="/images/site-logo.svg" class="site-logo" alt="UC Davis Library" width="200" height="60"></a>
        </div>
        <p>
          Blandings Castle Archive<br>
          100 NW Quad<br>
          Davis, CA 95616<br>
          <a href="#">archive@library.ucdavis.edu</a>
        </p>
      </div>
    </div>
  </div>
  <div class="uc-footer">
    <p><a href="https://www.ucdavis.edu/">University of California, Davis</a>, One Shields Avenue, Davis, CA 95616 | 530-752-1011</p>
    <ul class="uc-footer__list">
      <li><a href="#">Help</a></li>
      <li><a href="#">Questions or comments?</a></li>
      <li><a href="#">Privacy & Accessibility</a></li>
      <li><a href="https://diversity.ucdavis.edu/principles-community">Principles of Community</a></li>
      <li><a href="http://www.universityofcalifornia.edu/">University of California</a></li>
    </ul>
    <ul class="uc-footer__list">
      <li>Last update: December 16, 2026</li>
      <li>Copyright © The Regents of the University of California, Davis campus. All rights reserved.</li>
    </ul>
  </div>
</footer>
```

- **Headings** in the footer are white and bold, at 1.5rem.
- `footer__flex--disabled` stacks the menus rather than putting them in columns.
- The footer has a top margin; to remove it, add `footer--flush` to an ancestor, e.g. `<body>`.
- Campus puts the [social links](social-links.md) in `footer__primary`, after the site credits, where they're drawn smaller, in light blue circles.

## Footer menus

Use [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md) rather than campus's `nav-footer` markup: a title and a list of links, for the footer's blue background. On screens narrower than 768px, a menu with a title collapses, and its title becomes a button that shows and hides the links. Without a title, it never collapses; label it with `nav-aria-label`.

```html
<cork-nav-footer nav-aria-label="Library policies">
  <a href="/accessibility">Accessibility</a>
  <a href="/privacy">Privacy</a>
</cork-nav-footer>
```

For footer content that isn't a menu, such as an address or opening hours, [`cork-footer-collapse`](../../reference/elements/cork-footer-collapse.md) collapses the same way:

```html
<cork-footer-collapse>
  <h2>Contact Us</h2>
  <p>Shields Library<br>100 NW Quad<br>Davis, CA 95616</p>
</cork-footer-collapse>
```

`no-collapse` keeps either one expanded on narrow screens.

## Site credits

The site's logo and contact details, in slightly larger text. Campus puts it first in `footer__primary`. `site-logo.svg` is campus's placeholder, served by the docs site: use your own site's logo.

```html
<div class="site-credits">
  <div class="site-credits__logo">
    <a href="#"><img loading="lazy" src="/images/site-logo.svg" class="site-logo" alt="UC Davis Library" width="200" height="60"></a>
  </div>
  <p>
    Blandings Castle Archive<br>
    100 NW Quad<br>
    Davis, CA 95616<br>
    <a href="#">archive@library.ucdavis.edu</a>
  </p>
</div>
```

## UC Davis footer

The campus's own footer: the university's address, its standard links, and the copyright. It's a rounded, darker blue box, centered at the bottom of the footer. Its lists run inline, and stack when the box is narrower than 400px.

```html
<div class="uc-footer">
  <p><a href="https://www.ucdavis.edu/">University of California, Davis</a>, One Shields Avenue, Davis, CA 95616 | 530-752-1011</p>
  <ul class="uc-footer__list">
    <li><a href="#">Help</a></li>
    <li><a href="#">Questions or comments?</a></li>
    <li><a href="#">Privacy & Accessibility</a></li>
    <li><a href="https://diversity.ucdavis.edu/principles-community">Principles of Community</a></li>
    <li><a href="http://www.universityofcalifornia.edu/">University of California</a></li>
    <li><a href="#">Sitemap</a></li>
  </ul>
  <ul class="uc-footer__list">
    <li>Last update: December 16, 2026</li>
    <li>Copyright © The Regents of the University of California, Davis campus. All rights reserved.</li>
  </ul>
</div>
```

It's styled for the footer's dark background: put it inside `footer`.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `footer` | `<footer>` | The dark blue footer band |
| `footer--flush` | an ancestor of the footer | Removes the footer's top margin |
| `footer__container` | `<div>` | Puts the primary block beside the menus, on wide screens |
| `footer__flex` | `<div>` | The menus, in up to four columns |
| `footer__flex--disabled` | with `footer__flex` | Stacks the menus |
| `footer__primary` | `<div>` | Site credits and social links |
| `site-credits`, with `__logo` | `<div>` | The site's logo and contact details |
| `uc-footer`, with `__list` | `<div>` | The UC Davis footer |

## Accessibility

- **Give the logo alt text** naming the site, since it's a link.
- **Footer menus:** cork-nav-footer is a `<nav>` labeled with its title. Without a title, set `nav-aria-label`, so screen reader users can tell the footer's menus apart.

## Sources

- Campus patterns: `upstream/patterns/02-organisms/global/01-footer.hbs`, `01-molecules/navigation/nav-footer.hbs` (and `~no-title`), `01-molecules/components/10-site-credits.hbs`, `11-info-copyright.hbs`
- Sass: `services/package/styles/sass/4_component/` (`_footer.scss`, `_nav-footer.scss`, `_site-credits.scss`, `_uc-footer.scss`)
