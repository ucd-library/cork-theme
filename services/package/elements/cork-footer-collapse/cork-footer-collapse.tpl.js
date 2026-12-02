import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';

import { HeadingController } from '@ucd-lib/cork-theme/utils/controllers';

import navFooterCss from '@ucd-lib/cork-theme/styles/js/4_component/_nav-footer.css.js';
import footerTitleCss from '@ucd-lib/cork-theme/styles/js/ucdlib-sass/_footer-title.css.js';

/**
 * @description Styles for cork-footer-collapse, and elements that extend it, e.g. cork-nav-footer:
 * campus's footer heading styles for the title, campus's nav-footer styles, and the collapsed title's toggle button.
 * @returns {CSSResult[]}
 */
export function styles() {
  const elementStyles = css`
    :host {
      display: block;
    }

    /* Collapsed, the title holds a button, which takes campus's title layout, hover color and plus icon,
    so the whole row, icon included, toggles the content */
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

    /* Campus hides the collapsed content with display: none. Here the element hides and slides it, with inline styles */
    .nav-footer--collapse .nav-footer__menu {
      display: block;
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
    footerTitleCss,
    navFooterCss,
    elementStyles
  ];
}

/**
 * @description Renders the title: a toggle button for the element with id="content" when collapsible, otherwise a plain title.
 * Shared with elements that extend cork-footer-collapse, e.g. cork-nav-footer. Call with the element as this.
 * @returns {TemplateResult|String}
 */
export function renderTitle() {
  const titleClasses = {
    'nav-footer__title': true,
    'visually-hidden': this._titleHidden
  };
  if ( !this._collapsible ) return this.ctl.heading.render({ classes: titleClasses });
  return this.ctl.heading.render({
    classes: titleClasses,
    linkClasses: 'nav-footer__toggle',
    button: true,
    ariaExpanded: String(this.open),
    ariaControls: 'content'
  });
}

/**
 * @description Campus's nav-footer wrapper classes, with the collapse modifier when the element is collapsible. Call with the element as this.
 * @returns {Object} A classMap object.
 */
export function wrapperClasses() {
  return {
    'nav-footer': true,
    'nav-footer--collapse': !!this._collapsible
  };
}

export function render() {
  return html`
    <div class=${classMap(wrapperClasses.call(this))}>
      ${renderTitle.call(this)}
      <div id="content" class="nav-footer__menu">
        <slot></slot>
      </div>
    </div>
  `;
}
