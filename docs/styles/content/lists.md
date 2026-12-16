# Lists

Bulleted, numbered and definition lists, and modifier classes that restyle them: arrows, borders, pipes, no bullets, outline numbering and columns. Plain `<ul>`, `<ol>` and `<dl>` need no classes; add a modifier only when the list needs a different look. For accordions, and questions and answers, use [`cork-accordion`](#accordions-and-faqs).

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partials: `@ucd-lib/cork-theme/styles/js/1_base_html/_lists.css.js` (plain lists), `@ucd-lib/cork-theme/styles/js/2_base_class/_lists.css.js` (the `list--` modifiers) and, for columns, `@ucd-lib/cork-theme/styles/js/5_layout/_l-multi-column.css.js`.
- **Arrows and icons** (`list--arrow`, `list--bordered`, `list--download`) are drawn by the global stylesheet's built-in Font Awesome glyphs: no Font Awesome needed.

## Plain lists

`<ul>` and `<ol>` keep the browser's bullets and numbers, nested as deep as you like. Nested ordered lists are numbered 1, 2, 3 at every level; for letters and roman numerals, see [Numbered outlines](#numbered-outlines).

```html preview
<ul>
  <li>Right Ho, Jeeves</li>
  <li>Leave It to Psmith, in which a young man of resource takes a post at Blandings Castle, and a necklace goes missing.</li>
  <li>
    The Blandings novels
    <ul>
      <li>Summer Lightning, which has its own list
        <ul>
          <li>The first edition</li>
          <li>The American edition</li>
        </ul>
      </li>
      <li>Heavy Weather</li>
    </ul>
  </li>
  <li>The Code of the Woosters</li>
</ul>
```

```html preview
<ol>
  <li>Find the book in the catalog</li>
  <li>Note its call number</li>
  <li>
    Fetch it from the stacks
    <ol>
      <li>Go to the floor on the map
        <ol>
          <li>Take the stairs</li>
          <li>Or the lift</li>
        </ol>
      </li>
      <li>Find the shelf</li>
    </ol>
  </li>
  <li>Check it out at the desk</li>
</ol>
```

## Definition list

A `<dl>` shows each term in bold, with its definitions below it, not indented. A term can have more than one definition.

```html preview
<dl>
  <dt>Jeeves</dt>
  <dd>A gentleman's gentleman, who solves his employer's problems.</dd>
  <dt>Psmith</dt>
  <dd>A monocled young man who will take on any job, provided it isn't fishing.</dd>
  <dt>Blandings Castle</dt>
  <dd>The seat of Lord Emsworth, in Shropshire.</dd>
  <dd>Home of the Empress of Blandings, a prize-winning pig.</dd>
</dl>
```

## Arrows

`list--arrow` swaps the bullets for gold chevrons: a single chevron, then a double chevron for the second level, then a circled arrow for the third.

```html preview
<ul class="list--arrow">
  <li>Right Ho, Jeeves</li>
  <li>Leave It to Psmith</li>
  <li>
    The Blandings novels
    <ul>
      <li>Summer Lightning
        <ul>
          <li>The first edition</li>
          <li>The American edition</li>
        </ul>
      </li>
      <li>Heavy Weather</li>
    </ul>
  </li>
  <li>The Code of the Woosters</li>
</ul>
```

On a dark background, use `list--white-arrow` for white arrows. Here the background comes from a [category brand color](../utilities/category-brand.md); campus's own demo uses a light gray, on which the white arrows barely show.

```html preview
<div class="category-brand__background category-brand--admin-blue">
  <ul class="list--white-arrow">
    <li>Right Ho, Jeeves</li>
    <li>Leave It to Psmith</li>
    <li>Summer Lightning</li>
  </ul>
</div>
```

## Bordered

`list--bordered` puts a thin light-blue line between items, and a gold circled arrow before each top-level item. Nested items sit below a line of their own, with plain bullets.

```html preview
<ul class="list--bordered">
  <li>Right Ho, Jeeves</li>
  <li>Leave It to Psmith, in which a young man of resource takes a post at Blandings Castle, and a necklace goes missing.</li>
  <li>
    The Blandings novels
    <ul>
      <li>Summer Lightning</li>
      <li>Heavy Weather</li>
    </ul>
  </li>
  <li>The Code of the Woosters</li>
</ul>
```

## Simple and flush

- `list--simple` removes the bullets and the indent, and spaces the items further apart. Nested lists are still indented.
- `list--flush` keeps the bullets, but moves the list flush with the left edge.
- `list--reset` removes the bullets, indent and spacing altogether, e.g. for a list of checkboxes.

```html preview
<ul class="list--simple">
  <li>Right Ho, Jeeves</li>
  <li>Leave It to Psmith</li>
  <li>
    The Blandings novels
    <ul>
      <li>Summer Lightning</li>
      <li>Heavy Weather</li>
    </ul>
  </li>
</ul>
<ul class="list--flush">
  <li>Right Ho, Jeeves</li>
  <li>Leave It to Psmith</li>
</ul>
```

## Pipe

`list--pipe` lays the items out in a row, separated by thin gray lines. Campus uses it for short runs of details, such as an event's date, place and link. Keep the items short: when the row wraps, the line before the break ends with a dangling separator.

```html preview
<ul class="list--pipe">
  <li>Novels</li>
  <li>Short stories</li>
  <li>Plays</li>
</ul>
```

## Downloads

`list--download` removes the bullets, for a list of download links. Each link takes the global stylesheet's download icon, a light-blue cloud, from `icon icon--link icon--download`.

```html preview
<ul class="list--download">
  <li><a class="icon icon--link icon--download" href="">Right Ho, Jeeves (PDF)</a></li>
  <li><a class="icon icon--link icon--download" href="">Leave It to Psmith (EPUB)</a></li>
  <li><a class="icon icon--link icon--download" href="">Summer Lightning (EPUB)</a></li>
</ul>
```

## Numbered outlines

Two classes on an `<ol>` number each level differently:

- `list--multilevel`: 1, then a, then i.
- `list--outline`: I, then A, then 1, then a, then i, as in a formal outline.

```html preview
<ol class="list--multilevel">
  <li>Find the book
    <ol>
      <li>Search the catalog
        <ol>
          <li>By title</li>
          <li>By author</li>
        </ol>
      </li>
      <li>Note the call number</li>
    </ol>
  </li>
  <li>Check it out</li>
</ol>
```

```html preview
<ol class="list--outline">
  <li>The Jeeves stories
    <ol>
      <li>Novels
        <ol>
          <li>Right Ho, Jeeves
            <ol>
              <li>First edition
                <ol>
                  <li>Dust jacket</li>
                </ol>
              </li>
            </ol>
          </li>
        </ol>
      </li>
    </ol>
  </li>
</ol>
```

## Columns

`l-column--2` to `l-column--5` flow a list's items into that many columns. Two and three columns start on narrow screens and up; four and five on medium screens and up. Below that, the list is a single column.

```html preview
<ul class="l-column--3">
  <li>Right Ho, Jeeves</li>
  <li>Leave It to Psmith</li>
  <li>Summer Lightning</li>
  <li>Heavy Weather</li>
  <li>The Code of the Woosters</li>
  <li>Joy in the Morning</li>
  <li>Uncle Fred in the Springtime</li>
  <li>Psmith in the City</li>
  <li>Thank You, Jeeves</li>
</ul>
```

The classes work on any element, not only lists.

## Accordions and FAQs

Use [`cork-accordion`](../../reference/elements/cork-accordion.md) rather than campus's accordion and FAQ markup (`list--accordion`, `list--faq`, or `accordion` with `<details>`): a list of titles that each show and hide their content, built on accessible `<details>` and `<summary>`, with Expand All and Collapse All buttons. Its children alternate: a title, then its content. Add `faq` for questions and answers, in the Q: and A: style.

```html preview
<cork-accordion>
  <div>How do I renew a book?</div>
  <div>Sign in to your <a href="#">library account</a> and choose Renew.</div>
  <div>When is the library open?</div>
  <div>See our <a href="#">hours</a>.</div>
</cork-accordion>
```

```html preview
<cork-accordion faq>
  <div data-open>How do I renew a book?</div>
  <div>Sign in to your library account and choose Renew.</div>
  <div>Can I renew media?</div>
  <div>Yes, once.</div>
</cork-accordion>
```

## Wrapper classes

Most modifiers also come as a wrapper class, for lists you can't add a class to, e.g. in content from a CMS or from [`cork-markdown`](../../reference/elements/cork-markdown.md). The wrapper styles every `<ul>` inside it:

```html preview
<div class="list-wrapper--arrow">
  <ul>
    <li>Right Ho, Jeeves</li>
    <li>Leave It to Psmith</li>
  </ul>
</div>
```

The wrappers are `list-wrapper--flush`, `--arrow`, `--white-arrow`, `--bordered`, `--pipe` and `--simple`. They style `<ul>` only, not `<ol>`.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `list--arrow` | `<ul>` | Gold chevrons for bullets |
| `list--white-arrow` | `<ul>` | White chevrons, for dark backgrounds |
| `list--bordered` | `<ul>` | Lines between items, and gold circled arrows |
| `list--simple` | `<ul>`, `<ol>` | No bullets or indent, with more space between items |
| `list--flush` | `<ul>`, `<ol>` | Bullets, flush with the left edge |
| `list--reset` | `<ul>`, `<ol>` | No bullets, indent or spacing |
| `list--pipe` | `<ul>` | Items in a row, separated by lines |
| `list--download` | `<ul>` of `icon--download` links | No bullets, for download links |
| `list--multilevel` | `<ol>` | Numbered 1, a, i by level |
| `list--outline` | `<ol>` | Numbered I, A, 1, a, i by level |
| `list--filter` | `<ul>` | No bullets, items slightly indented: for search facets |
| `l-column--2` to `l-column--5` | any | Flows the content into columns on wider screens |
| `list-wrapper--<modifier>` | an element around a `<ul>` | Applies `list--<modifier>` to every `<ul>` inside |

## Accessibility

- **Use the list that fits the content:** `<ol>` when the order matters, `<ul>` when it doesn't, `<dl>` for terms and their definitions. Screen readers announce the kind of list and how many items it has.
- **Don't fake lists** with line breaks or paragraphs; use a list, and a class to change its look.
- **Columns read down, then across.** In `l-column--` lists, items flow down each column in turn, which is also the order screen readers read them.
- **Download links:** name the file and its format in the link text, e.g. "Right Ho, Jeeves (PDF)".

## Sources

- Campus patterns: `upstream/patterns/00-atoms/lists/` (`00-unordered.hbs` to `14-list-multicolumn.hbs`), `01-molecules/wysiwyg-widgets/accordion.hbs`
- Sass: `services/package/styles/sass/1_base_html/_lists.scss`, `2_base_class/_lists.scss` and `_lists-mixin.scss`, `5_layout/_l-multi-column.scss`
