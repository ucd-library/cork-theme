import { LitElement } from 'lit';
import { render, styles } from "./cork-accordion.tpl.js";

import { MutationObserverController } from '@ucd-lib/cork-theme/utils/controllers';

// Attribute on a title element that opens its item
const OPEN_ATTRIBUTE = 'data-open';

// Children that never render, e.g. a ScriptPropsController JSON script, and so aren't titles or content.
// Keep in sync with the pre-definition rule in styles/ucdlib-sass/_accordion.scss
const SKIPPED_ELEMENTS = 'script, style, template, link';

/**
 * @typedef {Object} AccordionItem
 * @description An item of a cork-accordion: a title and content pair from its light DOM.
 * @property {HTMLElement} title - The light DOM title element.
 * @property {HTMLElement} content - The light DOM content element.
 * @property {Boolean} open - Whether the item is open.
 * @property {Boolean} dataOpen - Whether the title had the data-open attribute when the light DOM was last parsed.
 */

/**
 * @description A component that displays a list of titles that each show and hide their content, rendered as accessible details/summary accordions, e.g. for FAQs.
 * 
 * @property {Boolean} faq - Uses Q/A FAQ style. Attribute: faq.
 * @property {Boolean} hideExpandAll - Hides the Expand All / Collapse All buttons, which are otherwise shown above the items
 * when there are two or more. Attribute: hide-expand-all.
 * @slot - Alternating title and content elements, e.g. divs: the first child is the first title, the second its content, and so on.
 * Each pair is one item, numbered from 0. With an odd number of children, the last title has no content and isn't shown.
 * script, style, template and link children are skipped, so they don't count as titles or content.
 * Add data-open to a title to open its item: on the first render it starts open; added or removed later, it opens or closes the item.
 * Titles are rendered inside a summary, which acts as a button, so don't put links or other interactive content in them.
 * @event cork-accordion-toggle - Fired when a title click opens or closes an item. Not fired for changes from code.
 * detail: index (the item's number), open (whether it's now open), title and content (its light DOM elements). Bubbles and is composed.
 * @event cork-accordion-toggle-all - Fired when the Expand All or Collapse All button is clicked. Not fired for changes from code.
 * detail.open: true for Expand All, false for Collapse All. Bubbles and is composed.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-accordion';
 *
 * // or the class only, without registering the element:
 * import CorkAccordion from '@ucd-lib/cork-theme/elements/cork-accordion/cork-accordion.js';
 *
 * @example <caption>Items</caption>
 * <cork-accordion>
 *   <div>How do I renew a book?</div>
 *   <div>Sign in to your <a href="/account">library account</a> and choose Renew.</div>
 * 
 *   <div>When is the library open?</div>
 *   <div>See our <a href="/hours">hours</a>.</div>
 * 
 *   <div>Title...</div>
 *   <div>Content...</div>
 * </cork-accordion>
 *
 * @example <caption>FAQ style, with the first item open</caption>
 * <cork-accordion faq>
 *   <div data-open>How do I renew a book?</div>
 *   <div>Sign in to your library account and choose Renew.</div>
 *   <div>Can I renew media?</div>
 *   <div>Yes, once.</div>
 * </cork-accordion>
 *
 * @example <caption>Without Expand All / Collapse All</caption>
 * <cork-accordion hide-expand-all>
 *   ...
 * </cork-accordion>
 *
 * @example <caption>From code</caption>
 * accordion.toggleItem(1);        // toggles the second item
 * accordion.toggleItem(1, false); // closes it
 * accordion.expandAll();
 * accordion.collapseAll();
 *
 * @example <caption>Listening for toggles</caption>
 * accordion.addEventListener('cork-accordion-toggle', e => {
 *   console.log(e.detail.index, e.detail.open);
 * });
 *
 * @example <caption>In a Lit template, listening for toggles</caption>
 * html`
 *   <cork-accordion
 *     @cork-accordion-toggle=${e => console.log(e.detail.index, e.detail.open)}>
 *     ${this.faqs.map(faq => html`
 *       <div>${faq.question}</div>
 *       <div>${faq.answer}</div>
 *     `)}
 *   </cork-accordion>
 * `
 */
export default class CorkAccordion extends LitElement {

  static get properties() {
    return {
      faq: { type: Boolean },
      hideExpandAll: { type: Boolean, attribute: 'hide-expand-all' },
      _items: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.faq = false;
    this.hideExpandAll = false;
    this._items = [];
    this._slottedEles = new Set();

    this.mutationObserver = new MutationObserverController(
      this,
      { childList: true, subtree: true, attributes: true, attributeFilter: [OPEN_ATTRIBUTE] },
      this._onMutation.bind(this)
    );
  }

  /**
   * @description Opens or closes an item.
   * @param {Number} index - The item's number, from 0, counting each title and content pair as one item.
   * Indexes with no item are ignored.
   * @param {Boolean} open - True to open the item, false to close it. Default: the opposite of its current state.
   */
  toggleItem(index, open){
    const item = this._items[index];
    const details = this._getDetailsEles()[index];
    if ( !item || !details ) return;
    item.open = open ?? !item.open;
    details.open = item.open;
  }

  /**
   * @description Opens every item.
   */
  expandAll(){
    this._items.forEach((item, i) => this.toggleItem(i, true));
  }

  /**
   * @description Closes every item.
   */
  collapseAll(){
    this._items.forEach((item, i) => this.toggleItem(i, false));
  }

  /**
   * @description Gets the rendered details element of each item, in item order.
   * @returns {HTMLDetailsElement[]}
   */
  _getDetailsEles(){
    return Array.from(this.renderRoot?.querySelectorAll?.('.accordion__item') || []);
  }

  /**
   * @description Callback for MutationObserverController. Also runs when the host connects.
   * Re-parses the light DOM if its children changed, or a child's data-open attribute did.
   * Ignores changes deeper in the content, e.g. in a nested accordion.
   * @param {MutationRecord[]} mutations - The mutations, or undefined on connection.
   */
  _onMutation(mutations){
    if ( mutations && !mutations.some(m => m.target === this || m.target.parentElement === this) ) return;
    this._parse();
  }

  /**
   * @description Pairs the light DOM children into items, slots them into the shadow DOM,
   * and opens or closes items whose data-open attribute changed since the last parse.
   * Elements that never render (e.g. script, template) are skipped, so they don't shift the pairs.
   */
  _parse(){
    const children = Array.from(this.children).filter(child => !child.matches(SKIPPED_ELEMENTS));
    const previous = new Map(this._items.map(item => [item.title, item]));
    const items = [];
    const slotted = new Set();
    const changed = [];

    for ( let i = 0; i + 1 < children.length; i += 2 ) {
      const index = items.length;
      const title = children[i];
      const content = children[i + 1];
      title.slot = `title-${index}`;
      content.slot = `content-${index}`;
      slotted.add(title).add(content);

      const dataOpen = title.hasAttribute(OPEN_ATTRIBUTE);
      const old = previous.get(title);
      const item = { title, content, dataOpen, open: old ? old.open : dataOpen };
      if ( old && old.dataOpen !== dataOpen ) changed.push([index, dataOpen]);
      items.push(item);
    }

    // children that are no longer part of an item, e.g. an unpaired last title, aren't shown
    for ( const ele of this._slottedEles ) {
      if ( !slotted.has(ele) ) ele.removeAttribute('slot');
    }
    this._slottedEles = slotted;
    this._items = items;

    if ( changed.length ) {
      this.updateComplete.then(() => changed.forEach(([index, open]) => this.toggleItem(index, open)));
    }
  }

  /**
   * @description Fires cork-accordion-toggle when a summary is clicked, including with Enter or Space, which click it.
   * The details element toggles itself after the click, so the item's new state is the opposite of its current one.
   * @param {Event} e - click event
   * @param {Number} index - The item's number.
   */
  _onSummaryClick(e, index){
    const item = this._items[index];
    if ( !item ) return;
    item.open = !e.currentTarget.parentElement.open;
    this.dispatchEvent(new CustomEvent('cork-accordion-toggle', {
      detail: { index, open: item.open, title: item.title, content: item.content },
      bubbles: true,
      composed: true
    }));
  }

  /**
   * @description Keeps an item's open state in step with its details element, which can also toggle itself, e.g. by find in page.
   * @param {Event} e - toggle event
   * @param {Number} index - The item's number.
   */
  _onDetailsToggle(e, index){
    const item = this._items[index];
    if ( item ) item.open = e.currentTarget.open;
  }

  /**
   * @description Expands or collapses every item when the Expand All or Collapse All button is clicked,
   * and fires cork-accordion-toggle-all.
   * @param {Boolean} open - True for Expand All, false for Collapse All.
   */
  _onToggleAllClick(open){
    if ( open ) {
      this.expandAll();
    } else {
      this.collapseAll();
    }
    this.dispatchEvent(new CustomEvent('cork-accordion-toggle-all', {
      detail: { open },
      bubbles: true,
      composed: true
    }));
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-accordion'
   */
  static define(tagName='cork-accordion'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
