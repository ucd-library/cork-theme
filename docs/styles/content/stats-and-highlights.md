# Stats and Highlights

Ways to make a number, a fact or a quote stand out. For a single statistic, start with a [factoid](#factoid); for a percentage, use [`cork-percentage-counter`](#percentage-counter); for a fact with more to say, use [`cork-flip-fact`](#flip-fact).

| Use | For |
| --- | --- |
| [Factoid](#factoid) | A big number and a label, with an image or icon |
| [Percentage counter](#percentage-counter) | A percentage, as a ring that fills up (`cork-percentage-counter`) |
| [Flip fact](#flip-fact) | A stat on a card that flips to tell more (`cork-flip-fact`) |
| [Circle ranking](#circle-ranking) | A ranking, as a number beside a round video |
| [Testimonial](#testimonial) | A quote, with a round photo, name and title |
| [Brand text box](#brand-text-box) | A short message on a block of brand color (`cork-brand-textbox`) |
| [Quick summary](#quick-summary) | A boxed list of key points, under a title bar |

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below, and import the elements you use (see each one's page).
- **In a Lit element's shadow DOM:** import the partial for each one you use, from `@ucd-lib/cork-theme/styles/js/4_component/`: `_factoid.css.js`, `_circle-ranking.css.js`, `_testimonial.css.js`, `_quick-summary.css.js`. The elements bring their own styles.
- **Icons:** a factoid can show an icon in place of its image. Campus uses a Font Awesome element, so it needs Font Awesome on the page: see [Icons](../../getting-started/icons.md).
- **Brand colors:** the factoid's icon, the circle ranking's arc and the three elements take a [category brand color](../utilities/category-brand.md) from a `category-brand--<name>` class.

## Factoid

A big number, with a label below it and an image above, as a link. On hover, the image and the text move apart.

```html preview
<div class="factoid">
  <a href="#" class="factoid__link">
    <div class="factoid__bracket-one"></div>
    <div class="factoid__bracket-wrapper">
      <div class="factoid__figure">
        <img src="https://library.ucdavis.edu/wp-content/uploads/2025/10/access_microform-reader_23-135x135.jpg" alt="" width="135" height="135" loading="lazy" />
      </div>
      <div class="factoid__body">
        <h2 class="factoid__big-text">96</h2>
        <h3 class="factoid__small-text">Wodehouse novels in the collection</h3>
      </div>
    </div>
    <div class="factoid__bracket-two"></div>
  </a>
</div>
```

**With an icon:** give the figure `factoid__icon` too, and put an icon in it, in place of the image. It's gold, or the factoid's brand color.

```html preview
<div class="factoid">
  <a href="#" class="factoid__link">
    <div class="factoid__bracket-one"></div>
    <div class="factoid__bracket-wrapper">
      <div class="factoid__figure factoid__icon">
        <span class="fas fa-atlas fa-2x"></span>
      </div>
      <div class="factoid__body">
        <h2 class="factoid__big-text">96</h2>
        <h3 class="factoid__small-text">Wodehouse novels in the collection</h3>
      </div>
    </div>
    <div class="factoid__bracket-two"></div>
  </a>
</div>
```

**Brackets:** add `factoid--brackets` to frame it between a pair of square brackets, in a pale tint of blue or the brand color. On hover, they move apart.

```html preview
<div class="factoid factoid--brackets">
  <a href="#" class="factoid__link">
    <div class="factoid__bracket-one"></div>
    <div class="factoid__bracket-wrapper">
      <div class="factoid__figure factoid__icon">
        <span class="fas fa-atlas fa-2x"></span>
      </div>
      <div class="factoid__body">
        <h2 class="factoid__big-text">96</h2>
        <h3 class="factoid__small-text">Wodehouse novels in the collection</h3>
      </div>
    </div>
    <div class="factoid__bracket-two"></div>
  </a>
</div>
```

The bracket `<div>`s are empty, and only show with `factoid--brackets`; keep them in either case. The factoid sizes its text to its container, so several fit side by side in [columns](../layout/containers-and-columns.md).

## Percentage counter

Use [`cork-percentage-counter`](../../reference/elements/cork-percentage-counter.md) rather than campus's markup: a ring that fills to the percentage, with the number counting up as it scrolls into view, and a title below. It takes a brand class for its color.

```html preview
<cork-percentage-counter percent="87">Of Wodehouse's novels are in the reading room</cork-percentage-counter>
```

## Flip fact

Use [`cork-flip-fact`](../../reference/elements/cork-flip-fact.md) rather than campus's markup: a square card with a stat and an icon on the front, which flips to show more on the back, by mouse, keyboard or screen reader.

```html preview
<cork-flip-fact stat="96" label="Wodehouse Novels" back-label="The Wodehouse Collection">
  <cork-icon icon="fas.book"></cork-icon>
  <p>From The Pothunters to Aunts Aren't Gentlemen, in <a href="#">the library catalog</a>.</p>
</cork-flip-fact>
```

## Circle ranking

A ranking, as a link: a round video in an open ring, with a large number in the ring's gap and a title below. On hover, the arc turns and the number moves.

```html preview
<a class="circle-ranking" href="#">
  <div class="circle-ranking__wrapper">
    <svg viewBox="0 0 31.83 31.83" class="circle-ranking__line" aria-hidden="true">
      <path class="circle-ranking__stroke" stroke-dasharray="80, 100" d="M15.91,0c8.79,0,15.92,7.13,15.92,15.92s-7.13,15.92-15.92,15.92h0C7.12,31.83,0,24.7,0,15.91,0,7.13,7.13,0,15.91,0"/>
    </svg>
    <div class="circle-ranking__media">
      <video
        class="circle-ranking__video"
        muted
        playsinline
        disablePictureInPicture
        preload="metadata"
        poster="https://library.ucdavis.edu/wp-content/uploads/2023/01/CometNeowise_WayneTilcock-s-2-768x768.jpg"
        loop
      >
      </video>
    </div>
    <div class="circle-ranking__number">1</div>
  </div>
  <div class="circle-ranking__title">Ranked 1st for Wodehouse First Editions</div>
</a>
```

- **The arc** draws itself when the page loads. Its length is the path's `stroke-dasharray`: `80, 100` draws 80% of the circle. It's light blue, or the link's brand color.
- **The video** isn't played by the stylesheet: it shows its `poster` until a script plays it, e.g. on hover. Add your video as a `<source>` inside `<video>`; the example has none, so it only shows its poster. Campus's demo has no script for this. If you add one, don't play it for users who prefer reduced motion.
- The ranking is at most 26rem wide, centered in its container.

## Testimonial

A quote, centered: a round photo, a name, a title, then the quote in italics over a large pale quote mark.

```html preview
<div class="testimonial">
  <div class="testimonial__image">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/09/Open-Educational-Resources-thumbnail-1000x1000.jpg" alt="" width="1000" height="1000" loading="lazy" />
  </div>
  <div class="testimonial__name">
    Bertie Wooster
  </div>
  <div class="testimonial__position-title">
    Member, the Drones Club
  </div>
  <div class="testimonial__quote">
    <p>I had a look at the reading room, and found it a spot where a fellow could read a Wodehouse in peace, with no aunts in sight.</p>
  </div>
</div>
```

Use a square photo: it's cropped to a circle. The quote mark is built into the stylesheet, so needs no image of your own. The text sizes itself to the testimonial's width.

## Brand text box

Use [`cork-brand-textbox`](../../reference/elements/cork-brand-textbox.md) rather than campus's markup: a short message on a block of blue, or a brand color, that can have a button to collapse it to a slim bar.

```html preview
<cork-brand-textbox collapsible button-label="Reading room notice">
  <p>The reading room is closed on Monday, while Jeeves reorganises the Wodehouse shelves.</p>
</cork-brand-textbox>
```

## Quick summary

A title bar over a bordered box, for a short list of key points, e.g. at the top of a long page.

```html preview
<div class="quick-summary">
  <h2 class="quick-summary__title">Quick Summary</h2>
  <div class="quick-summary__body">
    <ul class="list--arrow">
        <li>The reading room is open weekdays, 9 to 5</li>
        <li>Bring a photo ID to request Wodehouse first editions</li>
    </ul>
  </div>
</div>
```

The list uses the arrow style from [Lists](lists.md).

## Classes

| Class | On | Does |
| --- | --- | --- |
| `factoid`, with `__link`, `__bracket-one`, `__bracket-wrapper`, `__figure`, `__body`, `__big-text`, `__small-text`, `__bracket-two` | `<div>` | A factoid |
| `factoid__icon` | with `factoid__figure` | Shows an icon in place of an image |
| `factoid--brackets` | the factoid | Frames it in square brackets |
| `circle-ranking`, with `__wrapper`, `__line`, `__stroke`, `__media`, `__video`, `__number`, `__title` | `<a>` | A circle ranking |
| `testimonial`, with `__image`, `__name`, `__position-title`, `__quote` | `<div>` | A testimonial |
| `quick-summary`, with `__title`, `__body` | `<div>` | A quick summary |
| `category-brand--<name>` | a factoid or circle ranking | Uses that [brand color](../utilities/category-brand.md) |

## Accessibility

- **Whole-block links:** a factoid or circle ranking is one link, so its number and label are read as the link's name. Make them read well together, e.g. "96 Wodehouse novels in the collection".
- **Headings:** campus puts the factoid's number in an `<h2>` and its label in an `<h3>`. Use the levels that fit your page's outline, keeping the classes, or plain `<div>`s if they shouldn't be headings.
- **Images:** a factoid's image or a testimonial's photo beside a name says nothing the text doesn't, so give it an empty `alt=""`. Icons are decorative: Font Awesome's SVG+JS hides them from screen readers.
- **The circle ranking's arc** is decoration: hide its `<svg>` with `aria-hidden="true"`, as above. Campus gives it a `<title>`, which screen readers would read as part of the link.
- **Moving content:** a circle ranking's video should be muted, have no sound to miss, and not play for users who prefer reduced motion.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/components/` (`25-factoid.hbs` and its `~icon` and `~brackets` variants, `29-circle-ranking.hbs`, `28-testimonial.hbs`, `22-quick-summary.hbs`, and, replaced by elements, `20-brand-textbox.hbs`, `28-flip-fact.hbs`, `29-percentage-counter.hbs`)
- Sass: `services/package/styles/sass/4_component/` (`_factoid.scss`, `_circle-ranking.scss`, `_testimonial.scss`, `_quick-summary.scss`)
