# Cork App Build

Changes from updating `@ucd-lib/cork-app-build` from 0.x to 1.0, which is likely part of this upgrade. cork-app-build isn't part of cork-theme, but it builds the app's bundle, and now includes a loader for code-split bundles. See its [reference](../../reference/extensions/cork-app-build/readme.md).

## Steps

1. Update `@ucd-lib/cork-app-build` to 1.0 or later: `npm install --save-dev @ucd-lib/cork-app-build@^1.0.0`. It's now an ES module, and lists `webpack` 5 as a peer dependency.
2. Update the webpack configs (see below). They're usually `webpack-watch.config.js` and `webpack-dist.config.js`, with a shared `webpack-utils.js`:

   ```
   grep -rln "cork-app-build" --include=*.js --exclude-dir=node_modules .
   ```

3. Check the app's `.html`, `.css` and image imports still build (see below).
4. Replace the app's own `BundleLoader`, if it has one (see below).

## Configs

The config files themselves need to be ES modules (`.mjs`, or `"type": "module"` in the nearest `package.json`). The default import works as before, and there are named ones:

```js
import corkAppBuild from '@ucd-lib/cork-app-build';   // corkAppBuild.watch(), corkAppBuild.dist()
// or
import { watch, dist } from '@ucd-lib/cork-app-build';
```

`watch()` and `dist()` now return one webpack config, not an array, and don't change the options passed in.

| Was | Now |
| --- | --- |
| `preview` (watch), `dist` (dist) | `outputDir`. The old names still work. |
| `modern` | `filename`. The old name still works. |
| `ie` | Removed. It did nothing since 0.5. |
| `watch(config, true)` | Removed. The second argument did nothing. |
| Deleting the output folder yourself, e.g. `removeJsDir()` | `clean: true`. Only on a folder that holds nothing but the bundle. |
| Finding the `css-loader` rule to set `url: false`, e.g. `addCssLoader()` | `cssUrls: false` |
| Setting `config.snapshot.managedPaths` so the watch sees linked packages | `watchPackages: ['@ucd-lib/cork-app-utils', ...]` |

```js
// before
let config = corkAppBuild.watch({ root, entry, preview: jsDir, modern: 'book-app.js', clientModules });
if ( !Array.isArray(config) ) config = [config];
config.forEach(conf => webpackUtils.addCssLoader(conf));
export default config;

// after
export default watch({ root, entry, outputDir: jsDir, filename: 'book-app.js', clientModules, clean: true, cssUrls: false });
```

## Imports

- **Polyfills are no longer added** to the bundle (intersection-observer, `Array.prototype.flat` and `globalThis`, for iOS 11). Every browser that can run the bundle has them.
- **`.html` imports work again.** html-loader's options were out of date, so importing an `.html` file failed the build.
- **`.css` imports** are still a string as the default export, now from css-loader itself (`to-string-loader` is gone).
- **Images and fonts** use webpack's asset modules instead of `url-loader`: still inlined under 10 KB, and otherwise written next to the bundle.

## BundleLoader

Apps that split pages into bundles copied a `BundleLoader` between them. It's now in the package, as [BundleLoader](../../reference/extensions/cork-app-build/BundleLoader.md). The difference: each bundle gives its own `load` function, with the `import()` written in the app (webpack has to see each bundle's path).

1. Find the app's copy:

   ```
   grep -rn "BundleLoader\|loadForPage" --include=*.js --exclude-dir=node_modules .
   ```

2. Replace it with the package's, adding a `load` to each bundle:

   ```js
   import { BundleLoader } from '@ucd-lib/cork-app-build/client';

   export default new BundleLoader([
     {
       name: 'admin',
       pages: ['admin-books', 'admin-book'],
       load: () => import(/* webpackChunkName: "admin" */ '../bundles/admin.js')
     }
   ]);
   ```

3. `loadForPage()` now resolves `true` (not the module) when it loaded the bundle, so `if ( await bundles.loadForPage(page) )` works as before. Then fire the update again, as before:

   ```js
   if ( await bundles.loadForPage(e.page) ) {
     const store = this.AppStateModel.store;
     store.emit(store.events.APP_STATE_UPDATE, e);
     return;
   }
   ```

A bundle that fails to load is logged and tried again on the next visit; before, it was marked loaded and never retried.
