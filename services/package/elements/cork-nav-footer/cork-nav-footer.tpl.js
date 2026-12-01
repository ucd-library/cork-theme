import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';

import { HeadingController } from '@ucd-lib/cork-theme/utils/controllers';

import miscCss from '@ucd-lib/cork-theme/styles/js/2_base_class/_misc.css.js';
import navFooterCss from '@ucd-lib/cork-theme/styles/js/4_component/_nav-footer.css.js';

export function styles() {
  const elementStyles = css`
    :host {
      display: block;
    }

    /* Collapsed, the title holds a button, which takes campus's title layout, hover color and plus icon,
    so the whole row, icon included, toggles the links */
    .nav-footer--collapse .nav-footer__title {
      padding: 0;
    }
    .nav-footer--collapse .nav-footer__title::after {
      content: none;
    }
    .nav-footer__toggle {
      display: flex;
      align-items: center;
      gap: .5rem;
      width: 100%;
      margin: 0;
      padding: .75rem .5rem;
      border: none;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
      transition: background-color .3s ease-in-out;
    }
    .nav-footer__toggle:hover,
    .nav-footer__toggle:focus-visible {
      background-color: var(--brand-primary-80);
    }
    .nav-footer__toggle:focus-visible {
      outline: 2px solid var(--white);
      outline-offset: -2px;
    }
    /* The gap from the title is on the button, not padding here: the icon rotates around its box's center,
    so padding would swing it down and to the side when open */
    .nav-footer__toggle::after {
      --fa: "\\f067";
      margin-left: auto;
      color: var(--ucd-gold);
      content: var(--fa) / "";
      font-family: "Font Awesome 7 Free";
      font-weight: 900;
      transition: all .4s ease-in;
    }
    .nav-footer__toggle[aria-expanded="true"]::after {
      transform: rotate(135deg);
    }

    /* Campus hides the collapsed list with display: none. Here the element hides and slides it, with inline styles */
    .nav-footer--collapse .nav-footer__menu {
      display: block;
    }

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

    .visually-hidden {
      position: absolute !important;
      clip: rect(1px, 1px, 1px, 1px);
      overflow: hidden;
      width: 1px;
      height: 1px;
      padding: 0;
      border: 0;
      white-space: nowrap;
    }
  `;

  return [
    ...HeadingController.styles,
    miscCss,
    navFooterCss,
    elementStyles
  ];
}

export function render() {
  const collapsible = !!this._collapsible;
  const navClasses = {
    'nav-footer': true,
    'nav-footer--collapse': collapsible
  };
  const titleClasses = {
    'nav-footer__title': true,
    'visually-hidden': this._titleHidden
  };
  const heading = collapsible ?
    this.ctl.heading.render({
      classes: titleClasses,
      linkClasses: 'nav-footer__toggle',
      button: true,
      ariaExpanded: String(this.open),
      ariaControls: 'menu'
    }) :
    this.ctl.heading.render({ classes: titleClasses });

  const ariaLabel = this.navAriaLabel || this.ctl.heading.heading?.title || 'Footer';
  return html`
    <nav class=${classMap(navClasses)} aria-label=${ariaLabel}>
      ${heading}
      <ul id="menu" class="nav-footer__menu menu">
        ${this.ctl.nav.navItems.map(navItem => html`<li>${navItem.render()}</li>`)}
      </ul>
    </nav>
  `;
}
