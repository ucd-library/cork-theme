import { html, css } from 'lit';

/**
 * @description Styles for the upgrade guide pages.
 * @returns {Array} Lit css results.
 */
export function styles() {
  const elementStyles = css`
    cork-theme-page-upgrade-guides {
      display: block;
    }
  `;

  return [elementStyles];
}

/**
 * @description Renders an upgrade guide page: its title, breadcrumbs (Home, Upgrade Guides, the guide, and the topic), and the
 * markdown.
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
          <a href="/upgrade-guides">Upgrade Guides</a>
        </li>
      ` : ''}
      ${this._topic ? html`
        <li>
          <a href="/upgrade-guides/${this._guide}">${this._guideTitle(this._guide)}</a>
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
