import { html } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

import { highlight } from '../../lib/prism.js';

/**
 * @description Renders a code example: its buttons, the code (highlighted, or in an editor while editing), and the rendered example
 * when it's shown. Styled by services/client/dev/css/code-example.css, since it renders in the page.
 * @returns {TemplateResult}
 */
export function render() {
  const lines = this._draft.split('\n').length;
  return html`
    <div class="code-example__toolbar">
      <button type="button" class="btn btn--alt3 btn--sm" aria-expanded=${this.showing} @click=${() => this.toggleShowing()}>
        ${this.showing ? 'Hide example' : 'Show example'}
      </button>
      <button type="button" class="btn btn--alt3 btn--sm" aria-pressed=${this.editing} @click=${() => this.toggleEditing()}>
        ${this.editing ? 'Done editing' : 'Edit'}
      </button>
      ${this.changed ? html`
        <button type="button" class="btn btn--invert btn--sm" @click=${() => this.reset()}>Reset</button>
      ` : ''}
    </div>
    ${this.editing ? html`
      <textarea
        class="code-example__editor"
        aria-label="The example's HTML. Changes show in the example below."
        spellcheck="false"
        rows=${Math.min(Math.max(lines, 3), 30)}
        .value=${this._draft}
        @input=${e => this._onInput(e)}></textarea>
    ` : html`
      <pre class="language-html"><code class="language-html">${unsafeHTML(highlight(this._draft, 'html'))}</code></pre>
    `}
    ${this.showing ? html`
      <div class="code-example__preview">${unsafeHTML(this._draft)}</div>
    ` : ''}
  `;
}
