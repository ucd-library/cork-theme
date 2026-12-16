# Fields and Choices

Text fields, select menus, checkboxes and radio buttons. Most of the styling is on the plain HTML elements, so a form looks right with no classes at all: add `field-container` to space the fields, and `checkbox` or `radio` for campus's custom checkboxes and radios. For a select that needs multiple choices or a search box, use [`cork-select`](#cork-select).

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partials: `@ucd-lib/cork-theme/styles/js/1_base_html/_forms.css.js` (the elements themselves), `@ucd-lib/cork-theme/styles/js/2_base_class/_forms.css.js` (`field-container`, `form-submit`, styled checkboxes and radios), and, for the sign-up form, `@ucd-lib/cork-theme/styles/js/4_component/_sign-up-form--short.css.js`. The submit button also needs `@ucd-lib/cork-theme/styles/js/2_base_class/_buttons.css.js`.

## Text fields

Wrap each label and its control in `div.field-container`, which spaces it from the next. Labels are bold and dark blue, above the control; inputs, selects and textareas fill their container's width. A `<fieldset>` gets a thin gray border with a thick dark blue top.

```html preview
<fieldset>
  <div class="field-container">
    <label for="title">Title <abbr title="Required">*</abbr></label>
    <input type="text" id="title" placeholder="e.g. Summer Lightning">
  </div>
  <div class="field-container">
    <label for="email">Email Address</label>
    <input type="email" id="email" placeholder="bertie@drones.club">
  </div>
  <div class="field-container">
    <label for="year">Year Published</label>
    <input type="number" id="year" placeholder="1929" pattern="[0-9]*">
  </div>
  <div class="field-container">
    <label for="message">Message</label>
    <textarea id="message" rows="8" cols="48" placeholder="Which edition of Leave It to Psmith are you after?"></textarea>
  </div>
  <input type="submit" class="form-submit btn--primary" value="Send Request">
</fieldset>
```

- Every input type (`text`, `password`, `url`, `email`, `search`, `number`) looks the same.
- **Required fields:** campus marks them with `<abbr title="Required">*</abbr>` in the label. Also add `required` to the control.
- **Submit:** `form-submit` with a [button style](../content/buttons.md), e.g. `btn--primary`. It sizes to its text, and fills the width on screens narrower than 480px. Campus's demo also adds `btn--block`, which has no effect next to `form-submit`.
- `field-container--small` spaces fields more tightly.

Campus's demo also puts `is-error` and `is-valid` on inputs, and `error` and `valid` on labels, but the stylesheet has no styles for them: an invalid field looks like any other. Show errors in text, e.g. with an [alert](../content/alerts.md).

### Without a visible label

When a field's purpose is clear from its surroundings, e.g. a single search box, hide its label with `u-hidden--visually`. Screen readers still read it. Use the label's words in the placeholder, so voice-control users can say what they see.

```html preview
<div class="field-container">
  <label for="catalog-search" class="u-hidden--visually">Search the catalog</label>
  <input type="search" id="catalog-search" placeholder="Search the catalog">
</div>
```

## Select menus

A native `<select>` gets the same box as a text field.

```html preview
<div class="field-container">
  <label for="collection">Collection</label>
  <select id="collection">
    <optgroup label="Blandings Castle">
      <option>Summer Lightning</option>
      <option>Heavy Weather</option>
      <option>Leave It to Psmith</option>
    </optgroup>
    <optgroup label="Jeeves and Wooster">
      <option>Right Ho, Jeeves</option>
      <option>The Code of the Woosters</option>
      <option>Joy in the Morning</option>
    </optgroup>
  </select>
</div>
```

### cork-select

Campus's demo has a second select, built on Web Awesome's `wa-select`. Use [`cork-select`](../../reference/elements/cork-select.md) rather than campus's markup: it wraps a native `<select>` in a Web Awesome select with campus's styles, shows multiple choices as tags, and keeps the `<select>` as the real form control. It needs Web Awesome installed (`npm install @awesome.me/webawesome`).

```html
<div class="field-container">
  <label for="format">Format</label>
  <cork-select with-clear placeholder="Select formats">
    <select id="format" name="format" multiple>
      <optgroup label="Print">
        <option value="book">Book</option>
        <option value="journal">Journal</option>
      </optgroup>
      <optgroup label="Media">
        <option value="video">Video</option>
        <option value="audio">Audio</option>
      </optgroup>
    </select>
  </cork-select>
</div>
```

## Checkboxes and radio buttons

Put a group of choices in a `<fieldset>` with a `<legend>`, as a list with `list--reset` to drop the bullets. Plain checkboxes and radios are the browser's own, with bold labels:

```html preview
<form action="#">
  <fieldset>
    <legend>Formats <abbr title="Required">*</abbr></legend>
    <ul class="list--reset">
      <li><label for="format-book"><input id="format-book" name="format" type="checkbox" checked="checked"> Book</label></li>
      <li><label for="format-journal"><input id="format-journal" name="format" type="checkbox"> Journal</label></li>
      <li><label for="format-audio"><input id="format-audio" name="format" type="checkbox"> Audiobook</label></li>
    </ul>
  </fieldset>
</form>
```

```html preview
<form action="#">
  <fieldset>
    <legend>Loan Period</legend>
    <ul class="list--reset">
      <li><label for="loan1"><input id="loan1" name="loan" type="radio" class="radio" checked="checked"> One week</label></li>
      <li><label for="loan2"><input id="loan2" name="loan" type="radio" class="radio"> Two weeks</label></li>
      <li><label for="loan3"><input id="loan3" name="loan" type="radio" class="radio"> Four weeks</label></li>
    </ul>
  </fieldset>
</form>
```

### Styled checkboxes and radios

Add `checkbox` or `radio` to the `<fieldset>` (or any container) for campus's own: a square box or a circle outlined in blue, filled dark blue when checked, with normal-weight gray labels. They're drawn by CSS on the label, and the real input is hidden but still focusable.

```html preview
<form action="#">
  <fieldset class="checkbox">
    <legend>Collections <abbr title="Required">*</abbr></legend>
    <ul class="list--reset">
      <li><input id="coll-blandings" name="collection" type="checkbox" checked="checked"><label for="coll-blandings">Blandings Castle Archive</label></li>
      <li><input id="coll-drones" name="collection" type="checkbox"><label for="coll-drones">The Drones Club Papers</label></li>
      <li><input id="coll-psmith" name="collection" type="checkbox"><label for="coll-psmith">Psmith Correspondence</label></li>
    </ul>
  </fieldset>
</form>
```

```html preview
<form action="#">
  <fieldset class="radio">
    <legend>Pick-up Location</legend>
    <ul class="list--reset">
      <li><input id="pickup1" name="pickup" type="radio" class="radio" checked="checked"><label for="pickup1">Shields Library</label></li>
      <li><input id="pickup2" name="pickup" type="radio" class="radio"><label for="pickup2">Blandings Castle Reading Room</label></li>
      <li><input id="pickup3" name="pickup" type="radio" class="radio"><label for="pickup3">The Drones Club</label></li>
    </ul>
  </fieldset>
</form>
```

The input and label can be in any of three arrangements, and each works the same:

```html
<li><input id="opt-a" name="opt" type="checkbox"><label for="opt-a">Input before label</label></li>
<li><label for="opt-b">Label before input</label><input id="opt-b" name="opt" type="checkbox"></li>
<li><label for="opt-c"><input id="opt-c" name="opt" type="checkbox">Input inside label</label></li>
```

## Sign-up form

A short, single-field form on a blue background: a gold heading, a white description, an email field and a button. Campus uses it for newsletter sign-ups.

```html preview
<form action="#" method="post" class="inline-form sign-up-form--short">
  <legend>Get the Blandings Castle Archive newsletter</legend>
  <label for="sign-up-form--short-field">New acquisitions, exhibits and events, once a month. Lord Emsworth reads it, between pigs.</label>
  <div class="inline-container">
    <input type="email" placeholder="E-mail address" id="sign-up-form--short-field" class="sign-up-form--short-field" />
    <button class="btn btn--alt">Sign Up</button>
  </div>
</form>
```

The field is 60% wide. `inline-form` and `inline-container` have no styles of their own.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `field-container` | `<div>` around a label and control | Spaces it from the next field |
| `field-container--small` | with `field-container` | Smaller spacing |
| `form-submit` | a submit `<input>` or `<button>`, with a button style | Sizes it to its text; full width below 480px |
| `checkbox` | a `<fieldset>` or other container | Campus's styled checkboxes for the inputs inside |
| `radio` | a `<fieldset>` or other container | Campus's styled radio buttons for the inputs inside |
| `list--reset` | `<ul>` | Removes the bullets and indent |
| `u-hidden--visually` | `<label>` | Hides it, but not from screen readers |
| `sign-up-form--short` | `<form>` | The sign-up form |

## Accessibility

- **Label every control** with a `<label for>` that matches the control's `id`. Campus's demo leaves out some ids; add them. Placeholder text isn't a label.
- **Group choices** in a `<fieldset>` with a `<legend>`, so screen readers announce the question with each choice.
- **Hidden labels:** use `u-hidden--visually`, not `u-hidden` or `display: none`, which hide them from screen readers too.
- **Errors aren't shown by color** (see [Text fields](#text-fields)). Say what's wrong in text next to the field, and link it with `aria-describedby`; set `aria-invalid="true"` on the field.
- **The sign-up form's `<legend>`** is outside a `<fieldset>`, as campus has it, so it isn't tied to the field. The field's label carries its name; keep the label's text meaningful on its own.

## Sources

- Campus patterns: `upstream/patterns/00-atoms/forms/` (`00-text-fields.hbs` to `05-radio-buttons-styled.hbs`), `01-molecules/forms/02-sign-up-form--short.hbs`
- Sass: `services/package/styles/sass/1_base_html/_forms.scss` and `_forms-mixin.scss`, `2_base_class/_forms.scss` and `_forms-mixin.scss`, `4_component/_sign-up-form--short.scss`, `4_component/_wa-select.scss`
