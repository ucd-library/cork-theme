# Getting Started

Overviews and guides on using cork-theme, the UC Davis Library's brand theme for web applications, for developers and AI agents.

## Installing

**Your app has a build step** (recommended) (cork-app-build, webpack, or similar): install the package, and import what you use.

  ```bash
  npm install @ucd-lib/cork-theme
  ```

  ```js
  import '@ucd-lib/cork-theme/elements/cork-header';
  ```

  See [With a Build: Setting Up an App](build.md) for a whole app, with the rest of the Library's stack.

**No build step**, when a build isn't an option: a static page, a CMS, a quick demo, or an AI agent's single-file page. Load a prebuilt bundle with one script tag. 

```html
<script src="https://cork-theme.library.ucdavis.edu/bundle?icon=cork"></script>
```

See [Without a Build: Prebuilt Bundles](bundles.md).

Use a build step if you can. A build has four advantages over a prebuilt bundle:

- **Size:** it ships only the elements you import, where a bundle carries every element.
- **Versions:** your lockfile pins the version, and you update it as you would any other dependency.
- **Your own code:** it shares one copy of `lit` and the cork libraries with the rest of your app.
- **Hosting:** it doesn't depend on the docs site being up. Bundles are for pages that can't have a build.


## For AI agents

Install cork-theme's skills into your project, so your agent knows how to build with the theme:

```bash
npx skills add ucd-library/cork-theme
```

| Skill | For |
| --- | --- |
| `cork-app` | An app with a build step, on the whole stack: cork-theme, cork-app-utils, cork-app-state, cork-icon, spa-router-middleware and cork-app-build |
| `cork-page` | A page without a build: a static page, a CMS block, a demo, or an agent's single-file page |
| `ucd-styles` | The UC Davis look: which campus markup and elements to use, layout, colors and accessibility |
| `cork-upgrade` | Moving an app from `@ucd-lib/theme-elements` and `@ucd-lib/theme-sass` to cork-theme, with the [upgrade guides](../upgrade-guides/readme.md) |

Then ask, e.g., "make me a front end based on the cork suite", or "add a page listing our new books, with UC Davis styles". The skills also ship in the npm package, in `node_modules/@ucd-lib/cork-theme/skills/`, matching the installed version.

- Every page of these docs is markdown, listed with its URL in [`/llms.txt`](/llms.txt).
- To build a demo page without a build step, with cork-theme and the cork libraries (`lit`, cork-app-utils, cork-app-state), use the cork-suite bundle: [Without a Build](bundles.md#cork-suite-your-own-elements-and-models). If your page can only load its own files, as an Artifact page can, see [Self-hosting](bundles.md#self-hosting-and-ai-agent-pages).

## Guides

- [With a Build: Setting Up an App](build.md): a new app with cork-theme and the rest of the stack (cork-app-utils, cork-app-state, cork-icon, spa-router-middleware, cork-app-build), file by file.
- [Images and Fonts](assets.md): where the theme's images and fonts load from, and how to set them up for your app.
- [Icons](icons.md): How to use icons in your application.
- [Compiling the Sass Yourself](sass.md): for the rare app that compiles cork-theme's Sass, e.g. to change campus's variables, rather than using the built stylesheets.
- [Without a Build: Prebuilt Bundles](bundles.md): cork-theme from one script tag, with your choice of icons; and cork-suite, which also exports `lit`, cork-app-utils and cork-app-state for your own code.
