import { html, css } from 'lit';

/**
 * @description Styles for the styles pages.
 * @returns {Array} Lit css results.
 */
export function styles() {
  const elementStyles = css`
    :host {
      display: block;
    }
  `;

  return [elementStyles];
}

/**
 * @description Renders a styles page: its title, breadcrumbs (Home, Styles, the category, and the page), and the markdown.
 * The category links to the index, which lists its pages.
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
        ${this.ctl.markdown.render({ stripTopHeading: true })}
      </div>
    </div>
  `;
}
