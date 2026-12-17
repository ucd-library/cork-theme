import { html, css } from 'lit';

/**
 * @description Styles for the styles pages.
 * @returns {Array} Lit css results.
 */
export function styles() {
  const elementStyles = css`
    cork-theme-page-styles {
      display: block;
    }
  `;

  return [elementStyles];
}

/**
 * @description Renders a styles page: its title, breadcrumbs (Home, Styles, the category, and the page), a button to show or
 * hide all its examples, and the markdown. The category links to the index, which lists its pages.
 * @returns {TemplateResult}
 */
export function render() {
  const title = this.ctl.markdown.getTitle();
  const isPage = this._category && this._page;
  return html`
    <section>
      <h1 class="page-title">${title}</h1>
    </section>
    <ol class="breadcrumbs ">
      <li>
        <a href="/">Home</a>
      </li>
      ${isPage ? html`
        <li>
          <a href="/styles">Styles</a>
        </li>
        <li>
          <a href="/styles#md-${this._category}">${this._categoryTitle(this._category)}</a>
        </li>
      ` : ''}
      <li>${title}</li>
    </ol>
    <div class="breadcrumbs__dots"></div>
    <div class="l-container">
      <div class="l-content">
        ${renderExamplesToggle.call(this)}
        ${this.ctl.markdown.render({ stripTopHeading: true })}
      </div>
    </div>
  `;
}

/**
 * @description Renders a button that shows all the page's examples, or hides them when they're all shown. Nothing if the page
 * has no examples.
 * @returns {TemplateResult|String}
 */
function renderExamplesToggle() {
  const { total, showing } = this.ctl.markdown.examples;
  if ( !total ) return '';
  const allShowing = showing === total;
  return html`
    <div class="code-example__toggle-all">
      <button type="button" class="btn btn--alt3 btn--sm" aria-pressed=${allShowing} @click=${() => this.ctl.markdown.toggleAllExamples()}>
        ${allShowing ? 'Hide all examples' : 'Show all examples'}
      </button>
    </div>
  `;
}
