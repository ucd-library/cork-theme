# Cork App Utils with cork-theme

cork-theme doesn't depend on cork-app-utils, but its elements work with it when it's there. In a single-page app (SPA) that uses cork-app-utils with [cork-app-state](https://github.com/ucd-library/cork-app-state), several elements follow the app's location by themselves:

- [cork-header](../../reference/elements/cork-header.md) closes its open nav tray when the location changes. Turn this off with `no-app-state-close`.
- [cork-nav-sub-popover](../../reference/elements/cork-nav-sub-popover.md) closes its tray when the location changes. Turn this off with `no-app-state-close`.
- [cork-percentage-counter](../../reference/elements/cork-percentage-counter.md) restarts its animation on each new page, with `reset-on-app-state-update`.
- [cork-pager](../../reference/elements/cork-pager.md) needs no click handler when its links are handled by cork-app-state. See its "In a Lit SPA with cork-app-state" example.

In an SPA without cork-app-state, call each element's method from your router instead, e.g. `closeNavTray()` on `cork-header`.

## In your own elements

[AppStateController](../../reference/utils/controllers/AppStateController.md) calls back when cork-app-state's location changes. It finds the app state model through cork-app-utils' global registry, so your element doesn't import either package, and does nothing when cork-app-state isn't registered. Use it in elements that should work with or without cork-app-state.

In an app that always uses cork-app-utils, its own `LitCorkUtils` mixin is the usual way to connect elements to models: see the reference below.
