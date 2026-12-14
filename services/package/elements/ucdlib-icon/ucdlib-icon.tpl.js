import { html, css } from 'lit';

/**
 * @description Styles for the ucdlib-icon element.
 * @returns {Array} Lit css results.
 */
export function styles() {
  const elementStyles = css`
    :host {
      display: block;
      vertical-align: middle;
      fill: var(--ucdlib-icon-fill-color, currentcolor);
      stroke: var(--ucdlib-icon-stroke-color, none);
      width: var(--ucdlib-icon-width, 24px);
      height: var(--ucdlib-icon-height, 24px);
      min-width: var(--ucdlib-icon-width, 24px);
      min-height: var(--ucdlib-icon-height, 24px);
    }
  `;

  return [elementStyles];
}

/**
 * @description Main render function for the ucdlib-icon element. Renders nothing: the icon's svg (from its iconset) or img (from src)
 * is added to the shadow root directly, by _updateIcon.
 * @returns {TemplateResult}
 */
export function render() {
  return html``;
}
