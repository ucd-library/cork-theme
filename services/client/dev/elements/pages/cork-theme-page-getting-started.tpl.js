import { html, css } from 'lit';

/**
 * @description Styles for the Getting Started pages.
 * @returns {Array} Lit css results.
 */
export function styles() {
  const elementStyles = css`
    cork-theme-page-getting-started {
      display: block;
    }
  `;

  return [elementStyles];
}

/**
 * @description Renders a Getting Started page: its title, breadcrumbs (Home, Getting Started, and the guide), and the markdown.
 * @returns {TemplateResult}
 */
export function render() {
  const title = this.ctl.markdown.getTitle();
  return html`
    <section>
      <h1 class="page-title">${title}</h1>
    </section>
    <ol class="breadcrumbs ">
      <li>
        <a href="/">Home</a>
      </li>
      ${this._guide ? html`
        <li>
          <a href="/getting-started">Getting Started</a>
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
