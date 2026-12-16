# Cork Theme Docs

Documentation for `@ucd-lib/cork-theme`. All links are relative, and a folder's `readme.md` is its index.

`@ucd-lib/cork-theme` is the UC Davis Library's brand theme for web applications. It's built on the official UC Davis styles, with Library additions on top, and provides:

- **Styles:**
  - The official Sass source.
  - Compiled stylesheets.
  - A Lit `css.js` partial for each Sass partial.
- **Elements and JS Utilities:** A UC Davis-branded Lit web component library.

- [Getting Started](getting-started/readme.md): overviews for developers and AI agents, e.g. using cork-theme without a build.
- [Styles](styles/readme.md): how to use the UC Davis campus styles: the markup, variants and classes for each component.
- [Reference](reference/readme.md): the elements and utils, generated from their JSDoc with `./devops/cmds/run-package-tool.sh docs jsdoc`, and the extensions, packages that work with cork-theme but are installed separately.
- Extension notes, in `extensions/<slug>/`: cork-theme's own notes about each extension, also shown on the extension's reference page.
- [llms.txt](llms.txt): every page above, with its URL on the docs site, in one list.

These docs are also in the npm package, under `node_modules/@ucd-lib/cork-theme/docs/`, for the installed version.
- [Upgrade Guides](upgrade-guides/readme.md): what apps must change when this package is updated.
- [Upstream Styles Log](upstream-styles-log.md): a record of each official UC Davis style update merged in.

