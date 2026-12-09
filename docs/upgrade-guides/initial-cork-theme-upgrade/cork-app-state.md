# Cork App State

Changes from updating `@ucd-lib/cork-app-state` from 3.x to 4.0, which is likely part of this upgrade. cork-app-state isn't part of cork-theme, but cork-theme's elements and controllers use its `AppStateModel` when it's registered. See its [reference](../../reference/extensions/cork-app-state/readme.md).

## Steps

1. Update `@ucd-lib/cork-app-state` to 4.0 or later: `npm install @ucd-lib/cork-app-state@^4.0.0`. It now lists `@ucd-lib/cork-app-utils` 6.0 or later as a peer dependency, so update that too if the app has an older one.
2. Check for code that relies on `AppStateModel.set()` emitting when nothing changed (see below):

   ```
   grep -rnE "AppStateModel\.set\(|AppStateStore\.set\(" --include=*.js src
   ```

3. Replace the app's own `AppComponentController` with cork-app-state's (see below).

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

## Other fixes

- `AppStateModel.init()` no longer throws when it's called without routes. Only links to the home route are handled then.
- `init()`'s `debug` option now works: `AppStateModel.init(routes, { debug: true })` logs each history change.
- With `init()`'s `homeRoute` option, e.g. `'/books'`, links to the home route are now handled with a trailing slash, query or hash too (`/books/`, `/books?q=jeeves`), not only the exact path.
