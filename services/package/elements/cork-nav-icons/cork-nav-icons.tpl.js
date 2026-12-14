import { html, css } from 'lit';

import headerCss from '@ucd-lib/cork-theme/styles/js/4_component/_header.css.js';
import headerLinkButtonsCss from '@ucd-lib/cork-theme/styles/js/ucdlib-sass/_header-link-buttons.css.js';

/**
 * @description Styles for the cork-nav-icons element.
 * @returns {Array} Lit css results.
 */
export function styles() {
  const elementStyles = css`
    :host {
      display: block;
    }
    [hidden] {
      display: none !important;
    }
    .header__links-nav {
      display: flex;
      align-items: center;
    }
    /* each item's icon, from NavController (see NavItem's icon). cork-header shrinks it in its sticky bar */
    .header__link::before {
      mask-image: var(--cork-nav-item-icon);
      mask-size: var(--cork-header-link-icon-size, 55%);
    }
  `;

  return [
    headerCss,
    headerLinkButtonsCss,
    elementStyles
  ];
}

/**
 * @description Main render function for the cork-nav-icons element. Only items with an icon are rendered, each as just its icon,
 * named by its title.
 * @returns {TemplateResult}
 */
export function render() {
  const items = this.ctl.nav.navItems.filter(navItem => navItem.icon?.image);
  return html`
    <nav class="header__links-nav" aria-label=${this.headerComponentLabel} ?hidden=${!items.length}>
      ${items.map(navItem => navItem.render({ classes: 'header__link', iconOnly: true }))}
    </nav>
  `;
}
