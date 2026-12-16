---
name: campus-style-docs
description: Write or update cork-theme's campus styles docs (docs/styles/), which show app developers how to use campus's markup, from campus's Pattern Lab patterns. Use after merging campus styles (merge-upstream-styles.sh), when `styles patterns --check` reports unmapped or changed patterns, or when asked to write, fix or extend a styles docs page.
metadata:
  internal: true
---

# Campus styles docs

`docs/styles/` documents the UC Davis campus styles for app developers and their AI agents: for each component family, the markup to write, its variants and classes, and what cork-theme offers instead. It's published on the docs site (`/styles`) and in the npm package.

The source of truth is campus's Pattern Lab repo. Its templates, data and helpers are synced with the Sass into `upstream/` (see `devops/cmds/lib/upstream-styles.sh`), and rendered to plain HTML by a package-tools command. Write examples from that rendered HTML, never from memory or by reading the `.hbs`.

## Files

- `upstream/patterns/`, `upstream/data/`, `upstream/helpers/`: campus's Pattern Lab source, synced. Don't edit.
- `upstream/rendered/`: the rendered HTML, one file per pattern and variant, with `index.json`. Gitignored; regenerate it.
- `docs/styles/_map.json`: the coverage map. Every campus pattern, and where the docs cover it:
  - `page`: the page that documents it, under `docs/styles/`;
  - `element`: a `cork-*` element replaces its markup. The `page` then summarizes the element, and doesn't document campus's markup;
  - `skip`: why it isn't documented, e.g. "Drupal comments";
  - `hash`: set when its page was last written, to spot campus changes.
- `docs/styles/<category>/<page>.md`: the pages. `docs/styles/readme.md` is the index.
- `docs/upstream-styles-bugs.md`: the running list of campus's bugs. Add to it as you find them.
- `references/page-template.md`: the page template and the writing rules. **Read it before writing a page.**
- `references/categories.md`: the categories, and how to place a new pattern.

## Commands

Run from the repo root, with the local dev container up:

```bash
./devops/cmds/run-package-tool.sh styles patterns                # render upstream/patterns to upstream/rendered
./devops/cmds/run-package-tool.sh styles patterns --check        # what the docs are missing, or what campus changed
./devops/cmds/run-package-tool.sh styles patterns --stamp <ids>  # mark patterns' pages as up to date
./devops/cmds/run-package-tool.sh docs run-all                   # regenerate llms.txt and the rest of the docs
```

## After a campus merge

1. Merge campus's update as the repo readme describes (`check-upstream-styles.sh`, then `merge-upstream-styles.sh`).
2. Run `styles patterns --check`. It renders the patterns, then lists:
   - **patterns not in the map:** new patterns. Place each one (see `references/categories.md`), then document it;
   - **pages that don't exist:** write them;
   - **patterns that changed since their page was written:** compare the new render (`upstream/rendered/...`) with the page's example, and update the markup, classes and descriptions to match. Also read the Sass diff for those components (`git diff <previous merge> -- services/package/styles/sass`), for modifiers that changed without a markup change.
3. For each page you wrote or updated, run `styles patterns --stamp` with its patterns' ids.
4. Run `--check` again: it should report nothing.
5. Run `docs run-all`, then look at the pages on the docs site (`http://localhost:3000/styles/...`).

## Writing a page

1. List the page's patterns: `jq -r '.patterns | to_entries[] | select(.value.page == "content/buttons.md") | .key' docs/styles/_map.json`.
2. For each, read its rendered HTML and its variants (`upstream/rendered/<level>/<group>/<file>[~variant].html`), and its Sass partial (`services/package/styles/sass/`), for the classes and modifiers, including any the demo doesn't show.
3. Write the page from `references/page-template.md`.
4. **Check it renders as you describe.** Put the page's HTML examples in a scratch page with `services/package/styles/css/style-ucdlib.css`, and screenshot it, e.g. with headless Chrome. Swap image paths for placeholders. Shapes, colors, which elements show and when, and what needs Font Awesome, are easy to get wrong from the Sass alone.
5. Stamp its patterns (`--stamp`).

## Things to watch for

- **Campus has bugs.** In its sample data (e.g. a template prints a list of objects as `[object Object]`): replace them with sensible text, and don't document them. In its CSS (e.g. a class with no styles, or one that's overridden): document what really happens, not what campus intended. Either way, add the bug to `docs/upstream-styles-bugs.md`, and after a campus merge, update or remove entries campus has fixed.
- **Demo repetition:** campus shows most button variants for `<a>`, `<button>` and `<input>`. Show one, and say the class works on all three.
- **Font Awesome:** some components draw icons from Font Awesome classes with CSS (e.g. `btn--icon`), which needs Font Awesome's webfont CSS; others use the global stylesheet's built-in icons (`icon icon--location`). Check which, and say so. Where cork-icon has an equivalent, point to it first: e.g. its `cork-prefixed-icon-button` and `cork-icon-button` for icon buttons.
- **Elements:** if the map gives a pattern an `element`, link to its page in `docs/reference/elements/`, with a minimal snippet from its JSDoc. Don't document campus's markup for it.
- **Interactive examples:** fence complete examples as ` ```html preview `, so the docs site can show and edit them (see the template's rules). Check a few on the docs site: click Show example, and see it renders as the page says.
- **Category brand colors:** many components take a brand color from a class. Link to `../utilities/category-brand.md` rather than repeating the list.
