# Tabs

Two kinds: **navigation tabs**, a row of links or buttons for moving between related pages or views, and a **tab panel**, which switches between blocks of content on one page. For navigation tabs, use [`cork-nav-tabs`](#navigation-tabs).

## With cork-theme

- **cork-nav-tabs** carries its own styles: import the element, `@ucd-lib/cork-theme/elements/cork-nav-tabs`.
- **The tab panel** is built on Web Awesome's tab elements, which your app installs and imports (see [Tab panel](#tab-panel)). The global stylesheet, `style-ucdlib.css`, styles them. In a Lit element's shadow DOM, import `@ucd-lib/cork-theme/styles/js/4_component/_tab-panel.css.js`.

## Navigation tabs

Use [`cork-nav-tabs`](../../reference/elements/cork-nav-tabs.md) rather than campus's markup: campus's tab bar, with the current item highlighted. It's the bar only; the content below it is up to your page. Mark the current item with `data-active`. Links go to other pages; buttons fire `cork-nav-item-click` for your app to switch views.

```html preview
<cork-nav-tabs>
  <ul>
    <li data-active><a href="#">Overview</a></li>
    <li><a href="#">Holdings</a></li>
    <li><a href="#">Citations</a></li>
  </ul>
</cork-nav-tabs>
```

`secondary` gives campus's secondary tabs: a transparent bar with a bottom border, and smaller text.

```html preview
<cork-nav-tabs secondary>
  <a href="#" data-active>Summer Lightning</a>
  <a href="#">Heavy Weather</a>
  <a href="#">Leave It to Psmith</a>
</cork-nav-tabs>
```

## Tab panel

Tabs that switch between panels of content on the same page, with no page load. Campus builds them from [Web Awesome](https://webawesome.com)'s `wa-tab-group`, `wa-tab` and `wa-tab-panel`, and styles them: white tabs on a light gray bar, the active one blue with white text, and gold on hover.

Web Awesome isn't included in cork-theme. Install it (`npm install @awesome.me/webawesome`, version 3.15 or later), and import the three elements:

```js
import '@awesome.me/webawesome/dist/components/tab-group/tab-group.js';
import '@awesome.me/webawesome/dist/components/tab/tab.js';
import '@awesome.me/webawesome/dist/components/tab-panel/tab-panel.js';
```

Each `wa-tab`'s `panel` names the `wa-tab-panel` it shows; the group's `active` sets the one shown first.

```html
<wa-tab-group active="letters">
  <wa-tab panel="letters">Letters</wa-tab>
  <wa-tab panel="photographs">Photographs</wa-tab>
  <wa-tab panel="records">Estate Records</wa-tab>
  <wa-tab panel="pigs" disabled>Prize Pigs</wa-tab>

  <wa-tab-panel name="letters"><p>Lord Emsworth's correspondence, 1915 to 1975.</p></wa-tab-panel>
  <wa-tab-panel name="photographs"><p>The castle, its gardens, and the Empress of Blandings.</p></wa-tab-panel>
  <wa-tab-panel name="records"><p>Estate accounts and the household books.</p></wa-tab-panel>
  <wa-tab-panel name="pigs"><p>Not yet catalogd.</p></wa-tab-panel>
</wa-tab-group>
```

Campus's styles target `wa-tab`'s `tab` part, which Web Awesome 3.15 has but early 3.x versions (e.g. 3.1) don't: with those, the tabs keep Web Awesome's own look.

## Accessibility

- **cork-nav-tabs** is a `<nav>` labeled "Tabs", and gives the active item `aria-current`. Set `nav-aria-label` to say what the tabs are for, e.g. "Record sections", especially if the page has more than one set.
- **Navigation tabs or a tab panel?** Use cork-nav-tabs when each tab is a page or a URL; use the tab panel only for content on the same page. Web Awesome's tab group handles the tab roles and arrow-key navigation itself.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/navigation/tabs.hbs`, `01-molecules/components/26-tab-panel.hbs`
- Sass: `services/package/styles/sass/4_component/_tabs.scss`, `_tab-panel.scss`
