# Cards and Teasers

Ways to show content items, such as articles, events and people, in a list, or to feature one. Campus calls most of these "view modes" (`vm-`): the same item shown at different sizes.

| Use | For |
| --- | --- |
| [Listing](#listing) | A compact list: thumbnail, title and date |
| [Teaser](#teaser) | A list with more: summary, byline, categories, or contact details |
| [Card](#card) | A person, with photo, title and a button |
| [Content card](#content-card) | A topic or program, with a badge and a call to action |
| [Featured](#featured) | One item, with a large image above its title |
| [Spotlight](#spotlight) | One item, as a large number or word over an image |
| [Poster](#poster) | One item, as an image with its text over it |
| [Photo card](#photo-card) | A link with a round or oval photo |

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial for each one you use, from `@ucd-lib/cork-theme/styles/js/4_component/`: `_vm-listing.css.js`, `_vm-teaser.css.js`, `_vm-card.css.js`, `_content-card.css.js`, `_vm-featured.css.js`, `_vm-spotlight.css.js`, `_vm-poster.css.js` (and `_poster-list.css.js`), `_photo-card.css.js`.
- **The small icons** in teasers and listings (`icon icon--location` and so on) are drawn by the global stylesheet: no Font Awesome needed. The content card's badge and button do need Font Awesome (see [Content card](#content-card)).

## Listing

A compact row: a square thumbnail, a linked title and a date. For lists of articles, events or people.

```html preview
<div class="vm-listing">
  <div class="vm-listing__figure">
    <a href="#"><img src="https://library.ucdavis.edu/wp-content/uploads/2025/08/20250304-weathering-books-square-135x135.jpg" alt="" width="135" height="135" loading="lazy"></a>
  </div>
  <div class="vm-listing__body">
    <h3 class="vm-listing__title"><a href="#">Right Ho, Jeeves returns to the reading room</a></h3>
    <div class="vm-listing__submitted">February 10, 2026</div>
  </div>
</div>
```

- **An event** adds its place below the date: `<div class="icon icon--location">The Drones Club, London</div>`.
- **A person** puts their name in the title, and their department below it in place of the date.
- **A link to another site:** add `vm-listing__title--external` to the title, which adds an external-link icon.

## Teaser

A fuller list item: thumbnail, title and summary, with extra details for each kind of content.

```html preview
<article class="vm-teaser">
  <div class="vm-teaser__figure category">
    <a href="#"><img src="https://library.ucdavis.edu/wp-content/uploads/2025/12/ASC_P500_002-135x135.jpg" alt="" width="135" height="135" loading="lazy"></a>
  </div>
  <div class="vm-teaser__body">
    <h3 class="vm-teaser__title"><a href="#">Leave It to Psmith, newly digitized</a></h3>
    <ul class="vm-teaser__byline">
      <li><span class="byline">by Bertie Wooster</span></li>
      <li>February 10, 2026</li>
    </ul>
    <ul class="vm-teaser__categories">
      <li class="vm-teaser__cat-marker tahoe"><a href="#">Special Collections</a></li>
      <li class="vm-teaser__cat-marker quad"><a href="#">Digital Library</a></li>
    </ul>
    <div class="vm-teaser__summary">The 1923 first edition is now online, with its original dust jacket.</div>
  </div>
</article>
```

The byline and categories are for articles. Leave out what an item doesn't have.

- **Categories:** each marker's dot takes a [category brand color](../utilities/category-brand.md), from its brand name, e.g. `tahoe` or `quad`. The text is the ordinary link color.
- **An event** adds its contact details after the summary:

  ```html
  <ul class="vm-teaser__contact list--pipe text--smaller">
    <li><a class="icon icon--link icon--calendar" href="#">Feb 10, 2026 <span class="date-separator">@</span> <span class="date-time">01:20 pm</span></a></li>
    <li><a class="icon icon--link icon--map" href="#">View Map</a></li>
    <li><div class="icon icon--location">Blandings Castle, Shropshire</div></li>
    <li><a class="icon icon--link icon--view-more" href="#">Event Details</a></li>
  </ul>
  ```

- **A person** puts their position and unit under their name, then the same contact list (with `icon--phone`, `icon--envelope` and `icon--web`), their location and office hours:

  ```html
  <h3 class="vm-teaser__title"><a href="#">Reginald Jeeves</a></h3>
  <ul class="u-space-mb--small list--pipe">
    <li>Head Librarian</li>
    <li>Special Collections</li>
  </ul>
  ```

- **Featured:** add `vm-teaser--featured` to the `<article>` to set the teaser on a dark background, for one that should stand out in a list.
- **A link to another site:** add `vm-teaser__title--external` to the title.

## Card

A person, with a tall photo, their name, title and department, a summary and a button. Campus uses it for profiles.

```html preview
<section class="vm-card">
  <header class="vm-card__header">
    <div class="vm-card__figure">
      <a href="#"><img src="https://library.ucdavis.edu/wp-content/uploads/2023/01/CometNeowise_WayneTilcock-s-2-768x768.jpg" alt="" width="520" height="520" loading="lazy"></a>
    </div>
    <div class="vm-card__body">
      <h3 class="vm-card__title"><a href="#">Reginald Jeeves</a></h3>
      <div><strong>Head Librarian</strong></div>
      <div>Special Collections</div>
    </div>
  </header>
  <div class="vm-card__summary">Answers any question about the collections, usually before it's asked.</div>
  <footer class="vm-card__btn">
    <a href="#" class="btn btn--primary btn--sm">read more</a>
  </footer>
</section>
```

## Content card

A topic, such as a degree program or a service, with a pre-title, title and subtitle, a description, an optional badge, and a call to action.

```html preview
<section class="content-card">
  <div class="content-card__figure">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/24-hour-study-768x576.jpg" alt="" width="640" height="480" loading="lazy">
  </div>
  <div class="content-card__body">
    <div class="content-card__pre-title">Services</div>
    <div class="content-card__title">Research Consultations</div>
    <div class="content-card__subtitle">Special Collections</div>
    <div class="content-card__content">Book a session with a librarian, for help with any project.</div>
    <div class="content-card__badge">
      <span class="fa-solid fa-thumbs-up"></span>
      Popular
    </div>
    <footer class="content-card__cta">
      <a href="#" class="btn btn--icon btn--round-corners fa-solid fa-calendar">Book a Session</a>
    </footer>
  </div>
</section>
```

The badge's icon and campus's [icon button](buttons.md#campuss-icon-button) use Font Awesome classes, and the button's icon is drawn by CSS, so they need Font Awesome's webfont CSS on the page. Without it, use a `<cork-icon>` in the badge and a [cork-icon button](buttons.md#icon-buttons) for the call to action, or leave out the icons.

## Featured

One item, with a wide image above its title and subtitle.

```html preview
<section class="vm-featured">
  <img src="https://library.ucdavis.edu/wp-content/uploads/2026/06/ArtScapes_16x9-1536x864.jpg" alt="" width="1280" height="720" loading="lazy">
  <h2 class="vm-featured__title">Blandings Castle Archive</h2>
  <h3 class="vm-featured__subtitle">Letters, photographs and estate records, 1915 to 1975</h3>
</section>
```

## Spotlight

One item, as a link: a large callout, a number or a word, beside its title, over an image. On hover, an arrow slides in.

```html preview
<a href="#" class="vm-spotlight">
  <h3 class="vm-spotlight__body">
    <div class="vm-spotlight__callout">5</div>
    <div class="vm-spotlight__title">Wodehouse novels added this month</div>
  </h3>
  <div class="vm-spotlight__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2025/07/Bookshelves-near-Circ-Desk-2025-768x576.jpg" alt="" width="640" height="480" loading="lazy">
  </div>
</a>
```

Add `vm-spotlight--rev` to put the image on the other side.

## Poster

One item, as a link: a wide image with its title and text over it.

```html preview
<a href="#" class="vm-poster">
  <img src="https://library.ucdavis.edu/wp-content/uploads/2026/04/arch_specol_r66c_08-1536x862.jpg" alt="" width="1280" height="720" loading="lazy">
  <div class="vm-poster__body">
    <div class="vm-poster__body-text">
      <h2 class="vm-poster__title">Summer Lightning</h2>
      <p>An exhibit of first editions and letters, open through June.</p>
    </div>
  </div>
</a>
```

To lay out several, two to a row on wider screens, wrap them in `<section class="poster-list">`.

## Photo card

A link with a round photo in a ring of its brand color (Aggie Blue by default), an arrow that appears on hover, and a title below.

```html preview
<a href="#" class="photo-card">
  <div class="photo-card__image">
    <div class="photo-card__indicator">
      <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M35 0C54.3347 0 70 15.6653 70 35C70 54.3347 54.3347 70 35 70C15.6653 70 0 54.3347 0 35C0 15.6653 15.6653 0 35 0ZM30.9214 20.2661L41.5766 30.4839H15.8065C13.9294 30.4839 12.4194 31.994 12.4194 33.871V36.129C12.4194 38.0061 13.9294 39.5161 15.8065 39.5161H41.5766L30.9214 49.7339C29.5524 51.0464 29.5242 53.2339 30.8649 54.5746L32.4173 56.1129C33.7439 57.4395 35.8891 57.4395 37.2016 56.1129L55.9294 37.3992C57.256 36.0726 57.256 33.9274 55.9294 32.6149L37.2016 13.873C35.875 12.5464 33.7298 12.5464 32.4173 13.873L30.8649 15.4113C29.5242 16.7661 29.5524 18.9536 30.9214 20.2661Z" fill="white"/>
      </svg>
    </div>
    <img src="https://library.ucdavis.edu/wp-content/uploads/2025/11/chachat-1_4-05-1000x1000.jpg" alt="" width="1000" height="1000" loading="lazy">
  </div>
  <h3 class="photo-card__title">Visit the Drones Club Collection</h3>
</a>
```

Use a square image: it's cropped to a circle. For a tall oval instead, add `photo-card--oval`, with a portrait image (e.g. 350 by 512). To change the ring's color, add a [category brand class](../utilities/category-brand.md).

## Lists of items

Campus wraps lists of these in a `<section>`, e.g. `article-list` around listings, and `latest-news` or `event-list` around teasers. Those classes have no styles of their own: the items space themselves. Only `poster-list` lays its posters out (see [Poster](#poster)).

## Classes

| Class | On | Does |
| --- | --- | --- |
| `vm-listing`, with `__figure`, `__body`, `__title`, `__submitted` | `<div>` | A listing |
| `vm-listing__title--external` | the title | Adds an external-link icon |
| `vm-teaser`, with `__figure`, `__body`, `__title`, `__byline`, `__categories`, `__summary`, `__contact` | `<article>` | A teaser |
| `vm-teaser--featured` | the teaser | Sets it on a dark background |
| `vm-teaser__cat-marker` | a category `<li>` | A category, with a dot in its brand color |
| `vm-teaser__title--external` | the title | Adds an external-link icon |
| `vm-card`, with `__header`, `__figure`, `__body`, `__title`, `__summary`, `__btn` | `<section>` | A person card |
| `content-card`, with `__figure`, `__body`, `__pre-title`, `__title`, `__subtitle`, `__content`, `__badge`, `__cta` | `<section>` | A content card |
| `vm-featured`, with `__title`, `__subtitle` | `<section>` | A featured item |
| `vm-spotlight`, with `__body`, `__callout`, `__title`, `__image` | `<a>` | A spotlight |
| `vm-spotlight--rev` | the spotlight | Image on the other side |
| `vm-poster`, with `__body`, `__body-text`, `__title` | `<a>` | A poster |
| `poster-list` | `<section>` around posters | Two posters to a row |
| `photo-card`, with `__image`, `__indicator`, `__title` | `<a>` | A photo card |
| `photo-card--oval` | the photo card | A tall oval photo, rather than a circle |

## Accessibility

- **Headings:** campus uses `<h3>` for item titles (and `<h2>` for featured and poster titles). Use the level that fits your page's outline, keeping the classes.
- **Images:** a thumbnail next to a linked title says nothing the title doesn't, so give it an empty `alt=""`. Give an image real alt text only when it shows something the text doesn't.
- **Whole-card links:** a spotlight, poster or photo card is one link, so everything in it is read as the link's name. Keep its text short.
- **Repeated links:** in a listing or teaser, the thumbnail and the title link to the same place. Screen reader users hear both, which is campus's markup; to avoid it, leave the thumbnail unlinked.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/view-modes/` (listings, teasers, card, featured, spotlight, poster), `01-molecules/components/27-content-card.hbs`, `25-photo-card.hbs` (and `~oval`), `00-atoms/images/16-profile-image.hbs`, `02-organisms/sections/` (article, event and poster lists, latest news)
- Sass: `services/package/styles/sass/4_component/` (`_vm-listing.scss`, `_vm-teaser.scss`, `_vm-card.scss`, `_content-card.scss`, `_vm-featured.scss`, `_vm-spotlight.scss`, `_vm-poster.scss`, `_poster-list.scss`, `_photo-card.scss`)
