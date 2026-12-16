# Links and Promos

Links that draw the eye, and blocks that promote a page or a service. For a short list of important links, start with [focal links](#focal-link), or a row of [priority links](#priority-links). For a single promotion, use a [marketing highlight](#marketing-highlight) or a [tile link](#tile-link).

| Use | For |
| --- | --- |
| [Focal link](#focal-link) | A call to action: a small image or icon beside bold text |
| [Media link](#media-link) | A link in body text, with a thumbnail, title and summary |
| [Vertical link](#vertical-link) | An image or icon above a short title |
| [Priority links](#priority-links) | A row of vertical links in circles, e.g. under a hero banner |
| [Marketing highlight](#marketing-highlight) | A promotion: image, badge, title, description and button |
| [Marketing highlight horizontal](#marketing-highlight-horizontal) | A wide image with its title in a bar |
| [Tile link](#tile-link) | An image tile with its title over it, and more on hover |
| [Focus box](#focus-box) | A wide image, a title bar and a short text, not a link |
| [Alignable promo](#alignable-promo) | Image, two-line title, text and two buttons, which fits any column |
| [Feature block](#feature-block) | An Aggie Blue box with an image or video, for body text |
| [Image banner](#image-banner) | A wide linked image |

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial for each one you use, from `@ucd-lib/cork-theme/styles/js/4_component/`: `_focal-link.css.js`, `_media-link.css.js`, `_vertical-link.css.js`, `_priority-links.css.js`, `_marketing-highlight.css.js`, `_marketing-highlight-horizontal.css.js`, `_tile-link.css.js`, `_focus-box.css.js`, `_alignable-promo.css.js`, `_wysiwyg-feature-block.css.js`, `_image-banner.css.js`. The alignable promo and feature block also use the [button](buttons.md) styles (`2_base_class/_buttons.css.js`).
- **Icons:** the focal link and vertical link can show an icon in place of an image. Campus uses a Font Awesome `<i>` element, so it needs Font Awesome on the page: see [Icons](../../getting-started/icons.md).
- **Brand colors:** most of these take a [category brand color](../utilities/category-brand.md) from a `category-brand--<name>` class on the outer element, in place of their default blue.

## Focal link

A call to action, as a row: a small image or icon, then bold text. The background tints on hover. Stack several for a list of links.

```html preview
<a href="#" class="focal-link">
  <div class="focal-link__figure">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2023/01/CometNeowise_WayneTilcock-s-2-135x135.jpg" alt="" width="63" height="63" loading="lazy" />
  </div>
  <div class="focal-link__body">
    <strong>Request Leave It to Psmith from storage</strong>
  </div>
</a>
```

The image is shown 4rem (64px) wide: use a square one about that size.

**With an icon:** give the figure `focal-link__icon` too, and put an icon in it. It's shown white in a blue circle, or in the link's brand color:

```html preview
<a href="#" class="focal-link category-brand--redwood">
  <div class="focal-link__figure focal-link__icon">
    <i class="fas fa-atlas fa-2x"></i>
  </div>
  <div class="focal-link__body">
    <strong>Find Blandings Castle on the map</strong>
  </div>
</a>
```

Add `focal-link--rev` to put the image or icon after the text.

## Media link

Like a focal link, with a thumbnail, a title and a short summary. Campus made it for links in body text, e.g. to a document or a video.

```html preview
<a href="#" class="media-link">
  <div class="media-link__figure">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2025/11/chachat-1_4-01-135x135.jpg" alt="" width="135" height="135" loading="lazy" />
  </div>
  <div class="media-link__body">
    <h3 class="media-link__title">Wodehouse on the wireless</h3>
    <p>Recordings of the 1930s radio plays, from Right Ho, Jeeves to Summer Lightning.</p>
  </div>
</a>
```

The thumbnail takes up to a quarter of the link's width. Inside an element with `category-brand__background`, its text takes the background's contrast color.

## Vertical link

An image or icon centered above a short title in bold capitals. The image grows a little on hover.

```html preview
<a href="#" class="vertical-link">
  <div class="vertical-link__figure">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2023/05/ChineseCookbook_1991_CoverThumb-135x135.jpg" alt="" class="vertical-link__image" width="135" height="135" loading="lazy" />
  </div>
  <div class="vertical-link__title">
    Browse the Wodehouse Collection
  </div>
</a>
```

For an icon, put it in the figure with `vertical-link__image`. It's shown in the link's brand color, or blue:

```html preview
<a href="#" class="vertical-link">
  <div class="vertical-link__figure">
    <i class="vertical-link__image fas fa-expand-arrows-alt fa-3x"></i>
  </div>
  <div class="vertical-link__title">
    Browse the Wodehouse Collection
  </div>
</a>
```

### Circle

Add `vertical-link--circle` to set the image or icon in a gray circle. On hover, the circle fills with the brand color, the icon turns white, and a ring appears around it.

```html preview
<a href="#" class="vertical-link vertical-link--circle">
  <div class="vertical-link__figure">
    <i class="vertical-link__image fas fa-expand-arrows-alt fa-3x"></i>
  </div>
  <div class="vertical-link__title">
    Browse the Wodehouse Collection
  </div>
</a>
```

### Tilted circle

Add `vertical-link--tilt-circle` for a white icon in a filled circle, Aggie Blue or the brand color, which tilts on hover. The title is larger, not in capitals, with a short rule below it.

```html preview
<a href="#" class="vertical-link vertical-link--tilt-circle">
  <div class="vertical-link__figure">
    <i class="vertical-link__image fas fa-heart-pulse fa-3x"></i>
  </div>
  <div class="vertical-link__title">
    Health Sciences Library
  </div>
</a>
```

## Priority links

A row of vertical links, each in a `priority-links__item`, on a white band. Campus gives each a circle and its own brand color. They share the row equally, and wrap on narrow screens.

```html preview
<div class="priority-links">
  <div class="priority-links__item">
    <a href="#" class="vertical-link vertical-link--circle category-brand--tahoe">
      <div class="vertical-link__figure">
        <i class="vertical-link__image fas fa-atlas fa-3x"></i>
      </div>
      <div class="vertical-link__title">
        Find a Book
      </div>
    </a>
  </div>
  <div class="priority-links__item">
    <a href="#" class="vertical-link vertical-link--circle category-brand--sage">
      <div class="vertical-link__figure">
        <i class="vertical-link__image fas fa-graduation-cap fa-3x"></i>
      </div>
      <div class="vertical-link__title">
        Research Help
      </div>
    </a>
  </div>
  <div class="priority-links__item">
    <a href="#" class="vertical-link vertical-link--circle category-brand--redwood">
      <div class="vertical-link__figure">
        <i class="vertical-link__image fas fa-dollar-sign fa-3x"></i>
      </div>
      <div class="vertical-link__title">
        Pay a Fine
      </div>
    </a>
  </div>
  <div class="priority-links__item">
    <a href="#" class="vertical-link vertical-link--circle category-brand--strawberry">
      <div class="vertical-link__figure">
        <i class="vertical-link__image fas fa-calendar-alt fa-3x"></i>
      </div>
      <div class="vertical-link__title">
        Book a Room
      </div>
    </a>
  </div>
</div>
```

Add `priority-links--boxed-offset` to give the band a shadow and pull it up over the bottom of what's above it, e.g. a [hero banner](hero-banners.md).

## Marketing highlight

A promotion, as one link: a 4:3 image with a badge across its corner, then a title, a description and a button. On hover, the image zooms and the badge slides.

```html preview
<a href="#" class="marketing-highlight">
  <div class="marketing-highlight__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2025/07/Circ-Desk-decorations_4x3-768x576.jpeg" alt="" width="640" height="480" loading="lazy" />
    <h3 class="marketing-highlight__type"><span>Exhibit</span></h3>
  </div>
  <div class="marketing-highlight__body">
    <h3 class="marketing-highlight__title">Summer Lightning at 100</h3>
    <div class="marketing-highlight__description">
      First editions, letters and the original typescript, on show in the reading room through June.
    </div>
    <span class="marketing-highlight__cta">Plan a Visit</span>
  </div>
</a>
```

The badge and button are Aggie Blue, or the link's brand color. The badge and description are optional.

**Featured:** add `marketing-highlight--featured` to set it in a padded box, a lighter blue or the brand color, with white text, a white badge and a white button.

```html preview
<a href="#" class="marketing-highlight marketing-highlight--featured">
  <div class="marketing-highlight__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2026/07/2026_Lang_Alumni_10th-anniversary-768x576.jpg" alt="" width="640" height="480" loading="lazy" />
    <h3 class="marketing-highlight__type"><span>Exhibit</span></h3>
  </div>
  <div class="marketing-highlight__body">
    <h3 class="marketing-highlight__title">Summer Lightning at 100</h3>
    <div class="marketing-highlight__description">
      First editions, letters and the original typescript, on show in the reading room through June.
    </div>
    <span class="marketing-highlight__cta">Plan a Visit</span>
  </div>
</a>
```

## Marketing highlight horizontal

A link with a wide 16:9 image, and its title in a blue bar below it (or the brand color).

```html preview
<a href="#" class="marketing-highlight-horizontal">
  <div class="marketing-highlight-horizontal__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2024/11/aatc_refresh_math_16x9-1536x864.jpg" alt="" width="1280" height="720" loading="lazy" />
  </div>
  <div class="marketing-highlight-horizontal__body">
    <h3 class="marketing-highlight-horizontal__title">A Week at Blandings Castle</h3>
  </div>
</a>
```

**Overlay:** add `marketing-highlight-horizontal--overlay` to put the title over the image's lower left, in white capitals beside a gold bar (or the brand color). When the link is 350px wide or less, the title sits below the image instead, in blue.

```html preview
<a href="#" class="marketing-highlight-horizontal marketing-highlight-horizontal--overlay">
  <div class="marketing-highlight-horizontal__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2025/11/fleetfield_photos_08-1536x862.jpg" alt="" width="1280" height="720" loading="lazy" />
  </div>
  <div class="marketing-highlight-horizontal__body">
    <h3 class="marketing-highlight-horizontal__title">A Week at Blandings Castle</h3>
  </div>
</a>
```

## Tile link

A square image with rounded corners, its title over the middle, and a blue band across one corner. On hover, the band fills the tile, the title moves up, and the description and an arrow appear. On a touch screen, which can't hover, the arrow shows and the description doesn't.

```html preview
<a href="#" class="tile-link">
  <div class="tile-link__body">
    <div class="tile-link__title">
      <h3 class="tile-link__title-heading">The Drones Club Archive</h3>
    </div>
    <div class="tile-link__description">
      <p>Menus, minutes and a great many bread rolls, from 1920 to 1975.</p>
    </div>
  </div>
  <div class="tile-link__indicator">
    <svg aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <path d="M504 256C504 119 393 8 256 8S8 119 8 256s111 248 248 248 248-111 248-248zm-448 0c0-110.5 89.5-200 200-200s200 89.5 200 200-89.5 200-200 200S56 366.5 56 256zm72 20v-40c0-6.6 5.4-12 12-12h116v-67c0-10.7 12.9-16 20.5-8.5l99 99c4.7 4.7 4.7 12.3 0 17l-99 99c-7.6 7.6-20.5 2.2-20.5-8.5v-67H140c-6.6 0-12-5.4-12-12z"></path>
    </svg>
  </div>
  <div class="o-filtered-image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2023/01/CometNeowise_WayneTilcock-s-2-768x768.jpg" alt="" width="382" height="382" loading="lazy" />
  </div>
  <div class="tile-link__overlay"></div>
</a>
```

The arrow is the inline `<svg>`, so no icon library is needed. The band takes the link's brand color. To darken a busy image so the title reads better, add `o-filtered-image--darken` to the link.

**Portrait:** add `tile-link--portrait` for a tall 9:16 tile with square corners, and the title and description always showing, at the lower left. Use a portrait image, e.g. 900 by 1600.

```html preview
<a href="#" class="tile-link tile-link--portrait">
  <div class="tile-link__body">
    <div class="tile-link__title">
      <h3 class="tile-link__title-heading">The Drones Club Archive</h3>
    </div>
    <div class="tile-link__description">
      <p>Menus, minutes and a great many bread rolls, from 1920 to 1975.</p>
    </div>
  </div>
  <div class="tile-link__indicator">
    <svg aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <path d="M504 256C504 119 393 8 256 8S8 119 8 256s111 248 248 248 248-111 248-248zm-448 0c0-110.5 89.5-200 200-200s200 89.5 200 200-89.5 200-200 200S56 366.5 56 256zm72 20v-40c0-6.6 5.4-12 12-12h116v-67c0-10.7 12.9-16 20.5-8.5l99 99c4.7 4.7 4.7 12.3 0 17l-99 99c-7.6 7.6-20.5 2.2-20.5-8.5v-67H140c-6.6 0-12-5.4-12-12z"></path>
    </svg>
  </div>
  <div class="o-filtered-image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8183b-1000x1750.jpg" alt="" width="900" height="1600" loading="lazy" />
  </div>
  <div class="tile-link__overlay"></div>
</a>
```

A tile fills its container's width, so set it in a [column](../layout/containers-and-columns.md) or a grid.

## Focus box

A wide image, a title in an Aggie Blue bar, and a short text on a light tint of the same blue. It isn't a link: put links in its text.

```html preview
<div class="focus-box">
  <div class="focus-box__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/02/wolfskill-1000x380.jpg" alt="" width="1000" height="380" loading="lazy" />
  </div>
  <h3 class="focus-box__title">Research Consultations</h3>
  <div class="focus-box__body category-brand__background--lighten">
    Book an hour with a librarian, whether it's Wodehouse's letters or the <a href="#">estate records of Blandings</a>.
  </div>
</div>
```

Add a brand class to the `focus-box` to change the bar, and the tint, to that color.

## Alignable promo

A promotion with an image, a two-line title, a short text and two buttons. It sizes itself to its container, not the screen, so it fits a full-width band or a narrow column alike. By default it's centered, with the image above.

```html preview
<div class="alignable-promo">
  <div class="alignable-promo__wrapper">
    <div class="alignable-promo__figure">
      <img src="https://library.ucdavis.edu/wp-content/uploads/2025/09/Varied-special-collections-materials_4x3-768x576.jpg" alt="" width="640" height="480" loading="lazy" />
    </div>
    <div class="alignable-promo__body">
      <h2 class="alignable-promo__title"><span class="alignable-promo__line1">Leave It</span><span
        class="alignable-promo__line2">to Psmith</span></h2>
      <div class="alignable-promo__text">
        <p>The library's book club reads Wodehouse's 1923 caper this spring. Copies are waiting at the circulation desk.</p>
      </div>
      <div class="alignable-promo__buttons">
        <a href="#" class="btn btn--primary btn--round">Join the Club</a>
        <a href="#" class="btn btn--invert btn--round">Borrow a Copy</a>
      </div>
    </div>
  </div>
</div>
```

The title's first line is a lighter blue and its second Aggie Blue, and it grows with the container. The buttons are campus's primary and invert [buttons](buttons.md#styles).

**Side by side:** add `alignable-promo--left` or `alignable-promo--right`. When its container is wider than 400px, the image and the text sit side by side, with the image on the left or the right, and the text aligned towards it. In a narrower container, it's stacked as above.

```html preview
<div class="alignable-promo alignable-promo--left">
  <div class="alignable-promo__wrapper">
    <div class="alignable-promo__figure">
      <img src="https://library.ucdavis.edu/wp-content/uploads/2026/04/image6-scaled-1-768x574.jpg" alt="" width="640" height="480" loading="lazy" />
    </div>
    <div class="alignable-promo__body">
      <h2 class="alignable-promo__title"><span class="alignable-promo__line1">Leave It</span><span
        class="alignable-promo__line2">to Psmith</span></h2>
      <div class="alignable-promo__text">
        <p>The library's book club reads Wodehouse's 1923 caper this spring. Copies are waiting at the circulation desk.</p>
      </div>
      <div class="alignable-promo__buttons">
        <a href="#" class="btn btn--primary btn--round">Join the Club</a>
        <a href="#" class="btn btn--invert btn--round">Borrow a Copy</a>
      </div>
    </div>
  </div>
</div>
```

With a brand class on the promo, both lines of the title and both buttons take the brand color.

## Feature block

An Aggie Blue box for body text: an image with a caption, then a title, text and a button. Campus made it for its WYSIWYG editor.

```html preview
<section class="wysiwyg-feature-block">
  <div class="wysiwyg-feature-block__figure">
    <figure>
      <img src="https://library.ucdavis.edu/wp-content/uploads/2026/06/ArtScapes_16x9-1536x864.jpg" alt="" width="1280" height="720" loading="lazy" />
      <figcaption>The reading room, where Psmith would have felt at home</figcaption>
    </figure>
  </div>
  <h3 class="wysiwyg-feature-block__title">Visit Special Collections</h3>
  <div class="wysiwyg-feature-block__body">
    <p>Read Wodehouse's letters and typescripts, by appointment, in the <a href="#">reading room</a>.</p><p><button class="btn btn--primary">Book a Visit</button></p>
  </div>
</section>
```

For a video in place of the image, put a [responsive iframe](media.md#embedded-video) in the `<figure>`:

```html
<figure>
  <div class="responsive-iframe responsive-iframe--16x9">
    <iframe src="https://www.youtube.com/embed/nZZDAzErkIU" width="853" height="480" frameborder="0" allowfullscreen title="A tour of Special Collections" loading="lazy"></iframe>
  </div>
  <figcaption>A tour of Special Collections</figcaption>
</figure>
```

## Image banner

A wide image, as a link, that fills its container's width. Use one about 2000 by 460.

```html preview
<section class="image-banner">
  <a href="#">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2023/09/13X3-ASC-WinePams-2.jpg" alt="Summer Lightning: an exhibit, through June" width="2000" height="460" loading="lazy" />
  </a>
</section>
```

## Image sizes

The sizes campus uses for each component's image. The CSS scales images to fit, so use these proportions.

| Component | Image |
| --- | --- |
| Focal link | Square, 63 by 63 |
| Media link, vertical link | Square, 135 by 135 |
| Marketing highlight, alignable promo | 4:3, 640 by 480 |
| Marketing highlight horizontal, feature block | 16:9, 1280 by 720 |
| Tile link | Square, 382 by 382; portrait 9:16, 900 by 1600 |
| Focus box | 1000 by 380 |
| Image banner | 2000 by 460 |

Campus's square tile (1000 by 1000) and rectangle tile (350 by 512) images are for the [photo card](cards-and-teasers.md#photo-card).

## Classes

| Class | On | Does |
| --- | --- | --- |
| `focal-link`, with `__figure`, `__body` | `<a>` | A focal link |
| `focal-link__icon` | with `focal-link__figure` | Shows an icon in a circle, in place of an image |
| `focal-link--rev` | the focal link | Image or icon after the text |
| `media-link`, with `__figure`, `__body`, `__title` | `<a>` | A media link |
| `vertical-link`, with `__figure`, `__image`, `__title` | `<a>` | A vertical link |
| `vertical-link--circle` | the vertical link | Sets the image in a circle, which fills on hover |
| `vertical-link--tilt-circle` | the vertical link | A white icon in a filled circle, which tilts on hover |
| `priority-links`, with `__item` | `<div>` around vertical links | A row of links on a white band |
| `priority-links--boxed-offset` | the priority links | Adds a shadow, and pulls it up over what's above |
| `marketing-highlight`, with `__image`, `__type`, `__body`, `__title`, `__description`, `__cta` | `<a>` | A marketing highlight |
| `marketing-highlight--featured` | the marketing highlight | Sets it in a colored box, with white text |
| `marketing-highlight-horizontal`, with `__image`, `__body`, `__title` | `<a>` | A marketing highlight with its title in a bar |
| `marketing-highlight-horizontal--overlay` | the marketing highlight horizontal | Title over the image, when there's room |
| `tile-link`, with `__body`, `__title`, `__title-heading`, `__description`, `__indicator`, `__overlay` | `<a>` | A square tile link |
| `tile-link--portrait` | the tile link | A tall tile, with its text always showing |
| `o-filtered-image` | `<div>` around the tile's image | Lets the image be darkened |
| `o-filtered-image--darken` | the tile link | Darkens its image |
| `focus-box`, with `__image`, `__title`, `__body` | `<div>` | A focus box |
| `alignable-promo`, with `__wrapper`, `__figure`, `__body`, `__title`, `__line1`, `__line2`, `__text`, `__buttons` | `<div>` | An alignable promo |
| `alignable-promo--left`, `alignable-promo--right` | the alignable promo | Image and text side by side, with the image on that side |
| `wysiwyg-feature-block`, with `__figure`, `__title`, `__body` | `<section>` | A feature block |
| `image-banner` | `<section>` around a linked image | A full-width image banner |
| `category-brand--<name>` | most of the above | Uses that [brand color](../utilities/category-brand.md) |

## Accessibility

- **Whole-block links:** a focal link, media link, vertical link, marketing highlight or tile link is one link, so everything in it is read as the link's name. Keep its text short, and give its image an empty `alt=""` unless the image says something the text doesn't.
- **An image banner** is a link with only an image, so its `alt` is the link's name: describe where it goes.
- **Icons** in these links are decorative: the title names the link. Font Awesome's SVG+JS hides them from screen readers; with cork-icon, leave out `label`.
- **Headings:** campus uses `<h3>` for titles (and `<h2>` for the alignable promo). Use the level that fits your page's outline, keeping the classes.
- **Hover-only content:** a tile link's description shows only on hover, so don't put anything there that a keyboard or touch screen user needs. The portrait tile always shows it.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/components/` (`05-focal-link`, `06-vertical-link`, `08-marketing-highlight`, `09-marketing-highlight-horizontal`, `14-focus-box`, `21-image-banner`, `23-alignable-promo`, `24-tile-link`, and their variants), `01-molecules/wysiwyg-widgets/00-feature-block.hbs` and `02-media-link.hbs`, `02-organisms/sections/07-priority-links.hbs`, `02-organisms/container-queries/00-alignable-promo-in-layout.hbs`, and their images in `00-atoms/images/` (`10-focal-link`, `14-focus`, `19-tile-link`, `19-tile-link-portrait`, `20-square-tile`, `21-rectangle-tile`)
- Sass: `services/package/styles/sass/4_component/` (`_focal-link.scss`, `_media-link.scss`, `_vertical-link.scss`, `_priority-links.scss`, `_marketing-highlight.scss`, `_marketing-highlight-horizontal.scss`, `_tile-link.scss`, `_focus-box.scss`, `_alignable-promo.scss`, `_wysiwyg-feature-block.scss`, `_image-banner.scss`), `3_objects/_o-filtered-image.scss`
