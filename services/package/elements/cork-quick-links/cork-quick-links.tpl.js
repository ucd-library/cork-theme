import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';

import miscCss from '@ucd-lib/cork-theme/styles/js/2_base_class/_misc.css.js';
import navQuickLinksCss from '@ucd-lib/cork-theme/styles/js/4_component/_nav-quicklinks.css.js';
import navQuickLinksButtonsCss from '@ucd-lib/cork-theme/styles/js/ucdlib-sass/_nav-quicklinks-buttons.css.js';
import navQuickLinksIconsCss from '@ucd-lib/cork-theme/styles/js/ucdlib-sass/_nav-quicklinks-icons.css.js';

export function styles() {
  const elementStyles = css`
    :host {
      display: block;
    }
    /* home-site: an icon in a link's markup replaces campus's icon, on the first three links (see NavController's icons).
       It's an empty box, with no baseline to line up, so it's centered, rather than on the baseline as campus's glyphs are */
    .nav-quicklinks--home-site li:nth-child(-n+3) .has-custom-icon {
      align-items: center;
    }
    .nav-quicklinks--home-site li:nth-child(-n+3) .has-custom-icon::before {
      content: "";
      width: 1em;
      height: 1em;
      flex-shrink: 0;
      background-color: currentColor;
      mask: var(--cork-nav-item-icon) center / contain no-repeat;
    }
  `;

  return [
    miscCss,
    navQuickLinksCss,
    navQuickLinksButtonsCss,
    navQuickLinksIconsCss,
    elementStyles
  ];
}

export function render() { 
  const baseClass = 'nav-quicklinks';
  const navClasses = {
    [baseClass]: true
  };
  for (const [key, value] of Object.entries(this._modifiers)) {
    navClasses[`${baseClass}--${key}`] = value;
  }
  return html`
    <nav class=${classMap(navClasses)} aria-label="${this.headerComponentLabel} menu">
      <ul class="menu" data-menu-name="menu-quick-links">
        ${this.ctl.nav.navItems.map(navItem => html`
          <li>${navItem.render({ iconClass: 'has-custom-icon' })}</li>`
        )}
      </ul>
    </nav>
  `;}