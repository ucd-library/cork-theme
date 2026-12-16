# Text Components

Small pieces of styled text that most pages use: the page title, a byline, tags, a pull quote, and search result text. For headings, paragraphs and other plain text, see [Typography](../foundations/typography.md).

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partials for the ones you use: `@ucd-lib/cork-theme/styles/js/4_component/_page-title.css.js`, `@ucd-lib/cork-theme/styles/js/2_base_class/_text.css.js` (byline and pull quote), `@ucd-lib/cork-theme/styles/js/4_component/_tags.css.js`, `@ucd-lib/cork-theme/styles/js/4_component/_search-findings.css.js` and `@ucd-lib/cork-theme/styles/js/4_component/_search-result.css.js`.

## Page title

The page's `<h1>`, with `page-title`: large, bold and mid blue, with a small indent of its own (about 1rem). It doesn't line up exactly with the content of an `l-container` below it, inside or outside one: campus's pages have the same small offset. It's smaller on phones. Campus puts it in a `<section>` above the page's breadcrumbs and content.

```html preview
<section>
  <h1 class="page-title">Leave It to Psmith</h1>
</section>
```

In a `<main>` with no [breadcrumbs](../navigation/breadcrumbs.md), it gets a larger bottom margin, to make up for them.

## Byline

`byline` sets the author's name in gray, e.g. under an article's title or in a [teaser](cards-and-teasers.md#teaser).

```html preview
<span class="byline">by P. G. Wodehouse</span>
```

On a dark section that forces contrast, it takes the section's text color instead: see [Sections and Backgrounds](../layout/sections-and-backgrounds.md).

## Tags

Each `tags__tag` link is a gold box with dark text, which turns dark blue with gold text on hover. Campus lists them at the end of an article, under an auxiliary heading.

```html preview
<h2 class="heading--auxiliary">Tags</h2>
<a href="#" class="tags__tag">Comic novels</a>
<a href="#" class="tags__tag">Jeeves and Wooster</a>
<a href="#" class="tags__tag">Blandings Castle</a>
```

## Pull quote

A `<blockquote>` with `pullquote`: bold, centered, dark blue text between large pale gray quote marks, with its attribution, in an `<em>`, in a slanted light-blue frame.

```html preview
<blockquote class="pullquote">
  <p>It is never difficult to distinguish between a Scotsman with a grievance and a ray of sunshine.</p>
  <p><em>&mdash; P. G. Wodehouse</em></p>
</blockquote>
```

- **Italic:** add `pullquote--italic` to set the quote in italics.
- **On a brand color:** in a `category-brand__background`, the quote marks and frame turn white and faint, and the text takes the brand's contrast color. See [Category Brand Colors](../utilities/category-brand.md).

  ```html preview
  <div class="category-brand--rec-pool">
    <section class="brand-textbox category-brand__background">
      <blockquote class="pullquote">
        <p>It is never difficult to distinguish between a Scotsman with a grievance and a ray of sunshine.</p>
        <p><em>&mdash; P. G. Wodehouse</em></p>
      </blockquote>
    </section>
  </div>
  ```

## Search results

Two pieces for a page of search results: `search-findings`, a large italic line saying how many results there are, and `search-result` for each result, with a linked title, a summary and gray details below.

```html preview
<h2 class="search-findings">Your search returned 2 results.</h2>

<div class="search-result">
  <h3 class="search-result__title"><a href="#">Right Ho, Jeeves</a></h3>
  <p>Bertie Wooster tries to help his friend Gussie Fink-Nottle propose, with predictable results.</p>
  <div class="search-result__info"><span class="byline">by P. G. Wodehouse</span> | October 1934</div>
</div>

<div class="search-result">
  <h3 class="search-result__title"><a href="#">Leave It to Psmith</a></h3>
  <p>Psmith takes a post at Blandings Castle, and a necklace goes missing.</p>
  <div class="search-result__info"><span class="byline">by P. G. Wodehouse</span> | November 1923</div>
</div>
```

For the search form and filters, see [Search](../forms/search.md).

## Classes

| Class | On | Does |
| --- | --- | --- |
| `page-title` | `<h1>` | The page's title |
| `byline` | `<span>` | An author's name, in gray |
| `tags__tag` | `<a>` | A tag, as a gold box |
| `pullquote` | `<blockquote>` | A pull quote; an `<em>` in it is the attribution |
| `pullquote--italic` | with `pullquote` | Italic quote |
| `search-findings` | a heading | The number of search results |
| `search-result`, with `__title`, `__info` | `<div>` | A search result |

## Accessibility

- **One `page-title` per page,** on its `<h1>`.
- **Tags are links:** make each tag's text say where it goes, e.g. its topic's name.
- **Pull quotes repeat the text.** A pull quote usually repeats a line from the article, so screen reader users hear it twice. If it does, consider `aria-hidden="true"` on the blockquote; if it's a quote that isn't elsewhere on the page, leave it.
- **Search results:** announce the number of results when they change without a page load, e.g. with `role="status"` on the `search-findings` heading's container.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/text/` (`00-byline.hbs` to `04-search-result.hbs`), `00-atoms/text/07-search-findings.hbs`, `02-organisms/global/02-page-title.hbs`
- Sass: `services/package/styles/sass/4_component/_page-title.scss`, `_tags.scss`, `_search-findings.scss`, `_search-result.scss`, `2_base_class/_text.scss` and `_text-mixin.scss`
