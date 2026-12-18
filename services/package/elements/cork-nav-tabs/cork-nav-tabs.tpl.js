import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';

import formsCss from '@ucd-lib/cork-theme/styles/js/1_base_html/_forms.css.js';
import tabsCss from '@ucd-lib/cork-theme/styles/js/4_component/_tabs.css.js';
import tabsButtonsCss from '@ucd-lib/cork-theme/styles/js/ucdlib-sass/_tabs-buttons.css.js';

/**
 * @description Styles for the cork-nav-tabs element: campus's tabs, with button tabs sized like link tabs, and each tab's icon.
 * @returns {Array} Lit css results.
 */
export function styles() {
  const elementStyles = css`
    :host {
      display: block;
    }
    /* an icon in a tab's markup, before its text, in the tab's color (see NavController's icons) */
    .tabs__item.has-custom-icon::before {
      content: "";
      width: 1em;
      height: 1em;
      margin-right: .5em;
      flex-shrink: 0;
      background-color: currentColor;
      mask: var(--cork-nav-item-icon) center / contain no-repeat;
    }
  `;

  return [
    formsCss,
    tabsCss,
    tabsButtonsCss,
    elementStyles
  ];
}

/**
 * @description Main render function for the cork-nav-tabs element: the top-level items, as tabs.
 * @returns {TemplateResult}
 */
export function render() {
  const listClasses = {
    'tabs': true,
    'tabs--secondary': this.secondary
  };
  return html`
    <nav aria-label=${this.navAriaLabel || 'Tabs'}>
      <ul class=${classMap(listClasses)}>
        ${this.ctl.nav.navItems.map(navItem => html`
          <li>${navItem.render({ classes: 'tabs__item', activeClass: 'tabs__item--active', iconClass: 'has-custom-icon' })}</li>`
        )}
      </ul>
    </nav>
  `;
}
