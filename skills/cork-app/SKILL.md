---
name: cork-app
description: Build or extend a web app front end on the UC Davis Library's cork suite, with a build step - cork-theme (UC Davis styles and Lit elements), cork-app-utils (models, services and stores), cork-app-state (routing), cork-icon, spa-router-middleware and cork-app-build. Use when asked for a front end "based on the cork suite", a new UC Davis Library app, or to add pages, data, a cork-app-utils model, routes or elements to an app that uses @ucd-lib packages.
---

# A cork suite app

The UC Davis Library builds its web apps from one stack: cork-theme for the look, and small packages for data, routing, icons, serving and bundling. This skill sets up a new app on it, or extends an existing one. For a page without a build step (a static page, a CMS block, a single-file demo), use the `cork-page` skill instead. For the UI itself, which markup and elements to use, use `ucd-styles`.

## Before you start

**Find the docs.** They're markdown, and say more than this skill:
- If `@ucd-lib/cork-theme` is installed, read `node_modules/@ucd-lib/cork-theme/docs/`. They match the installed version. Each extension's reference is under `docs/reference/extensions/<name>/`.
- **If the project's `node_modules` lives in a container**, the installed docs are there, not on the host. Read them through the container:
  - Docker Compose (a compose file): `docker compose exec <service> cat node_modules/@ucd-lib/cork-theme/docs/<page>.md`.
  - Kubernetes with cork-kube (a `.cork-kube-config` file): `cork-kube pod exec <env> <service> -e "cat node_modules/@ucd-lib/cork-theme/docs/<page>.md"`, with the local environment, e.g. `local-dev`. Plain Kubernetes: `kubectl exec -n <namespace> deploy/<name> -- cat ...`.
  - Find the service names and working directory in the project's compose file, `.cork-kube-config`, scripts or readme.
- Otherwise read `https://cork-theme.library.ucdavis.edu/llms.txt`, which lists every page, and fetch the pages you need, e.g. `https://cork-theme.library.ucdavis.edu/docs/getting-started/build.md`.

**Follow the project you're in.** In an existing repo, first look at how it's built, and match it: its folders and file names, how it registers elements, routes and models, its code style, and any `AGENTS.md`, `CLAUDE.md` or readme. Put new files next to their neighbors, and copy the patterns of the existing code rather than the docs' examples. Use the docs' layout only for a new app, or where the repo has no pattern yet, and say when you've introduced one.

**Run things where the project runs them.** Many projects develop in containers, with `node_modules` kept there rather than on the host. Look for a compose file, a `.cork-kube-config` (cork-kube, the Library's Kubernetes tool), Kubernetes manifests or kustomize folders, or scripts that wrap `docker compose`, `cork-kube` or `kubectl`. Then install packages, run CLIs (`npx ...`), the server, the watch and builds in the container, the way the project's scripts or readme do. **Never run `npm install` on the host** for such a project: it creates a second `node_modules` that the container doesn't use. Edit source files on the host as usual, when they're mounted into the container.

- **Docker Compose:** `docker compose exec <service> npm install <pkg>`, `docker compose exec <service> npx cork-app-utils model book`, `docker compose logs -f <service>`.
- **Kubernetes with cork-kube** (local environment only, e.g. `local-dev` in `.cork-kube-config`):
  - run a command in a service's pod: `cork-kube pod exec local-dev <service> -e "npx cork-app-utils model book"`;
  - follow its logs: `cork-kube pod logs local-dev <service>`;
  - restart it: `cork-kube restart local-dev -s <service>`.
  
  cork-kube needs the project set up for the user first (`cork-kube project set`, and a gcloud account): it creates and switches gcloud configurations as it runs. If it reports a missing project or account, tell the user rather than setting it up yourself.

  Source is mounted into the pod only if the service has `sourceMounts`; otherwise code changes need the project's image build (e.g. `cork-kube build exec`) and a restart.
- **Kubernetes with kubectl** (no cork-kube, or it isn't set up), in the project's namespace and the local cluster's context (e.g. `docker-desktop`):
  - `kubectl --context <context> -n <namespace> exec deploy/<name> -- npx cork-app-utils model book`;
  - `kubectl ... logs -f deploy/<name>`;
  - `kubectl ... rollout restart deploy/<name>`.
- **Pods are disposable.** A package installed into a running pod is lost when the pod is replaced. Add dependencies to `package.json` (with `npm install <pkg>` in the pod, so the lockfile updates through the source mount, or by editing it), then rebuild or redeploy the way the project does. If the project doesn't say how, ask.
- **Only the local environment.** Don't run commands against shared environments (e.g. `staging`, `prod`, or a cloud cluster) unless the user asks. Check the current cluster first (`kubectl config current-context`), and ask before restarts, rebuilds or anything that deletes.

## A new app

Follow `getting-started/build.md`, step by step: it builds a whole app, file by file.
1. **Install** the packages; the app is an ES module app (`"type": "module"`).
2. **The server:** Express, with cork-icon's icon API and spa-router-middleware serving the app's page for each route.
3. **The build:** cork-app-build's webpack configs, a watch for development and a dist build.
4. **Styles, fonts and images:** the global stylesheet, and the theme's fonts and images (`getting-started/assets.md`).
5. **App state:** an `AppStateModel` and store from cork-app-state, with the app's routes.
6. **The main element:** `cork-header` and its navigation, and `cork-pages` to switch pages, rendered in the light DOM (`MainDomElementMixin`) so the global stylesheet reaches them.
7. **Data:** a model, service and store per kind of data.
8. **Run it:** the server and the watch side by side.

Ask the user for the app's name, its pages and its data before writing, if they haven't said. Ask, too, whether they develop in a container. If they do:
- add a development compose file: a service built from a Node image, the project folder bind-mounted, `node_modules` in a named volume so it stays in the container, and the app's port published;
- run every step that uses `node_modules` in that service (`npm install`, the `npx` commands, the server and the watch), with `docker compose exec`, or `docker compose run --rm` before it's up;
- say in the readme how to start it, and that `npm` runs in the container.

If the app will run on Kubernetes (e.g. deployed with cork-kube), its cluster config, a `.cork-kube-config` and kustomize folders, often lives in a separate deployment repo. Ask where, and follow what's there; don't invent cluster config. The app itself needs only its Dockerfile, as `getting-started/build.md` shows.

## Adding to an app

- **A page:** an element for the page, registered in the main element's `cork-pages`, a link in the menu, and its route in two places: the app's routes (cork-app-state) and the server's (spa-router-middleware's `appRoutes`), or loading its URL directly won't serve the app. In the page element, `AppComponentController` (`@ucd-lib/cork-app-state/controllers`) tells it when it's shown, e.g. to load its data. Give it a `ScrollController` too, and call `restore()` once its content has rendered, so back and forward return to where the user was; see its reference for pages, like searches, that should stay put when only their query changes.
- **Data:** a cork-app-utils model, service and store, e.g. `BookModel.get(id)`. Its CLI writes all three, as bare skeletons: `npx cork-app-utils model book`. In an app that already has models, copy a neighbor instead, so the new one matches. A request without parameters, such as a whole list, still needs an id for the store and for `checkRequesting`: use a fixed one, e.g. `'all'`. For searches, and ids made from several parameters, see cork-app-utils' reference. Elements reach models with `LitCorkUtils` and `this.BookModel`. For a simple request, handle what the model returns; see cork-app-utils' "Handling a response, or a callback" for when to use its events instead.
- **An element:** a Lit element, split into a class file and a template file (`npx cork-app-utils lit book-detail` writes both). Page-level elements render in the light DOM (`MainDomElementMixin`), where `:host` doesn't work: style them with their tag name, and start every rule with it, e.g. `book-detail .summary`, since the styles apply to the whole page; small, self-contained ones can use a shadow root and import the stylesheet partials they need (see `ucd-styles`).
- **Menus:** `cork-primary-nav` is the main menu, which `cork-header` opens in its tray, at every width. For a few top-level links shown in the header bar on larger screens, add `cork-nav-lite` as well (see the `cork-header` and `cork-nav-lite` reference).
- **Icons:** cork-icon, `<cork-icon icon="fas.book">`, with the iconset added to the app's icon list (`getting-started/icons.md`).
- **Modals and toasts:** cork-app-utils' `cork-app-modal` and `cork-app-toast`.

## Conventions

- JavaScript ES modules, no TypeScript. Lit for elements.
- Functions take options as an object, e.g. `getBook(id, opts={})`.
- JSDoc on classes, methods and functions.
- Colors from the theme's CSS variables only (`var(--ucd-blue)`), never hex values.
- Use a `cork-*` element where the theme has one, rather than building your own.

## Check it

Run the server and the watch (or the dist build), in the container if the project uses one, open the app in a browser, and check:
- the page renders with the UC Davis header and styles, and no console errors;
- each route shows its page, including after a reload on that URL;
- data loads, and errors show something sensible.

Say what you couldn't check, e.g. other browsers, or screen reader use.
