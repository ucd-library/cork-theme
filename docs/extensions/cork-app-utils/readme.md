# Cork App Utils with cork-theme

cork-theme doesn't depend on cork-app-utils, but its elements work with it when it's there. In a single-page app (SPA) that uses cork-app-utils with [cork-app-state](https://github.com/ucd-library/cork-app-state), several elements follow the app's location by themselves:

- [cork-header](../../reference/elements/cork-header.md) closes its open nav tray when the location changes. Turn this off with `no-app-state-close`.
- [cork-nav-sub-popover](../../reference/elements/cork-nav-sub-popover.md) closes its tray when the location changes. Turn this off with `no-app-state-close`.
- [cork-percentage-counter](../../reference/elements/cork-percentage-counter.md) restarts its animation on each new page, with `reset-on-app-state-update`.
- [cork-pager](../../reference/elements/cork-pager.md) needs no click handler when its links are handled by cork-app-state. See its "In a Lit SPA with cork-app-state" example.

In an SPA without cork-app-state, call each element's method from your router instead, e.g. `closeNavTray()` on `cork-header`.

## In your own elements

[AppStateController](../../reference/utils/controllers/AppStateController.md) calls back when cork-app-state's location changes. It finds the app state model through cork-app-utils' global registry, so your element doesn't import either package, and does nothing when cork-app-state isn't registered. Use it in elements that should work with or without cork-app-state.

To reach other models the same way, use `getModel()` and `getRegistry()` from [Registry](../../reference/utils/registry.md) (`@ucd-lib/cork-theme/utils/registry`). They return null when cork-app-utils, or the model, isn't there, and find the registry under both its current name and the misspelled one older cork-app-utils versions use.

In an app that always uses cork-app-utils, its own `LitCorkUtils` mixin is the usual way to connect elements to models: see the reference below.

## The app modal

cork-app-utils' [cork-app-modal](../../reference/extensions/cork-app-utils/elements/cork-app-modal.md) is built on cork-theme's [cork-modal](../../reference/elements/cork-modal.md). Use cork-app-modal for an app-wide modal opened through `CorkModalModel.show()`, and cork-modal directly for a modal written in a page's markup or an element's template.

## The app toasts

cork-app-utils' [cork-app-toast](../../reference/extensions/cork-app-utils/elements/cork-app-toast.md) is built on cork-theme's [cork-toast](../../reference/elements/cork-toast.md). Use cork-app-toast for an app-wide queue of toasts shown through `CorkToastModel.show()`, and cork-toast directly for a single toast in a page's markup or an element's template.
