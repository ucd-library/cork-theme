# Homepage

A site's front page: a hero banner, then a stack of full-width sections of promos and links, each with its own background. Use it for an app's landing page, where people choose where to go next rather than read.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md) above, and the [footer](../navigation/footer.md), with [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md), below. The homepage has no breadcrumbs.
2. **Hero:** a [hero banner](../content/hero-banners.md), darkened, with its text on the left.
3. **Introduction:** an [alignable promo](../content/links-and-promos.md) without an image, in a [layout section](../layout/sections-and-backgrounds.md).
4. **Three ways in:** three [tile links](../content/links-and-promos.md), one per column.
5. **Quick links:** a section with a [background color and image](../layout/sections-and-backgrounds.md): [focal links](../content/links-and-promos.md) on the left, a heading, text and a [button](../content/buttons.md) on the right. The focal links' icons are Font Awesome classes, so need Font Awesome on the page.
6. **Resources:** a light gray section with a [centered underlined heading](../foundations/typography.md) and four [horizontal marketing highlights](../content/links-and-promos.md), two per column.
7. **Promos with images:** two [alignable promos](../content/links-and-promos.md), one with its image on the left (`alignable-promo--left`), one on the right (`alignable-promo--right`).
8. **Call to action:** a blue section with a background image filling its left half, and a heading, text and button in the right half.

## Layout

Each band is a `layout-section`: `l-container` keeps it to the page width, and `l-container--edge` with `l-gutter` runs its background edge to edge. Inside, `l-3col` and `l-2col` (with width modifiers like `l-3col--33-34-33` or `l-2col--33-67`) give the columns, which stack into one on screens narrower than 992px. The `u-space-*` classes set the space between bands. The example shows regions 2 to 6, with one item in each.

```html preview
<main class="l-main panel--nested">
  <section class="hero-banner hero-banner--darken hero-banner--align-left">
    <div class="hero-banner__image">
      <img src="https://library.ucdavis.edu/wp-content/uploads/2022/02/AmericanRiverFullUnder2mb-2000x761.jpg" alt="A historical map" width="2000" height="770" loading="lazy" />
    </div>
    <div class="hero-banner__body">
      <div class="hero-banner__title">Welcome to the Blandings Castle Library</div>
      <div class="hero-banner__button-group">
        <a href="#" class="hero-banner__button">Plan your visit</a>
      </div>
    </div>
  </section>

  <div class="layout-section l-container u-space-my--huge">
    <div class="l-1col">
      <div class="panel">
        <div class="alignable-promo ">
          <div class="alignable-promo__wrapper">
            <div class="alignable-promo__body">
              <h2 class="alignable-promo__title"><span class="alignable-promo__line1">Every Wodehouse first edition</span><span class="alignable-promo__line2">under one roof</span></h2>
              <div class="alignable-promo__text">
                <p>From Something Fresh to Sunset at Blandings, the castle's collection holds the whole saga, and Lord Emsworth's notes on pig-keeping.</p>
              </div>
              <div class="alignable-promo__buttons">
                <a href="#" class="btn btn--primary btn--round">Browse the collection</a>
                <a href="#" class="btn btn--invert  btn--round">Reading room hours</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="layout-section l-container u-space-py--huge">
    <div class="l-3col l-3col--33-34-33">
      <div class="l-first">
        <a href="#" class="tile-link category-brand--tahoe ">
          <div class="tile-link__body">
            <div class="tile-link__title"><h3 class="tile-link__title-heading">Borrow a book</h3></div>
            <div class="tile-link__description"><p></p></div>
          </div>
          <div class="tile-link__indicator">
            <svg aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M504 256C504 119 393 8 256 8S8 119 8 256s111 248 248 248 248-111 248-248zm-448 0c0-110.5 89.5-200 200-200s200 89.5 200 200-89.5 200-200 200S56 366.5 56 256zm72 20v-40c0-6.6 5.4-12 12-12h116v-67c0-10.7 12.9-16 20.5-8.5l99 99c4.7 4.7 4.7 12.3 0 17l-99 99c-7.6 7.6-20.5 2.2-20.5-8.5v-67H140c-6.6 0-12-5.4-12-12z"></path></svg>
          </div>
          <div class="o-filtered-image">
            <img src="https://library.ucdavis.edu/wp-content/uploads/2025/11/chachat-1_4-01-768x768.jpg" alt="" width="382" height="382" loading="lazy" />
          </div>
          <div class="tile-link__overlay"></div>
        </a>
      </div>
      <div class="l-second"><!-- a second tile link --></div>
      <div class="l-third"><!-- a third tile link --></div>
    </div>
  </div>

  <div class="layout-section l-container--edge layout-section__bg-image layout-section--pinot layout-section--force-contrast l-gutter u-space-pt--vast u-space-pb--huge u-space-mt--large"
    style="--layout-section-bg-url: url(https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8183b-1000x1750.jpg); --layout-section-bg-position: right bottom; --layout-section-bg-size: contain; min-height: 38rem; background-repeat: no-repeat;">
    <div class="l-2col l-2col--33-67">
      <div class="l-first">
        <div class="panel">
          <a href="#" class="focal-link category-brand--secondary ">
            <div class="focal-link__figure focal-link__icon"><i class="fas fa-book fa-2x"></i></div>
            <div class="focal-link__body"><strong>Renew your loans</strong></div>
          </a>
        </div>
      </div>
      <div class="l-second">
        <div style="position: relative; z-index: 1;">
          <h2>Lord Emsworth's Pig Wins Again</h2>
          <p>The Empress of Blandings takes the silver medal for the third year running. Read the full account in the castle archive.</p>
          <p><a href="#" class="btn--lg btn--primary">Read the story</a></p>
        </div>
      </div>
    </div>
  </div>

  <div class="layout-section l-container--edge layout-section--light-gray layout-section--force-contrast l-gutter u-space-py--huge">
    <h2 class='heading--center-underline u-space-mb--large'><span class='heading--weighted--weighted'>Library Resources</span></h2>
    <div class="l-2col">
      <div class="l-first">
        <div class="panel">
          <a href="#" class="marketing-highlight-horizontal category-brand--redbud marketing-highlight-horizontal--overlay">
            <div class="marketing-highlight-horizontal__image">
              <img src="https://library.ucdavis.edu/wp-content/uploads/2026/06/ArtScapes_16x9-1536x864.jpg" alt="The Main Reading Room at Shields Library" width="1280" height="720" loading="lazy" />
            </div>
            <div class="marketing-highlight-horizontal__body">
              <h3 class="marketing-highlight-horizontal__title">Special Collections</h3>
            </div>
          </a>
        </div>
      </div>
      <div class="l-second"><!-- more marketing highlights --></div>
    </div>
  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/00-homepage.hbs` (template) and `upstream/patterns/04-pages/00-homepage.hbs` (page)
