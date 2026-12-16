---
name: browser-check
description: Check how cork-theme elements, styles and docs pages really render, in headless Chrome over the DevTools protocol, by running JavaScript on a page and taking screenshots. Use to verify a change before reporting it done, e.g. an element's shadow DOM, a demo's behavior, a computed style, or how campus markup looks with the global stylesheet.
metadata:
  internal: true
---

# Browser check

Describe what the browser does, not what the code suggests. This skill runs an expression on pages of the docs site (or a scratch HTML file) in headless Chrome, prints the result and the page's console errors, and can screenshot each page.

Agents check behavior this way. The visual review, and the Firefox and Safari checks, are for a person: say which are left.

## Running it

The docs site must be up at `http://localhost:3000` (the maintainer's `start-app.sh` and `watch-client.sh`). Put scratch files outside the repo, e.g. in a temp directory.

```bash
node .claude/skills/browser-check/scripts/cdp.mjs check.js http://localhost:3000/elements/cork-collapse
node .claude/skills/browser-check/scripts/cdp.mjs check.js <url> <url> --shots /tmp/shots --width 400 --height 3000
```

- `check.js` holds one expression, usually an async IIFE returning something JSON-serializable. Wrap the body in `try`/`catch` and return the error's message, or a failure just prints `null`.
- `--shots <dir>` saves `shot-<n>.png` per URL, after the expression runs, so the expression can set the page up first: open things, scroll an element into view. Look at the screenshot.
- `--width`, `--height`: the viewport (default 1280 by 900). Below 768 wide the page is emulated as a phone, e.g. `--width 390 --height 844`. A tall height, e.g. 3000, screenshots more of a long page.
- `--wait <ms>`: how long to let each page load before evaluating (default 5000).
- Each run gets its own temporary Chrome profile and port, so runs can go in parallel. Set `CHROME_PATH` if Chrome isn't at the macOS default.

Wait for the watch to rebuild after changing client or package code before checking; e.g. check the built bundle (`services/client/public/js/dev/cork-theme-app.js`) for a string from your change.

## Recipes

**An element's demo** (`/elements/<tag>`): the demo is a `cork-theme-element-demo`, inside shadow roots. Find it with a recursive search, then the element is `[part="demo-output"] > <tag>` in its layout:

```js
(async () => {
  const find = (root, sel) => {
    const hit = root.querySelector(sel);
    if ( hit ) return hit;
    for ( const el of root.querySelectorAll('*') ) {
      const inner = el.shadowRoot && find(el.shadowRoot, sel);
      if ( inner ) return inner;
    }
  };
  const demo = find(document, 'cork-theme-element-demo');
  const layout = demo.getLayout();
  const el = find(layout.shadowRoot || layout, '[part="demo-output"] > cork-collapse');
  el.shadowRoot.querySelector('button').click();
  await el.updateComplete;
  return { open: el.open, height: el.getBoundingClientRect().height };
})()
```

**Computed styles:** `getComputedStyle(el).color`, including inside a shadow root (`el.shadowRoot.querySelector(...)`). Colors come back as `rgb(...)`; compare with the brand variable's value from `getComputedStyle(document.documentElement).getPropertyValue('--ucd-blue')`.

**Campus markup with only the global stylesheet** (no elements, no docs site): write a scratch HTML file that links the built CSS, and pass its `file://` URL:

```html
<link rel="stylesheet" href="file:///<repo>/services/package/styles/css/style-ucdlib.css">
<div class="l-container"> ...markup... </div>
```

Fonts and images referenced by relative URLs won't load there; that's fine for layout and color checks.

**Docs pages' interactive examples** (`/styles/...`): each ` ```html preview ` block is a `cork-theme-code-example`. Set `showing = true` on each to render them, wait a moment, then inspect `.code-example__preview`.

**Hover and focus:** force a state with the protocol's `CSS.forcePseudoState` (extend the script), or read the rules from the Sass and say they weren't checked.

## Things to know

- `elementFromPoint` reports a pseudo-element hit as its originating element.
- Missing example images on the docs site are swapped for light-blue placeholders by `cork-theme-code-example`; a 404 in the console for one is expected.
- Headless Chrome is Chrome. A Firefox-only problem (e.g. icon alignment from Proxima Nova's metrics) won't show here; flag it for a person to check.
- Don't change anything you can't undo: build test markup in the page at runtime, and keep scratch files out of the repo.
