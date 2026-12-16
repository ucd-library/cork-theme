# Page template

Every page in `docs/styles/` follows this shape. Leave out a section that has nothing to say, rather than filling it.

````markdown
# <Family name>

<One or two sentences: what these are, and when to use them. Say which to reach for first if there's a choice.>

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial: `@ucd-lib/cork-theme/styles/js/<dir>/<_partial>.css.js`.
- <Anything else, e.g. "Needs Font Awesome on the page" or "Images: see Images and Fonts".>

## <Variant or group>

<What it is, and when to use it instead of the others.>

```html preview
<the rendered HTML, from upstream/rendered/...>
```

<more variants...>

## <Element-replaced component>

Use [`cork-<name>`](../../reference/elements/cork-<name>.md) rather than campus's markup: <what it does, in a sentence or two>.

```html preview
<a minimal usage snippet, from the element's JSDoc>
```

## Classes

| Class | On | Does |
| --- | --- | --- |
| `.block` | `<a>`, `<button>` | ... |
| `.block--modifier` | with `.block` | ... |

## Accessibility

- <What the author must provide, e.g. link text, alt text, a label; what not to do.>

## Sources

- Campus patterns: `upstream/patterns/<level>/<group>/<file>.hbs` (and variants)
- Sass: `services/package/styles/sass/<dir>/<_partial>.scss`
````

## Rules

- **Markup comes from the rendered patterns** (`upstream/rendered/`), not from memory or the `.hbs`. Keep campus's classes and structure exactly.
- **Swap only placeholder text and links** for the house examples: books and P. G. Wodehouse titles, e.g. "Leave It to Psmith", "Right Ho, Jeeves", "Summer Lightning". Keep `href="#"` as campus has it.
- **Trim repetition.** Campus's demos often repeat every variant for `<a>`, `<button>` and `<input>`: show one, and say the classes work on all three.
- **Elements replace markup.** If the coverage map gives a pattern an `element`, don't document campus's markup: summarize the element and link to its page.
- **Links between docs are relative**, e.g. `../../reference/elements/cork-pager.md` or `../content/buttons.md`, so they work on the docs site, on GitHub and in the npm package.
- **Plain HTML only:** no Handlebars, no Pattern Lab names in examples.
- **Tag complete examples `html preview`.** On the docs site, a block fenced ` ```html preview ` gets buttons to show it rendered and to edit it live. Tag every example that renders on its own. Leave fragments that don't as plain ` ```html `, e.g. a single `<li>` or a modifier shown in isolation. Elsewhere (GitHub, npm, llms.txt) the tag is harmless: it reads as HTML.
- **Images are real photos from the Library's website**, not campus's placeholder paths, so the examples show something. Find one in the right shape through its public media API, e.g. `https://library.ucdavis.edu/wp-json/wp/v2/media?per_page=100&media_type=image&_fields=id,alt_text,source_url,media_details`: each result's `media_details.sizes` lists its sizes (`thumbnail` is a 135x135 crop; the others keep the photo's shape). Use the smallest size at least as big as the example's `width`. Prefer objects, places and collections: no photos of people under made-up names. Look at the photo before using it, and write alt text that describes what it really shows (or `alt=""` where campus has it). Images that fail to load still show as placeholders of the image's `width` and `height`, so give images both where campus does.
- **American spelling:** "color", "gray", "center", as in CSS.
