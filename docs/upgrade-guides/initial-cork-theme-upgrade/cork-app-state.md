# Cork App State

Changes from updating `@ucd-lib/cork-app-state` from 3.x to 4.0. **Make it part of this upgrade.** cork-theme also accepts 3.x, so an app isn't forced to, but 4.0 is what cork-theme is built and documented against: it has the `AppComponentController`, `QueryStringController` and `ScrollController` that apps used to copy from one another, and the cork-theme docs and AI skills assume it. Upgrading later means a second pass through the same files. cork-app-state isn't part of cork-theme, but cork-theme's elements and controllers use its `AppStateModel` when it's registered. See its [reference](../../reference/extensions/cork-app-state/readme.md).

## Steps

1. Update `@ucd-lib/cork-app-state` to 4.0 or later: `npm install @ucd-lib/cork-app-state@^4.0.0`. It now lists `@ucd-lib/cork-app-utils` 6.0 or later as a peer dependency, so update that too if the app has an older one.
2. Check for code that relies on `AppStateModel.set()` emitting when nothing changed (see below):

   ```
   grep -rnE "AppStateModel\.set\(|AppStateStore\.set\(" --include=*.js src
   ```

3. Replace the app's own `AppComponentController` with cork-app-state's (see below).
4. Replace the app's own `QueryStringController` with cork-app-state's, and update the calls to it (see below).
5. Replace the app's own `ScrollController` with cork-app-state's, and update the calls to it (see below).

## `app-state-update` only fires when something changed

`AppStateStore.set()`, which `AppStateModel.set()` calls, used to compare the update with the whole app state, not with the values it was about to replace. Once the app state held any key besides `location` (e.g. `page`), every `set()` emitted `app-state-update`, even when its values were already set. Now it only emits if the app state changed.

So `_onAppStateUpdate` in elements, and cork-theme's `AppStateController`, no longer run for updates that change nothing. Navigating to a new location still emits as before.

If the app calls `set()` with the current values to make elements re-render, emit the event yourself instead, e.g. with a `refresh()` method on the app's `AppStateModel`:

```js
/**
 * @description Re-emits the current app state, so every listener runs again.
 */
refresh(){
  const state = this.store.data;
  this.store.emit(this.store.events.APP_STATE_UPDATE, state);
}
```

A `refresh()` that already emits the event itself, as above, works as before.

## AppComponentController

New in 4.0. It replaces the `AppComponentController` that apps copied from one another, which tells an element whether its page (the nearest element with a `page-id`) is the app's active page. See the [reference](../../reference/extensions/cork-app-state/AppComponentController.md).

1. Find the app's copy, and where it's imported:

   ```
   grep -rn "AppComponentController" --include=*.js src
   ```

2. Delete the app's copy, and change the imports:

   ```js
   import { AppComponentController } from '@ucd-lib/cork-app-state/controllers';
   ```

Its API is the same: `new AppComponentController(this)`, `isOnActivePage`, `parentPageId` and `parentPage`. One difference: the app's copy called `Registry.getModel('AppStateModel')` in its constructor, which throws if the element is created before the app's models are registered. The new one looks up the model when it's needed, so it doesn't throw.

## QueryStringController

New in 4.0. It replaces the `QueryStringController` that apps copied from one another, which keeps a typed copy of the URL's query string, e.g. a search page's filters, paging and sort. Its API has changed, and apps have had several versions of it, so check each call rather than searching for particular ones. See the [reference](../../reference/extensions/cork-app-state/QueryStringController.md).

1. Find the app's copy, and the elements that use it:

   ```
   grep -rln "QueryStringController" src
   ```

2. Delete the app's copy, and change the imports:

   ```js
   import { QueryStringController } from '@ucd-lib/cork-app-state/controllers';
   ```

3. In each element that uses it, find the calls to the controller (usually `this.ctl.qs` or similar), and change each one by what it does:

   | What the call does | In 4.0 |
   | --- | --- |
   | Set a param's whole value | `setParam(key, value, opts)` |
   | Add a value to the end of an array param | `addArrayValue(key, value, opts)` |
   | Insert a value into an array param at a position | `addArrayValue(key, value, { position })` |
   | Replace the value at a position in an array param | `setArrayValue(key, position, value, opts)` |
   | Move a value up or down an array param | `moveArrayValue(key, value, -1 or 1, opts)` |
   | Remove a value from an array param, or the value at a position | `removeArrayValue(key, value, opts)`, or `removeArrayValue(key, { position }, opts)` |
   | Remove a param | `deleteParam(key, opts)` |
   | Set the sort (the `sort` setter) | `setSort(value, opts)` |
   | Add or remove a sort field | `addSortField(field, isDesc, opts)`, `removeSortField(field, opts)` |
   | Go to a page | `setPage(page, opts)` |
   | Get the number of pages (`maxPages`) | `maxPage(totalItems)`, matching cork-pager's `max-page` |
   | Write the query to the URL | `setLocation()` |
   | Get the query for a request | `getQuery()`, which now returns a plain object. `getQuery({ asURLSearchParams: true })` returns URLSearchParams, the old default |
   | Get the query as it is in the URL (`originalQuery`) | `urlQuery` |
   | Wait for the query to sync, in `_onAppStateUpdate` | `await updateComplete` (unchanged) |

   `opts` is now `{ noReflect, noResetPage }` on every change. The old `reflect`, `resetPage` and `removeFalsey` options are gone, as are the array options on `setParam` (`append`, `position`, `update`, `increasePosition` and `decreasePosition`).

4. Check the behaviour changes:
   - **Changes are written to the URL by default.** Remove `reflect: true`. Where a change must wait, e.g. a filter form with an Apply button, pass `noReflect: true`, then call `setLocation()`. Changes made together, in the same block of code, are written once.
   - **Changes go back to page 1 by default,** except changing the page. Remove `resetPage: true`, and pass `noResetPage: true` where the page must stay.
   - **It syncs on every location change,** not only on its element's page, so the `alwaysSyncOnAppStateUpdate` option is gone. Keep checking `isOnActivePage` (with an `AppComponentController`) before making requests in `_onAppStateUpdate`.
   - **`getQuery()` returns a plain object by default,** which cork models take, instead of URLSearchParams. Where the app uses the result as a string, e.g. in a fetch URL, pass `{ asURLSearchParams: true }`. `getQuery(true)` still returns an object.
   - **`pageOffset` and `maxPage()` use the URL's `perPage`,** when there is one, instead of always the `perPage` option. The page size is `pageSize`.

5. If the app sets `types` after constructing the controller, e.g. once it knows which filters it has, that still works: `this.ctl.qs.types = { form: 'array' }` re-reads the current URL with the new types, so a `syncState()` call after it can go. `perPage` and `keys` can be set the same way.
6. Optional: set app-wide defaults once, where the app starts, instead of passing them to each controller:

   ```js
   QueryStringController.setDefaults({
     perPage: 25,
     types: { tags: 'array' },
     // if the app's URLs use other names than page, perPage and sort
     keys: { page: 'p', perPage: 'limit', sort: 'order' }
   });
   ```

## ScrollController

New in 4.0. It replaces the `ScrollController` that apps copied from one another. It now does the work by itself: a new page starts at the top, and back, forward and reload return to where you were, once the page calls `restore()`. Apps have had several versions of it, so check each call rather than searching for particular ones. See the [reference](../../reference/extensions/cork-app-state/ScrollController.md).

1. Find the app's copy, and the elements that use it:

   ```
   grep -rln "ScrollController" src
   ```

2. Delete the app's copy, and change the imports:

   ```js
   import { ScrollController } from '@ucd-lib/cork-app-state/controllers';
   ```

3. Remove `attachListener` from the controller in the app's main element. No element needs to own the listeners now: the first ScrollController sets them up. If the main element only had a ScrollController for that, remove it.
4. Remove `lastPage` and `lastLocation` from the app's `AppStateModel.set()`, unless something else uses them. The controller tracks the previous location itself.
5. In each element that uses it, change each call by what it does:

   | What the call does | In 4.0 |
   | --- | --- |
   | Scroll to where the page was left, or to the top (e.g. `scrollToLastPagePosition()`, or `scrollToTop()` on page changes) | `restore()`, once the page's content has rendered |
   | Get where the current page, or a page, was left (`lastPagePosition`, `lastPageHistory()`, `pageHistory()`, `queryEquals()`) | `getPosition(fullpath)`, by URL rather than by page |
   | Check how the page was reached, or what it came from | `navigation`: `{ type, from, to }` |
   | Scroll to the top | `scrollToTop()` |
   | Scroll to a position | `scrollToY(y)` |
   | Scroll to the host element, below the header (`scrollToTopOfElement()`) | `scrollToElement()`, or `scrollToElement(element)` for another element |
   | Read the current scroll position (`scrollY`) | `window.scrollY` |

6. Check the behaviour changes:
   - **The browser no longer restores scroll by itself.** The controller sets `history.scrollRestoration` to `'manual'`, since the browser restored before the page had rendered. Pages that don't call `restore()` stay where the window was, so remove any `window.scrollTo(0, 0)` on page changes and call `restore()` in each page instead.
   - **Positions are kept per URL, including the query,** not per page. Back to `/search?q=jeeves` returns to where that search was left, not where another search was. A position at the top is kept too.
   - **Positions survive a reload,** in sessionStorage.
   - **`scrollToElement()` leaves room for cork-header's sticky bar** by itself, through the page's `scroll-padding-top`, instead of a fixed 65px. An app with its own sticky header that doesn't set `scroll-padding-top` sets `ScrollController.setDefaults({ offset })`.
   - **`restore()` acts once per location change,** so it's safe to call from a handler that runs on every `app-state-update`. Pass `{ force: true }` to act again.
   - **For a page whose content comes from several components,** each loading its own data, call `restore({ waitForRequests: true })` from the page instead of wiring the components' data to it. It waits until all of cork-app-utils' requests are done (see cork-app-utils' `RequestTracker`, which needs the cork-app-utils release that adds it), then for the data to render.

## Other fixes

- `AppStateModel.init()` no longer throws when it's called without routes. Only links to the home route are handled then.
- `init()`'s `debug` option now works: `AppStateModel.init(routes, { debug: true })` logs each history change.
- With `init()`'s `homeRoute` option, e.g. `'/books'`, links to the home route are now handled with a trailing slash, query or hash too (`/books/`, `/books?q=jeeves`), not only the exact path.
