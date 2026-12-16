# Hero Banners

A wide image across the top of a page, with a title, a short summary and buttons over it. Use one at most per page, usually on a landing page; start with the [standard hero banner](#hero-banner).

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial: `@ucd-lib/cork-theme/styles/js/4_component/_hero-banner.css.js`.
- **Full width:** a hero banner fills its container's width. For one that runs edge to edge, put it outside the page's content container: see [Containers and Columns](../layout/containers-and-columns.md).
- **The video button** needs a script of your own to open the video (see [Video button](#video-button)).

## Hero banner

The image fills the banner, and the text sits over it, in white with a dark shadow, at the left. The text grows with the screen.

```html preview
<section class="hero-banner">
  <div class="hero-banner__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/02/Marmion_blog_b-2000x760.jpg" alt="" width="2000" height="770" loading="lazy" />
  </div>
  <div class="hero-banner__body">
    <div class="hero-banner__title">Summer Lightning</div>
    <div class="hero-banner__summary">
      <p>An exhibit of Wodehouse first editions and letters, in the Special Collections reading room through June.</p>
    </div>
    <div class="hero-banner__button-group">
      <a href="#" class="hero-banner__button">Plan a Visit</a>
    </div>
  </div>
</section>
```

The buttons are campus's primary [button](buttons.md), in gold. The summary and buttons are optional.

## Sizes

The banner's height is set by its image: campus uses three proportions.

| Image | Gives |
| --- | --- |
| 2000 by 770 | The standard banner |
| 2000 by 1125 (16:9) | A large banner, for a homepage |
| 2000 by 460 | A small banner, like a title bar |

If the text is taller than the image, e.g. on a phone, the banner grows to fit it, and the image is cropped to fill it.

```html preview
<section class="hero-banner">
  <div class="hero-banner__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2026/09/arch_specol_owci-hero_01-2000x462.jpg" alt="" width="2000" height="460" loading="lazy" />
  </div>
  <div class="hero-banner__body">
    <div class="hero-banner__title">Right Ho, Jeeves</div>
    <div class="hero-banner__summary">
      <p>The book club's spring read.</p>
    </div>
  </div>
</section>
```

## Alignment and color

Add `hero-banner--align-center` or `hero-banner--align-right` to center the text, or set it at the right. Add `hero-banner--brand-primary` for an Aggie Blue title, or `hero-banner--brand-secondary` for a gold one, both without the shadow. Choose an image that the title stands out against.

```html preview
<section class="hero-banner hero-banner--align-center hero-banner--brand-primary">
  <div class="hero-banner__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/asc-historyofmedandvetmed1-scaled-e1658877103995-2000x759.jpg" alt="" width="2000" height="770" loading="lazy" />
  </div>
  <div class="hero-banner__body">
    <div class="hero-banner__title">Leave It to Psmith</div>
    <div class="hero-banner__summary">
      <p>Wodehouse's 1923 caper, newly digitized from the library's first edition.</p>
    </div>
    <div class="hero-banner__button-group">
      <a href="#" class="hero-banner__button">Read It Online</a>
    </div>
  </div>
</section>
```

## Image only

Add `hero-banner--image-only` to hide the text and show just the image. The text stays in the markup, but is hidden from everyone, screen readers included.

```html preview
<section class="hero-banner hero-banner--image-only">
  <div class="hero-banner__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/asc-pmsi-2000x761.jpg" alt="Pamphlets from the Political Movements and Social Issues collection" width="2000" height="770" loading="lazy" />
  </div>
  <div class="hero-banner__body">
    <div class="hero-banner__title">Blandings Castle</div>
  </div>
</section>
```

## Image effects

Add one of these to the banner:

- `hero-banner--darken` darkens the image by 25%, so white text reads more clearly on a light image. To change how much, set `--hero-banner-darken` on the banner, e.g. `style="--hero-banner-darken: 40"`.
- `hero-banner--sepia-fade` shows the image in sepia, then fades it to full color over 10 seconds.
- `hero-banner--rainbow` tints the image sepia and cycles it through every hue, endlessly.

```html preview
<section class="hero-banner hero-banner--darken">
  <div class="hero-banner__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/02/AmericanRiverFullUnder2mb-2000x761.jpg" alt="" width="2000" height="770" loading="lazy" />
  </div>
  <div class="hero-banner__body">
    <div class="hero-banner__title">The Drones Club Archive</div>
    <div class="hero-banner__summary">
      <p>Menus, minutes and a great many bread rolls.</p>
    </div>
  </div>
</section>
```

## Video button

Campus's banner can have a Play Video button, which opens a YouTube video below the banner. Campus's demo adds `hero-banner--round-buttons`, which rounds the buttons' ends by their height: like the [button's `btn--round`](buttons.md#sizes-and-shapes), it only looks different when a button's text wraps.

```html preview
<section class="hero-banner hero-banner--round-buttons">
  <div class="hero-banner__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/02/Marmion_blog_b-2000x760.jpg" alt="" width="2000" height="770" loading="lazy" />
  </div>
  <div class="hero-banner__body">
    <div class="hero-banner__title">A Tour of Special Collections</div>
    <div class="hero-banner__summary">
      <p>From the Wodehouse first editions to the Blandings estate records.</p>
    </div>
    <div class="hero-banner__button-group">
      <button class="hero-banner__button hero-banner__video-play">Play Video</button>
      <a href="#" class="hero-banner__button">Book a Visit</a>
    </div>
  </div>
  <div class="hero-banner__video-popup u-hidden">
    <iframe width="560" height="315" data-src="https://www.youtube.com/embed/PAwB_t_iM7U" frameborder="0" allowfullscreen loading="lazy" title="A tour of Special Collections"></iframe>
  </div>
</section>
```

The stylesheet only lays it out: the video stays hidden (`u-hidden`), and its iframe has its address in `data-src`, so it doesn't load. cork-theme has no script to open it, so write your own: on the button's click, copy `data-src` to `src` and remove `u-hidden`. Or open the video in a [`cork-modal`](../../reference/elements/cork-modal.md) instead.

## Priority links under a banner

Campus's homepage follows the hero banner with a row of [priority links](links-and-promos.md#priority-links). Add `priority-links--boxed-offset` to them to pull them up over the banner's lower edge, in a box with a shadow.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `hero-banner`, with `__image`, `__body`, `__title`, `__summary`, `__button-group`, `__button` | `<section>` | A hero banner |
| `hero-banner--align-center`, `hero-banner--align-right` | the banner | Centers the text, or sets it at the right |
| `hero-banner--brand-primary`, `hero-banner--brand-secondary` | the banner | An Aggie Blue or gold title, without the shadow |
| `hero-banner--image-only` | the banner | Hides the text |
| `hero-banner--darken` | the banner | Darkens the image (by `--hero-banner-darken`, default 25) |
| `hero-banner--sepia-fade` | the banner | Fades the image from sepia to color |
| `hero-banner--rainbow` | the banner | Cycles the image through every hue |
| `hero-banner--round-buttons` | the banner | Buttons' ends rounded by their height (differs only when the text wraps) |
| `hero-banner__video-play` | with `hero-banner__button` | The Play Video button |
| `hero-banner__video-popup` | `<div>` around an iframe, after the body | The video, at 16:9 on black |

## Accessibility

- **Images:** the image is usually a backdrop, so give it an empty `alt=""`. With `hero-banner--image-only`, the image is the content, so describe it.
- **A heading:** campus's title is a `<div>`. If it's the page's main title, add `role="heading" aria-level="1"` to it. An `<h1>` with the class takes the heading's own color and margin, so it doesn't look the same.
- **Contrast:** the white text needs a dark enough image behind it. Use `hero-banner--darken` on a light or busy image, and check the contrast.
- **Motion:** `hero-banner--rainbow` and `hero-banner--sepia-fade` animate the image. Avoid them, or turn them off for users who prefer reduced motion.
- **The video button** should be a `<button>`, as above. Give the iframe a `title` naming the video.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/hero-banners/` (`01-hero-banner.hbs` to `07-hero-banner-small.hbs`), and their images, `00-atoms/images/11-hero.hbs`, `11-hero-large.hbs` and `15-title-banner.hbs`
- Sass: `services/package/styles/sass/4_component/_hero-banner.scss`
