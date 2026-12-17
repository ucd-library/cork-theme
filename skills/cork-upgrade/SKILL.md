---
name: cork-upgrade
description: Upgrade a front end from the UC Davis Library's old theme (@ucd-lib/theme-elements, @ucd-lib/theme-sass, ucd-theme-* and ucdlib-* elements) to cork-theme, and its cork packages (cork-app-utils, cork-app-state, cork-icon, cork-app-build, spa-router-middleware) to the versions that go with it. Also for later cork-theme upgrades that have an upgrade guide. Use when asked to upgrade, migrate or move an app to cork-theme or the cork suite.
---

# Upgrading to cork-theme

cork-theme replaces `@ucd-lib/theme-elements` and `@ucd-lib/theme-sass`, and comes with new major versions of the other cork packages. The upgrade guides list every change an app has to make, topic by topic, with what to search for and before-and-after code. This skill is how to work through them on a real app: survey first, then one topic at a time, checking the app still builds after each.

## Before you start

**Find the docs.** Read the guides for the version you're upgrading *to*:
- before cork-theme is installed: `https://cork-theme.library.ucdavis.edu/docs/upgrade-guides/readme.md`, and the pages it links (`llms.txt` lists every page);
- once it's installed: `node_modules/@ucd-lib/cork-theme/docs/upgrade-guides/`, which match that version.
- If `node_modules` lives in a container, read them through it (`docker compose exec <service> cat ...`, or `cork-kube pod exec` / `kubectl exec` for Kubernetes).

**Follow the project you're in.** Keep its folders, naming and code style; change what the guides require, not more. Don't refactor along the way.

**Run things where the project runs them.** If it develops in Docker Compose or Kubernetes, install packages and run builds in the container, never `npm install` on the host. The `cork-app` skill's "Run things where the project runs them" has the commands. In Kubernetes, dependency changes go in `package.json` and through the project's own rebuild; work in the local environment only.

**Work on a branch**, if the project uses git, and don't commit unless the user asks. Suggest a commit per topic, so each step can be reviewed or undone.

## 1. Survey

Search the app's source (not `node_modules`) for everything the guides cover, e.g.:

```bash
grep -rn --exclude-dir=node_modules -E "@ucd-lib/theme-(elements|sass)" .
grep -rhoE --exclude-dir=node_modules "<(ucd-theme|ucdlib)-[a-z-]+" . | sort | uniq -c
```

Also note the versions of `@ucd-lib/cork-app-utils`, `cork-app-state`, `cork-icon`, `cork-app-build` and `spa-router-middleware` in `package.json`, and how the app loads its styles, fonts and images.

**Does the app compile the theme's Sass?** Look for `.scss` files that `@use` or `@import` `@ucd-lib/theme-sass`, and for `sass` or `sass-loader` in `package.json` or the build config. If it does, **ask the user whether to keep a Sass build** before planning around it. Most apps are better off with cork-theme's built stylesheet and Lit modules, which need no Sass build. A Sass build is only worth keeping to change campus's Sass variables, or to build part of the stylesheet. It also loses the theme's embedded images and image properties, and its changes don't reach inside the `cork-*` elements. Say which of those the app seems to rely on, recommend one, and point to `getting-started/sass.md`. If they keep it, follow that page; if not, replace the Sass with the built stylesheet (the Stylesheets and Lit Styles topics) and remove the Sass tooling only if nothing else in the app uses it, e.g. the app's own `.scss`.

Map what you found to the guide's topics, and **show the user the plan before changing anything**: the topics that apply, in order, the files each touches, and anything the guides don't cover.

## 2. Work through the topics

In the order the guide lists them. For each:
1. Read its page.
2. Make its changes everywhere the survey found them. Use the page's search terms to be sure you got them all.
3. Build the app (the project's dev or dist build). Fix what broke before moving on.

Packages: install `@ucd-lib/cork-theme` at the start. Bring every cork package up to the versions the guides describe, even where cork-theme would accept an older one, e.g. cork-app-state 4.0 (cork-theme also accepts 3.x): the guides, docs and skills assume them, and a later upgrade would mean a second pass through the same files. Update each other cork package in its own topic, so one change breaks at a time; if updating one breaks the build before its topic (e.g. cork-app-build's new webpack configs), do that topic next. Remove `@ucd-lib/theme-elements` and `@ucd-lib/theme-sass` only at the end, once nothing references them.

Things the guides say aren't moving (e.g. `BreakPointsController`) or that have no replacement yet: follow what the guide says to use instead; if it says nothing, stop and ask the user rather than inventing a replacement.

Some changes are the user's decision, and the guides say so, e.g. where the old branding bar's links go (header links, the main nav, or quick links). Ask, with the guide's options and your suggestion for each item, and carry on with other topics while you wait.

## 3. Check it

- **Nothing left behind:** the survey's searches find nothing in the app's source.
- **It builds** without new warnings, and **it runs:** open its pages in a browser, with no console errors, the header and navigation working, and each replaced element behaving as before.
- **Look at it:** campus's styles were redesigned since the old theme, so some differences in look are expected. Note them for the user rather than "fixing" them with custom CSS.

## 4. Report

Tell the user, per topic, what changed; anything you couldn't upgrade or weren't sure of, with file and line; what you checked; and what a person still needs to check (the look of each page, other browsers, keyboard and screen reader use).
