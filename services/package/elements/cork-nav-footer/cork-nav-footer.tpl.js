import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';

import { styles as footerCollapseStyles, renderTitle, wrapperClasses } from '@ucd-lib/cork-theme/elements/cork-footer-collapse/cork-footer-collapse.tpl.js';

import miscCss from '@ucd-lib/cork-theme/styles/js/2_base_class/_misc.css.js';

export function styles() {
  const elementStyles = css`
    /* Button and unlinked items look like campus's links */
    .nav-footer__menu button,
    .nav-footer__menu span {
      display: block;
      padding: .5rem 0;
      color: var(--white);
      line-height: 1.3;
    }
    .nav-footer__menu button {
      width: 100%;
      margin: 0;
      border: none;
      background: none;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .nav-footer__menu button:hover {
      text-decoration: underline;
    }
  `;

  return [
    ...footerCollapseStyles(),
    miscCss,
    elementStyles
  ];
}

export function render() {
  const ariaLabel = this.navAriaLabel || this.ctl.heading.heading?.title || 'Footer';
  return html`
    <nav class=${classMap(wrapperClasses.call(this))} aria-label=${ariaLabel}>
      ${renderTitle.call(this)}
      <ul id="content" class="nav-footer__menu menu">
        ${this.ctl.nav.navItems.map(navItem => html`<li>${navItem.render()}</li>`)}
      </ul>
    </nav>
  `;
}
