import { LitElement } from 'lit';
import { render, styles } from "./cork-quick-links.tpl.js";

import { MutationObserverController, NavController } from '@ucd-lib/cork-theme/utils/controllers';
import { ICON_SELECTOR, assignSlot } from '@ucd-lib/cork-theme/utils/slots';
import { cssUrl, getIconSvg, svgToAccent, svgToDataUri } from '@ucd-lib/cork-theme/utils/assets';

const HEADER_ICON_ACCENTS = ['outline', 'fill'];
// Properties that tune the header icon's tray accent, and the svgToAccent() option each sets
const HEADER_ICON_ACCENT_OPTIONS = {
  headerIconAccentRotate: 'rotate',
  headerIconAccentScale: 'scale',
  headerIconAccentX: 'x',
  headerIconAccentY: 'y',
  headerIconAccentOpacity: 'opacity',
  headerIconAccentStrokeWidth: 'strokeWidth'
};

/**
 * @description A quick links menu component: a short list of links/buttons outside of the main navigation.
 * Add it as a child of the {@link cork-header} element.
 * @property {String} headerComponentLabel - Label for the menu, e.g. in the header's nav tray. Default: 'Quick Links'. Attribute: header-component-label.
 * @property {Boolean} highlight - Shows the first three links as large highlighted buttons. Attribute: highlight.
 * @property {Boolean} twoColumns - Shows the links in two columns, when there's room. Attribute: two-columns.
 * @property {Boolean} homeSite - Adds the ucdavis home site's icons to the first three links. Attribute: home-site.
 * An icon in one of those links' markup (a cork-icon, Font Awesome SVG+JS icon, or svg; see {@link NavController}) replaces its campus icon.
 * @property {String} headerIconAccent - How the header icon is drawn as the quick links tray's top left accent: 'outline' (the default,
 * like campus's lightning bolt) or 'fill' (the solid icon, fainter). Attribute: header-icon-accent.
 * @property {Number} headerIconAccentRotate - Degrees to turn the accent, clockwise. Default: -25, so a compact icon sweeps across the
 * tray's corner like campus's bolt; 0 leaves it upright. Attribute: header-icon-accent-rotate.
 * @property {Number} headerIconAccentScale - How much bigger to draw the accent, e.g. 1.5. Default: 1. Attribute: header-icon-accent-scale.
 * @property {Number} headerIconAccentX - Moves the accent right (or left, if negative), as a percentage of its width. Default: 0.
 * Attribute: header-icon-accent-x.
 * @property {Number} headerIconAccentY - Moves the accent down (or up, if negative), as a percentage of its height. Default: 0.
 * Attribute: header-icon-accent-y.
 * @property {Number} headerIconAccentOpacity - The accent's opacity, 0 to 1. Default: .3 for outline, .12 for fill.
 * Attribute: header-icon-accent-opacity.
 * @property {Number} headerIconAccentStrokeWidth - The outline's width, as a percentage of the icon's size. Default: 2.5.
 * Attribute: header-icon-accent-stroke-width.
 * @property {Object|null} headerIconImages - Read only. The header icon as CSS url() values, or null without one: toggle (the tray's toggle
 * button icon) and accent (the tray's accent). Set when the icon is read, before cork-header-icon-update fires.
 * @slot header-icon - An icon that replaces campus's lightning bolt in {@link cork-header}: on the quick links toggle buttons, and as the
 * tray's accent. Not rendered. A child cork-icon, svg, or Font Awesome icon is assigned here automatically. Font Awesome needs its SVG+JS
 * mode, which swaps the icon for an svg. Most of the accent sits behind the tray's links, and icons differ
 * in shape, so tune it per icon with the header-icon-accent-* attributes until enough of it shows. Changing the icon in place, e.g. a cork-icon's icon attribute,
 * isn't noticed: replace the element, or call updateHeaderIcon().
 * @slot - Links: a/button elements, or a ul/ol of li elements. Not an actual slot, but rather parsed and rendered into the shadow DOM by {@link NavController}. See its examples for the markup formats.
 * @event cork-header-icon-update - Fired when the header icon's images change, with them in detail.images (see headerIconImages).
 * Bubbles and is composed, for {@link cork-header}.
 * @event cork-nav-item-click - Fired when a rendered link or button is clicked, with the clicked item in detail.navItem. See {@link NavController}.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-quick-links';
 *
 * // or the class only, without registering the element:
 * import CorkQuickLinks from '@ucd-lib/cork-theme/elements/cork-quick-links/cork-quick-links.js';
 *
 * @example <caption>Use</caption>
 * <cork-quick-links highlight two-columns>
 *   <a href="/hours">Hours</a>
 *   <a href="/give">Give</a>
 *   <a href="/contact">Contact</a>
 *   <button>Chat with a librarian</button>
 * </cork-quick-links>
 *
 * @example <caption>Home site icons</caption>
 * <!-- icons in the first three links replace campus's; the third keeps its default -->
 * <cork-quick-links home-site highlight>
 *   <a href="/reading-room"><cork-icon icon="fas.book-open"></cork-icon>Reading Room</a>
 *   <a href="/write"><i class="fa-solid fa-feather"></i>Write to the editor</a>
 *   <a href="/give">Give</a>
 *   <a href="/contact">Contact</a>
 * </cork-quick-links>
 *
 * @example <caption>A header icon</caption>
 * <!-- a cork-icon, an svg, or a Font Awesome SVG+JS icon replaces the lightning bolt -->
 * <cork-quick-links header-component-label="Reading Room">
 *   <cork-icon icon="fas.book-open"></cork-icon>
 *   <a href="/reading-room/leave-it-to-psmith">Leave It to Psmith</a>
 *   <a href="/reading-room/right-ho-jeeves">Right Ho, Jeeves</a>
 * </cork-quick-links>
 *
 * <cork-quick-links header-icon-accent="fill">
 *   <i class="fa-solid fa-feather"></i>
 *   <a href="/write">Write to the editor</a>
 * </cork-quick-links>
 *
 * <!-- tuning the accent: smaller, and nudged right and down, so the open book shows in the tray's top row -->
 * <cork-quick-links header-icon-accent-scale=".8" header-icon-accent-x="10" header-icon-accent-y="10">
 *   <cork-icon icon="fas.book-open"></cork-icon>
 *   <a href="/reading-room">The reading room</a>
 * </cork-quick-links>
 *
 * <cork-quick-links>
 *   <svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/></svg>
 *   <a href="/shelf">The shelf</a>
 * </cork-quick-links>
 */
export default class CorkQuickLinks extends LitElement {

  static get properties() {
    return {
      headerComponentLabel: { type: String, attribute: 'header-component-label' },
      highlight: { type: Boolean},
      twoColumns: { type: Boolean, attribute: 'two-columns' },
      homeSite: { type: Boolean, attribute: 'home-site' },
      headerIconAccent: { type: String, attribute: 'header-icon-accent' },
      headerIconAccentRotate: { type: Number, attribute: 'header-icon-accent-rotate' },
      headerIconAccentScale: { type: Number, attribute: 'header-icon-accent-scale' },
      headerIconAccentX: { type: Number, attribute: 'header-icon-accent-x' },
      headerIconAccentY: { type: Number, attribute: 'header-icon-accent-y' },
      headerIconAccentOpacity: { type: Number, attribute: 'header-icon-accent-opacity' },
      headerIconAccentStrokeWidth: { type: Number, attribute: 'header-icon-accent-stroke-width' },
      _modifiers: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  /**
   * @description Lit shadow root options. delegatesFocus forwards focus() on the element to its first focusable control,
   * e.g. when cork-header opens its nav tray.
   */
  static get shadowRootOptions() {
    return { ...LitElement.shadowRootOptions, delegatesFocus: true };
  }

  constructor() {
    super();
    this.render = render.bind(this);
    this.headerComponentLabel = 'Quick Links';

    this.ctl = {
      nav: new NavController(this),
      mutationObserver: new MutationObserverController(this, { childList: true }, this._onChildListMutation)
    }

    this._modifiers = {};
    this.highlight = false;
    this.twoColumns = false;
    this.homeSite = false;
    this.headerIconAccent = 'outline';
    this.headerIconImages = null;
    this._headerIconBuild = 0;
  }

  /**
   * @description Standard Lit lifecycle method.
   * @param {Map} props - Map of changed properties and their previous values
   */
  willUpdate(props) {
    if ( props.has('headerIconAccent') && !HEADER_ICON_ACCENTS.includes(this.headerIconAccent) ) {
      this.headerIconAccent = 'outline';
    }
    // the first render's values are read when the host connects, by _onChildListMutation
    const accentProps = ['headerIconAccent', ...Object.keys(HEADER_ICON_ACCENT_OPTIONS)];
    if ( this.hasUpdated && accentProps.some(prop => props.has(prop)) ) {
      this.updateHeaderIcon();
    }
    const modifiers = {
      highlight: 'highlight',
      twoColumns: 'two-columns',
      homeSite: 'home-site'
    }
    for (const [prop, modifier] of Object.entries(modifiers)) {
      if (props.has(prop)) {
        this._modifiers = {
          ...this._modifiers,
          [modifier]: this[prop]
        }
      }
    }
  }

  /**
   * @description Callback for MutationObserverController, which also runs when the host connects. Puts the first direct child
   * icon or svg in the header-icon slot, and redraws the header icon.
   */
  _onChildListMutation(){
    assignSlot(this, `${ICON_SELECTOR}, svg`, 'header-icon');
    this.updateHeaderIcon();
  }

  /**
   * @description Reads the header-icon slot's icon, and sets headerIconImages from it: the icon as a data URI, and the tray accent
   * made from it (see headerIconAccent). Fires cork-header-icon-update if they changed. Called for you when the children or
   * headerIconAccent change; call it after changing the icon in place, e.g. a cork-icon's icon attribute.
   * @returns {Promise<Object|null>} headerIconImages.
   */
  async updateHeaderIcon(){
    const build = ++this._headerIconBuild;
    const icon = this.querySelector(':scope > [slot="header-icon"]');
    let images = null;
    try {
      const svg = await getIconSvg(icon);
      if ( svg ) {
        images = {
          toggle: cssUrl(svgToDataUri(svg)),
          accent: cssUrl(svgToDataUri(svgToAccent(svg, this._headerIconAccentOptions())))
        };
      }
    } catch (e) {
      images = null;
    }

    // a newer call started while this one waited for the icon
    if ( build !== this._headerIconBuild ) return this.headerIconImages;
    if ( JSON.stringify(images) === JSON.stringify(this.headerIconImages) ) return images;
    this.headerIconImages = images;
    this.dispatchEvent(new CustomEvent('cork-header-icon-update', { detail: { images }, bubbles: true, composed: true }));
    return images;
  }

  /**
   * @description The options for svgToAccent(), from headerIconAccent and the other accent properties. Unset or invalid numbers are
   * left out, so svgToAccent's defaults apply.
   * @returns {Object}
   */
  _headerIconAccentOptions(){
    const opts = { style: this.headerIconAccent };
    for ( const [prop, option] of Object.entries(HEADER_ICON_ACCENT_OPTIONS) ) {
      if ( Number.isFinite(this[prop]) ) opts[option] = this[prop];
    }
    return opts;
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-quick-links'
   */
  static define(tagName='cork-quick-links'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
