# Buttons

Buttons are for actions and for calls to action. Start with the **primary** button, gold, for the main action on a page or section, and use the others for secondary actions or to suit the background.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial: `@ucd-lib/cork-theme/styles/js/2_base_class/_buttons.css.js`.
- **Buttons with icons:** use cork-icon's buttons (see [Icon buttons](#icon-buttons)).

## The button

Add `btn` to a link, a `<button>` or an `<input type="submit">`. Each class on this page works on all three.

```html preview
<a href="#" class="btn">Borrow Right Ho, Jeeves</a>
<button class="btn">Borrow Right Ho, Jeeves</button>
<input type="submit" class="btn" value="Borrow Right Ho, Jeeves">
```

On its own, `btn` is a pill-shaped button outlined in light blue, with blue text. Add one of the styles below to fill it.

## Styles

```html preview
<a href="#" class="btn btn--primary">Renew Leave It to Psmith</a>
<a href="#" class="btn btn--alt">Renew Leave It to Psmith</a>
<a href="#" class="btn btn--alt2">Renew Leave It to Psmith</a>
<a href="#" class="btn btn--alt3">Renew Leave It to Psmith</a>
<a href="#" class="btn btn--invert">Renew Leave It to Psmith</a>
```

| Class | Looks like | Use it for |
| --- | --- | --- |
| `btn--primary` | Gold, with dark blue text | The main action |
| `btn--alt` | Dark blue (Aggie Blue), with white text | A strong secondary action |
| `btn--alt2` | Mid blue, with white text | A secondary action |
| `btn--alt3` | Light blue, with dark blue text | A quiet secondary action |
| `btn--invert` | White, with a gold outline | Next to a primary button, or on a colored background |

## Sizes and shapes

Add any of these to a styled button:

```html preview
<a href="#" class="btn btn--primary btn--lg">Large</a>
<a href="#" class="btn btn--primary btn--sm">Small</a>
<a href="#" class="btn btn--primary btn--round">Round</a>
<a href="#" class="btn btn--primary btn--round-corners">Rounded corners</a>
<a href="#" class="btn btn--primary btn--block">Full width</a>
```

- `btn--lg` and `btn--sm` make it larger or smaller.
- `btn--round-corners` gives small rounded corners, instead of the pill shape every button has by default.
- `btn--round` rounds the ends by the button's height. It looks the same as the default, except on a button whose text wraps onto two lines.
- `btn--block` makes it fill its container's width.

## Disabled

A `<button>` or `<input>` uses its `disabled` attribute. A link can't be disabled, so give it `btn--disabled` and `aria-disabled="true"`, and leave out its `href`:

```html preview
<button class="btn btn--primary" disabled>Renew Summer Lightning</button>
<a class="btn btn--primary btn--disabled" aria-disabled="true">Renew Summer Lightning</a>
```

Anything with `btn` inside a disabled element, e.g. a `<fieldset disabled>`, is shown disabled too.

## Icon buttons

For a button with an icon, use the buttons from [cork-icon](../../reference/extensions/cork-icon/readme.md), which load just the icons they show:

- [`cork-prefixed-icon-button`](../../reference/extensions/cork-icon/elements/cork-prefixed-icon-button.md): a pill-shaped button or link with an icon before its text.
- [`cork-icon-button`](../../reference/extensions/cork-icon/elements/cork-icon-button.md): a round button or link that's just an icon, with a label for screen readers.

```html preview
<cork-prefixed-icon-button icon="fas.bookmark">Save Right Ho, Jeeves</cork-prefixed-icon-button>
<cork-icon-button icon="fas.rotate" label="Renew Right Ho, Jeeves"></cork-icon-button>
```

See [Icons](../../getting-started/icons.md) for setting up cork-icon.

### Campus's icon button

Campus also has `btn--icon`: a primary-style button with an icon before its text, which grows slightly on hover. The icon comes from a Font Awesome class on the button itself:

```html preview
<a href="#" class="btn btn--icon fa-solid fa-graduation-cap">Apply to the Drones Club</a>
```

The icon is drawn by CSS, from Font Awesome's webfont, so it needs **Font Awesome's webfont CSS** on the page, e.g. `@fortawesome/fontawesome-free/css/all.min.css`. Without it, the button shows with no icon.

This is an exception to the [icons guide](../../getting-started/icons.md)'s advice to use Font Awesome's SVG+JS: SVG+JS replaces icon elements with SVGs, but this button's icon isn't an element. Use it if the page already loads Font Awesome's webfont; otherwise, use cork-icon's buttons.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `btn` | `<a>`, `<button>`, `<input>` | Makes it a button |
| `btn--primary`, `btn--alt`, `btn--alt2`, `btn--alt3`, `btn--invert` | with `btn` | The button's style (see [Styles](#styles)) |
| `btn--primary-input` | `<input type="submit">` | The primary style, for an input, which can't show the primary button's arrow. `btn btn--primary` on an `<input>` gets the same style |
| `btn--icon` | with `btn` and a Font Awesome class | A primary button with an icon |
| `btn--lg`, `btn--sm` | with `btn` | Larger or smaller |
| `btn--round-corners` | with `btn` | Small rounded corners, instead of the pill shape |
| `btn--round` | with `btn` | Ends rounded by the button's height (differs from the default only when the text wraps) |
| `btn--block` | with `btn` | Full width |
| `btn--disabled` | with `btn`, on a link | Shows it disabled. Also add `aria-disabled="true"` |

## Accessibility

- **Use a `<button>` for an action** on the page, such as opening a dialog or submitting a form, and a link for going to another page. They look the same, but screen readers and keyboards treat them differently.
- **Write the action as the text**, e.g. "Renew Summer Lightning" rather than "Click here", so it makes sense on its own.
- **A disabled link** still needs `aria-disabled="true"` and no `href`, so it can't be followed or focused as a link.

## Sources

- Campus patterns: `upstream/patterns/00-atoms/buttons/` (`00-base-button.hbs` to `06-icon-button.hbs`)
- Sass: `services/package/styles/sass/2_base_class/_buttons.scss` and `_buttons-mixin.scss`
