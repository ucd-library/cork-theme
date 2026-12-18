# SPA Router Middleware

Changes from updating `@ucd-lib/spa-router-middleware` from 0.x to 1.0, which is likely part of this upgrade. spa-router-middleware isn't part of cork-theme, but it serves the app's HTML, and now includes the full-site loader that apps copied from one another. See its [reference](../../reference/extensions/spa-router-middleware/readme.md).

## Steps

1. Update `@ucd-lib/spa-router-middleware` to 1.0 or later: `npm install @ucd-lib/spa-router-middleware@^1.0.0`. It's now an ES module, and lists `express` 4 or later as a peer dependency.
2. If the server uses `require()`, change it to an import (see below).
3. Replace the app's copy of the loader with the package's (see below).
4. Optionally, add it with `app.use` (see below).
5. Replace the app's own reading of cork-kube's build info, and its bundle version, with the package's options (see below).
6. Check the Lbehavior changes below.

## ES module

1.0 is an ES module. The default import works as before, and there's a named one too:

```js
import spaMiddleware from '@ucd-lib/spa-router-middleware';
// or
import { spaMiddleware } from '@ucd-lib/spa-router-middleware';
```

A CommonJS server can only `require()` it on a Node version that supports requiring ES modules (20.19, or 22.12 and later).

## `app.use`

`spaMiddleware()` now returns an Express router, so it can be added like other middleware. Passing `app` in the options still works, and adds the router straight away.

```js
// before
spaMiddleware({ app, htmlFile, isRoot: true, appRoutes });

// after
app.use(spaMiddleware({ htmlFile, isRoot: true, appRoutes }));
```

Its paths are relative to where it's added, so `app.use('/books', spaMiddleware(...))` serves the app under `/books`.

## Full-site loader

Apps copied a `loader.html.js` module between them, passed it to `template()` and hid `#site-loader` once the app rendered. It's now in the package, as the `'library-logo'` loader. See the [reference](../../reference/extensions/spa-router-middleware/loaders.md).

1. Find the app's copy, and where it's used:

   ```
   grep -rnE "loader\.html|loaderHtml|site-loader" --include=*.js --include=*.html .
   ```

2. Delete the app's `loader.html.js`, and its import.
3. Remove it from the object `template()` gives, and set the `loader` option instead:

   ```js
   app.use(spaMiddleware({
     htmlFile,
     appRoutes,
     loader: 'library-logo',   // or true, for the default
     template: (req, res, next) => next({ title, bundle })
   }));
   ```

4. In the HTML file, change its placeholder (e.g. `{{loaderHtml}}`) to `{{loader}}`.
5. The loader's id is now `cork-site-loader`, and its classes start with `cork-site-loader__`. Update the code that hides it, e.g. in the app's main element:

   ```js
   document.querySelector('#cork-site-loader')?.remove();
   ```

## Build info and asset versions

cork-kube writes a JSON file into every image it builds, at `/cork-build-info/<image-name>.json`: the commit, tag, branch and so on. Apps read it themselves, each a little differently, e.g. a `corkBuild.js` class, or a few lines in `config.js`. They use it to show a version, and as the bundle's `?v=` for cache busting, falling back to the server's start time.

spa-router-middleware now does both. See [Build info and asset versions](../../reference/extensions/spa-router-middleware/guides/readme.md#build-info-and-asset-versions) in its readme.

Using the tag or branch as the bundle version is also a bug worth fixing: a branch name, e.g. `main`, stays the same from build to build, so browsers can keep an old bundle. `assetVersion` hashes the bundle instead, so the version changes exactly when the bundle does.

The file's `date` is the **commit's** time, not the build time. The file has no build time.

1. Find the app's code:

   ```
   grep -rnE "cork-build-info|corkBuild|bundleVersion" --include=*.js .
   ```

2. Add the options, with the image's name (the file's name, without `.json`) and the production bundle:

   ```js
   const isDev = config.app.isDevEnv;

   app.use(spaMiddleware({
     htmlFile,
     appRoutes,
     // APP_CONFIG.buildInfo: { name, tag, branch, commit, commitTime }, or null without the file
     buildInfo: 'reading-room',
     // a hash of the bundle; in dev, the request time, since the watch rebuilds it without a restart
     assetVersion: {
       files: [path.join(publicDir, 'js/dist/reading-room.js')],
       requestTime: isDev
     },
     template: () => ({
       // {{assetVersion}} works inside template values
       bundle: `<script src="/js/${isDev ? 'dev' : 'dist'}/reading-room.js?v={{assetVersion}}" defer></script>`
     })
   }));
   ```

3. Remove the app's bundle version, e.g. `bundleVersion` in `config.js`, and its use in `template`.
4. If the browser showed the version, e.g. from a `version` the app put in `getConfig`, use `APP_CONFIG.buildInfo` instead, e.g. `` `${buildInfo.tag || buildInfo.branch} (${buildInfo.commit})` ``, and remove the app's key.
5. If the server uses the build info elsewhere, e.g. in its startup log, use `readBuildInfo('reading-room')`, imported from `@ucd-lib/spa-router-middleware/build-info`, which returns the whole file, or null. Then delete the app's `corkBuild.js` or its equivalent.

Only the fields named in `buildInfo.fields` are sent to the browser: by default `name`, `tag`, `branch`, `commit` and `commitTime`. `commitTime` is the file's `date`. The rest of the file, e.g. `imageTag`, stays on the server. Send other fields only if they're safe to make public.

## LBehavior changes

- **Only GET and HEAD requests get the app.** Other methods on an app route, e.g. a POST to `/search`, go on to the next route instead of getting the HTML. Register any route that handles them as before.
- **`{{config}}` is escaped.** `<`, `>` and `&` in the JSON are written as `\u` escapes, so a value with `</script>` can't end the script. `APP_CONFIG` has the same values in the browser.
- **Values with `$` are inserted as they are.** Before, `$&` or `$'` in a template value or in config (e.g. a title) were treated as replacement patterns and mangled the page.
- **`getConfig` and `template` can return their data,** or a promise of it, instead of calling `next`. Calling `next` still works. If one throws or rejects, the error goes to Express's error handling, so the request no longer hangs.
- **`static.basePath`** is where to give the path for static files. `static.opts.basePath` still works. The options passed in are no longer changed.
- **The HTML file is read asynchronously,** still on each request.
- **A template value of `null` or `undefined`** is inserted as an empty string, not `'null'` or `'undefined'`.
