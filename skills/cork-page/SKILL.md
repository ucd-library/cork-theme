---
name: cork-page
description: Make a web page with UC Davis Library styles and cork-theme's elements without a build step, from one prebuilt bundle - a static page, a CMS block, a quick demo, or an AI agent's single-file page or Artifact. The cork-suite bundle also gives the page lit, cork-app-utils and cork-app-state for its own elements, models and routing, and cork-icon for icons. Use when asked for a UC Davis or cork-theme page, prototype or demo that can't have, or doesn't need, a build.
---

# A page without a build

cork-theme's docs site serves the whole theme prebuilt: one script tag registers every `cork-*` element, adds the global stylesheet, and loads the theme's fonts and images. A build step is better for a real app (see the `cork-app` skill); use this when a build isn't an option. For which markup and elements to use, use `ucd-styles`.

## Before you start

**Find the docs.** They're markdown, and say more than this skill:
- If `@ucd-lib/cork-theme` is installed, read `node_modules/@ucd-lib/cork-theme/docs/`.
- **If the project's `node_modules` lives in a container**, the installed docs are there, not on the host. Read them through the container:
  - Docker Compose (a compose file): `docker compose exec <service> cat node_modules/@ucd-lib/cork-theme/docs/<page>.md`.
  - Kubernetes with cork-kube (a `.cork-kube-config` file): `cork-kube pod exec <env> <service> -e "cat node_modules/@ucd-lib/cork-theme/docs/<page>.md"`, with the local environment, e.g. `local-dev`. Plain Kubernetes: `kubectl exec -n <namespace> deploy/<name> -- cat ...`.
  - Find the service names and working directory in the project's compose file, `.cork-kube-config`, scripts or readme.
- Otherwise read `https://cork-theme.library.ucdavis.edu/llms.txt`, which lists every page, and fetch the pages you need, e.g. `https://cork-theme.library.ucdavis.edu/docs/getting-started/bundles.md`.

Read `getting-started/bundles.md` before writing: it has every option.

**Follow the project you're in.** If the page joins an existing site or repo, match how its other pages are written and where they live, and any `AGENTS.md`, `CLAUDE.md` or readme.

## Choose the bundle

```html
<script src="https://cork-theme.library.ucdavis.edu/bundle?icon=cork"></script>
```

- **Standard bundle** (a regular script): for pages that only use the theme's elements and classes.
- **`cork-suite`** (an ES module): when the page needs its own Lit elements, models or views. It exports `lit`, cork-app-utils, cork-app-state and the theme's utils. Import everything from that one URL: importing `lit` or a cork library from anywhere else loads a second copy, which the theme's elements won't share.
- **Icons**, `icon=`: `cork` (preferred: `<cork-icon icon="fas.book">`, fetched from the docs site's icon API), `fa` (Font Awesome's SVG+JS: large, but needs nothing else), or none. See `getting-started/icons.md`.
- **Version:** pin `ver=` to an exact version for a page that should never change under you; leave it off for the newest.

## Restricted pages: Artifacts and self-hosting

A page that can load remote scripts, even a single HTML file, uses the bundle URL as above. A page that can only load its own files, such as an Artifact, can't load the bundle from the docs site. Follow bundles.md's "Self-hosting, and AI agent pages":
- download the bundle with `download` and an exact `ver`, and ship it with the page;
- use `icon=fa`: cork-icon fetches each icon from the docs site's API, which the page may not reach;
- ship the assets zip for the same version next to it, or add `no-fonts no-images` and accept system fonts and plain header backgrounds.

## Write the page

- Start from a whole-page example in the styles docs (`docs/styles/pages/`) if one fits, and use the `ucd-styles` skill for components, layout and colors.
- Use `cork-*` elements where the theme has one (the header, navigation, accordions, the pager), documented in `docs/reference/elements/`.
- Your own elements, with `cork-suite`: render page-level elements in the light DOM, so the global stylesheet reaches them (`MainDomElementMixin`, from the suite's utils).

## Check it

Open the page in a browser and check:
- the `cork-*` elements are defined (`customElements.get('cork-header')`) and rendered;
- the UC Davis fonts and colors are applied, and there are no console errors;
- it works at phone width.

Say what you couldn't check.
