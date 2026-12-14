/**
 * @file Legacy: helpers for ucdlib-iconset. Kept for upgrading from @ucd-lib/theme-elements: use cork-icon for new work.
 */
import { html, render } from 'lit';

/**
 * @description Adds an iconset to the document head, as a ucdlib-iconset in a hidden container, for ucdlib-icon to use.
 * Calling it again with the same name replaces that set's icons.
 * @param {TemplateResult} icons - An svg with a defs of g elements, each with an id: the icon's name.
 * @param {String} name - The iconset's name, e.g. 'books' for <ucdlib-icon icon="books:novel">.
 * @param {Number} size - The icons' size, for their viewBox, if a g has no viewBox of its own. Icons must be square. Default: 24
 * @param {String} label - A friendly name for the iconset. Default: the name.
 * @example
 * import { html } from 'lit';
 * import { renderIconSet } from '@ucd-lib/cork-theme/elements/ucdlib-icons/utils.js';
 *
 * renderIconSet(html`
 *   <svg><defs>
 *     <g id="novel"><path d="M6 2h12v20H6z"></path></g>
 *   </defs></svg>
 * `, 'books', 24, 'Books');
 */
export function renderIconSet(icons, name, size=24, label=''){
  const containerId = `ucdlib-icons--${name}`;
  let container = document.getElementById(containerId);
  if ( !container ){
    container = document.createElement('div');
    container.style.display = 'none';
    container.id = containerId;
    document.head.appendChild(container);
  }
  const template = html`
    <ucdlib-iconset name=${name} size=${size} label=${label}>
      ${icons}
    </ucdlib-iconset>
  `;
  render(template, container);
}
