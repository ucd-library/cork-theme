/**
 * @file Helpers for elements that put some of their children in named slots themselves, so authors don't have to write slot
 * attributes, e.g. an icon in a toast's icon slot. A child that already has a slot attribute is always left where the author put it.
 */

/**
 * @const ICON_SELECTOR
 * @description A CSS selector for icons: cork-icon, ucdlib-icon, and Font Awesome, as an element with Font Awesome's classes
 * (e.g. <i class="fa-solid fa-book">) or the svg that Font Awesome's SVG+JS mode replaces it with (svg.svg-inline--fa).
 * Doesn't match a plain svg: add one to the selector where a plain svg should count as an icon.
 * @example
 * import { ICON_SELECTOR } from '@ucd-lib/cork-theme/utils/slots';
 *
 * // icons, and any svg
 * const selector = `${ICON_SELECTOR}, svg`;
 */
export const ICON_SELECTOR = [
  'cork-icon', 'ucdlib-icon', 'svg.svg-inline--fa',
  '.fa-solid', '.fa-regular', '.fa-brands', '.fa-light', '.fa-thin', '.fa-duotone', '.fa-sharp',
  '.fa', '.fas', '.far', '.fab'
].join(', ');

/**
 * @function assignSlot
 * @description Puts direct children of an element that match a selector in a named slot, by giving them a slot attribute.
 * Children that already have a slot attribute are left alone. By default, only the first match is assigned, and only if no child
 * already has the slot. Call it when the element connects and when its children change, e.g. from a MutationObserverController.
 * @param {HTMLElement} host - The element whose children are assigned.
 * @param {String} selector - A CSS selector for the children to assign, e.g. ICON_SELECTOR.
 * @param {String} slot - The slot's name.
 * @param {Object} opts - Options.
 * @param {Boolean} opts.all - Assigns every match, even if the slot already has a child. Default: false
 * @returns {HTMLElement[]} The children assigned this time.
 * @example <caption>An icon slot</caption>
 * import { LitElement } from 'lit';
 * import { MutationObserverController } from '@ucd-lib/cork-theme/utils/controllers';
 * import { ICON_SELECTOR, assignSlot } from '@ucd-lib/cork-theme/utils/slots';
 *
 * class BookBadge extends LitElement {
 *   constructor() {
 *     super();
 *     this.ctl = {
 *       // runs when the element connects, and when its children change
 *       mutationObserver: new MutationObserverController(this, { childList: true }, () => assignSlot(this, ICON_SELECTOR, 'icon'))
 *     };
 *   }
 * }
 *
 * @example <caption>Every match</caption>
 * // every direct child button goes in the actions slot
 * assignSlot(this, 'button', 'actions', { all: true });
 */
export function assignSlot(host, selector, slot, opts={}) {
  if ( !opts.all && host.querySelector(`:scope > [slot="${slot}"]`) ) return [];
  const matches = [...host.querySelectorAll(`:scope > :is(${selector})`)].filter(el => !el.hasAttribute('slot'));
  const assigned = opts.all ? matches : matches.slice(0, 1);
  assigned.forEach(el => el.setAttribute('slot', slot));
  return assigned;
}
