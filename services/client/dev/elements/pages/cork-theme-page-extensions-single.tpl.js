import { html, css } from 'lit';

export function styles() {
  const elementStyles = css`
    cork-theme-page-extensions-single {
      display: block;
    }
  `;

  return [elementStyles];
}

export function render() {
  const [, slug, ...rest] = this._path;
  const isList = !slug;
  const title = isList ? 'Extensions' : this.ctl.markdown.getTitle();
  return html`
    <section>
      <h1 class="page-title">${title}</h1>
    </section>
    <ol class="breadcrumbs ">
      <li>
        <a href="/">Home</a>
      </li>
      ${isList ? html`<li>Extensions</li>` : html`
        <li>
          <a href="/extensions">Extensions</a>
        </li>
        ${rest.length ? html`
          <li>
            <a href="/extensions/${slug}">${slug}</a>
          </li>
        ` : ''}
        <li>${title}</li>
      `}
    </ol>
    <div class="breadcrumbs__dots"></div>
    <div class="l-container">
      <div class="l-content">
        ${isList ?
          this.ctl.markdown.renderSection('extensions', { stripTopHeading: true }) :
          this.ctl.markdown.render({ stripTopHeading: true })}
      </div>
    </div>
  `;
}
