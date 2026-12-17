/**
 * @function MainDomElementMixin
 * @param {Class} superClass - LitElement or child class.
 * @description Renders a Lit element into the main (light) DOM instead of a shadow root, so the page's global stylesheet
 * reaches its markup. Use it for an app's main element and its pages.
 *
 * The element's static styles are added inside it as a style tag, so they apply to the whole page:
 * - `:host` doesn't work, since there's no shadow root. Use the element's tag name instead, e.g. `my-element { display: block; }`.
 * - Start every rule with the tag name, e.g. `my-element .summary`, so it only styles this element's markup, not the rest of
 *   the page.
 *
 * @returns {Class} LitElement updated createRenderRoot function.
 * @example <caption>Render an element into the light DOM</caption>
 * import { LitElement, css } from 'lit';
 * import { Mixin, MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';
 *
 * class MyElement extends Mixin(LitElement).with(MainDomElementMixin) {
 *   static get styles() {
 *     // the tag name, not :host, and before every selector
 *     return css`
 *       my-element {
 *         display: block;
 *       }
 *       my-element .search-result__summary {
 *         margin-bottom: 0;
 *       }
 *     `;
 *   }
 * }
 */
const MainDomElementMixin = (superClass) => class extends superClass {

  /**
   * @method createRenderRoot
   * @description set the root element to render into
   * 
   * @returns {LitElement}
   */
  createRenderRoot() {
    // hack for inserting styles into main dom
    let styles = this.constructor.elementStyles || [];
    if( !Array.isArray(styles) ) styles = [styles];

    for (const s of styles) {
      const style = document.createElement('style');
      const nonce = global['litNonce'];
      if (nonce !== undefined) {
        style.setAttribute('nonce', nonce);
      }
      style.textContent = s.cssText;
      this.appendChild(style);
    }
    return this;
  }

};

export default MainDomElementMixin;