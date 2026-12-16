# Alerts

Alerts are boxes of colored text on a tinted background, for messages that belong in the page: information, success, warnings and errors. Use the plain alert for information, and a modifier for the others. For a short message that appears and goes away by itself, e.g. after saving, use [`cork-toast`](../../reference/elements/cork-toast.md) instead.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial: `@ucd-lib/cork-theme/styles/js/4_component/_alert.css.js`.
- **Icons** (`alert--icon`) are drawn by the global stylesheet's built-in Font Awesome glyphs: no Font Awesome needed.

## The alert

An `alert`, with its message in `alert__inner`. The plain alert is information: dark blue text on a pale blue background.

```html preview
<div class="alert">
  <div class="alert__inner">
    <p>The reading room closes early on Friday, for the Drones Club's annual darts tournament.</p>
  </div>
</div>
```

The inner element can hold more than one paragraph, or a list; the last one's bottom margin is removed, so the padding stays even.

## Kinds

Add a modifier for the kind of message:

```html preview
<div class="alert alert--success">
  <div class="alert__inner">
    <p>Right Ho, Jeeves is renewed until March 3.</p>
  </div>
</div>

<div class="alert alert--warning">
  <div class="alert__inner">
    <p>Leave It to Psmith is due back tomorrow.</p>
  </div>
</div>

<div class="alert alert--error">
  <div class="alert__inner">
    <p>We couldn't renew Summer Lightning: someone has placed a hold on it.</p>
  </div>
</div>
```

| Class | Looks like | Use it for |
| --- | --- | --- |
| (none) | Pale blue | Information |
| `alert--success` | Pale green, with dark green text | Something worked |
| `alert--warning` | Pale yellow | Something needs attention soon |
| `alert--error` | Pink | Something went wrong |

## With an icon

Add `alert--icon` for an icon in a white circle before the message. Each kind has its own: a light-blue bell for information, a green check for success, an orange bullhorn for a warning, and a red exclamation mark for an error. When the alert is narrower than 400px, the icon is smaller, and overhangs the alert's left edge: keep icon alerts wider than that, or leave out the icon.

```html preview
<div class="alert alert--icon">
  <div class="alert__inner">
    <p>The reading room closes early on Friday.</p>
  </div>
</div>

<div class="alert alert--icon alert--success">
  <div class="alert__inner">
    <p>Right Ho, Jeeves is renewed until March 3.</p>
  </div>
</div>

<div class="alert alert--icon alert--warning">
  <div class="alert__inner">
    <p>Leave It to Psmith is due back tomorrow.</p>
  </div>
</div>

<div class="alert alert--icon alert--error">
  <div class="alert__inner">
    <p>We couldn't renew Summer Lightning.</p>
    <p>Someone has placed a hold on it. Please return it by March 3, or ask at the circulation desk.</p>
  </div>
</div>
```

The icon is centered beside the message, however long it is.

## Spacing

An alert has a bottom margin, to separate it from what follows. Add `alert--flush` to remove it, e.g. for the last thing in a box. Inside an `l-container`, an alert gets rounded corners.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `alert` | `<div>` | An information alert |
| `alert__inner` | `<div>` in the alert | Holds the message |
| `alert--success`, `alert--warning`, `alert--error` | with `alert` | The kind of message (see [Kinds](#kinds)) |
| `alert--icon` | with `alert` | An icon for its kind, before the message |
| `alert--flush` | with `alert` | No bottom margin |

## Accessibility

- **Say what kind of message it is in words,** e.g. "Error: we couldn't renew Summer Lightning". The color and icon are visual only: the icon is drawn by CSS, and screen readers don't announce it.
- **Announce alerts that appear after the page loads,** e.g. after a form is submitted: add `role="alert"` for errors, which interrupts the screen reader, or `role="status"` for other messages. Leave the role off alerts that are on the page from the start. [`cork-toast`](../../reference/elements/cork-toast.md) announces its messages for you.
- **Say what to do next,** e.g. which field to fix, or whom to ask.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/messaging/` (`00-alert.hbs` to `03-alert-error.hbs`)
- Sass: `services/package/styles/sass/4_component/_alert.scss`, `2_base_class/_highlight-mixin.scss`
