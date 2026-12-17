# Cork Icon

Changes from updating `@ucd-lib/cork-icon` from 1.x to 2.0, which is likely part of this upgrade. cork-icon isn't part of cork-theme, but its elements now use cork-theme's styles instead of `@ucd-lib/theme-sass`, and it no longer downloads iconsets when it's installed. See its [reference](../../reference/extensions/cork-icon/readme.md).

## Steps

1. Update it, with its peer dependencies:

   ```
   npm install @ucd-lib/cork-icon@^2.0.0 @ucd-lib/cork-theme @ucd-lib/cork-app-utils lit express
   ```

2. Download the iconsets the app uses, after every install (see below).
3. Give icon-only buttons and meaningful icons a label (see below).
4. Replace `npm run extract`, if the app uses it (see below).
5. Rename `cork-icon-select`'s event listeners (see below).
6. Optionally, drop `express.json()` in front of the middleware: it parses JSON itself now.

   ```
   grep -rn "iconApiMiddleware\|cork-icon-button\|<cork-icon \|npm run extract\|icon-select\|icon-search-" --include=*.js --include=*.html --include=*.json --exclude-dir=node_modules .
   ```

## Downloading iconsets

1.x downloaded every iconset from the cork-icon bucket on install (24 MB), in a postinstall script that npm may block. 2.0 doesn't: the app downloads the iconsets it uses, with the `cork-icon` command. Until then, the server logs `Iconset 'X' isn't downloaded` and serves no icons from it.

Run it after every install, e.g. as the app's own postinstall script, which npm always runs:

```json
"scripts": {
  "postinstall": "cork-icon download --from ./src/icons.js"
}
```

`--from` reads the iconsets from a module whose default export is the array the app passes to `iconApiMiddleware()`, so move that array into its own file if it isn't already:

```js
// src/icons.js
export default [
  { name: 'fontawesome-7.0-solid', aliases: ['fas'], preload: ['book'] },
  { name: 'fontawesome-7.0-brands', aliases: ['fab'] },
  'ucdlib-core'
];
```

Or name them, e.g. in a Dockerfile after `npm ci`: `RUN npx cork-icon download fontawesome-7.0-solid ucdlib-core`. Name them, too, in a postinstall if the app's Dockerfile runs `npm install` before copying the source: `--from` can't read a file that isn't there yet, and the install fails.

Apps that only send icons with the page, with `preload()` and no icon API, need the download too: `preload()` reads the same iconsets.

Remove any `allowScripts` entry for `@ucd-lib/cork-icon` from the app's `package.json`.

## Accessibility

- `cork-icon` is now hidden from screen readers, as most icons sit next to text that says the same. Give an icon that means something on its own a `label`, which makes it an image with that name:

  ```html
  <cork-icon icon="fas.circle-check" label="Available"></cork-icon>
  ```

- `cork-icon-button` has a `label` for its name, for buttons as well as links. A button without one has no name for screen readers or voice control: add one to each. `link-aria-label` still works, but is deprecated.

  ```html
  <!-- before -->
  <cork-icon-button icon="fas.trash" @click=${this.delete}></cork-icon-button>
  <!-- after -->
  <cork-icon-button icon="fas.trash" label="Delete Right Ho, Jeeves" @click=${this.delete}></cork-icon-button>
  ```

- `cork-icon-button` and `cork-prefixed-icon-button` show a focus ring for keyboard focus.
- `cork-icon-select` is a combobox, with arrow keys, Enter and Escape, and announces its results.
- The `basic` `cork-icon-button` turns dark blue on hover, rather than gold, which was too light to see on a white page.

## Other changes

- **Events** are prefixed with `cork-`, as cork-theme's are. `cork-icon-select`'s events are now:

  | Was | Now |
  | --- | --- |
  | `icon-select` | `cork-icon-select` |
  | `icon-search-response` | `cork-icon-search-response` |
  | `icon-search-results` | `cork-icon-search-results` |

  Their details are unchanged.

- **`size`** uses cork-theme's spacer variables (`--spacer-huge`, rather than theme-sass's `--spacer--huge`), so the keywords work with cork-theme. `vast` is new.
- **`button-type`** now works: `submit` and `reset` on `cork-prefixed-icon-button` did nothing before, since its button is in a shadow root, apart from the form. `cork-icon-button` has it too.
- **`extract`** is a `cork-icon` command, with options rather than positional arguments: `npx cork-icon extract icons.json --format js --out-dir src`. Its `js` output is a module exporting the script tag as a string.
- **Elements** can be imported one at a time, e.g. `import '@ucd-lib/cork-icon/elements/cork-icon-button'`. Importing `@ucd-lib/cork-icon` still defines all of them.
- **`IconStore.getIcon(name, { returnContent: true })`** returns the SVG. It returned undefined before.
