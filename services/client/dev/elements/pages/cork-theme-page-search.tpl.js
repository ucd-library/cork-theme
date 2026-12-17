import { html, css } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

/**
 * @description Styles for the search page. It renders in the light DOM, so the global stylesheet styles its markup.
 * @returns {Array} Lit css results.
 */
export function styles() {
  const elementStyles = css`
    cork-theme-page-search {
      display: block;
    }
    cork-theme-page-search .search-result__summary {
      margin-bottom: 0;
    }
  `;

  return [elementStyles];
}

/**
 * @description Renders the search page, laid out as the styles docs' Search page example: the title and breadcrumbs, then the
 * section filters in a sidebar, and the search form and results.
 * @returns {TemplateResult}
 */
export function render() {
  return html`
    <section>
      <h1 class="page-title">Search</h1>
    </section>
    <ol class="breadcrumbs">
      <li><a href="/">Home</a></li>
      <li>Search</li>
    </ol>
    <div class="breadcrumbs__dots"></div>
    <div class="l-container l-basic--flipped">
      <div class="l-sidebar-first">
        ${renderSections.call(this)}
      </div>
      <div class="l-content">
        <div class="panel o-box">
          <cork-search-form
            placeholder="Search the docs"
            label-text="Search the docs"
            .value=${this.ctl.qs.query.q || ''}
            @cork-search=${e => this._onSearch(e)}>
          </cork-search-form>
        </div>
        <div class="panel o-box">
          ${renderResults.call(this)}
        </div>
      </div>
    </div>
  `;
}

/**
 * @description Renders the sections to filter by, as checkboxes with their counts. Nothing until the first results load.
 * @returns {TemplateResult|String}
 */
function renderSections() {
  const facets = this.results?.facets?.section || [];
  if ( !facets.length ) return '';
  const chosen = this.ctl.qs.query.section || [];
  return html`
    <cork-panel-mobile-collapse class="o-box">
      <h2 class="panel__title">Sections</h2>
      <div class="panel__content">
        <ul class="list--filter checkbox">
          ${facets.map(facet => html`
            <li>
              <input
                id="search-section-${facet.value}"
                type="checkbox"
                .checked=${chosen.includes(facet.value)}
                @change=${e => this._onSectionChange(e, facet.value)}>
              <label for="search-section-${facet.value}">${facet.label} (${facet.count})</label>
            </li>
          `)}
        </ul>
      </div>
    </cork-panel-mobile-collapse>
  `;
}

/**
 * @description Renders the results: how many were found, each result, and the pager. Or a message while loading, when
 * nothing matched, or when search isn't available.
 * @returns {TemplateResult}
 */
function renderResults() {
  if ( this._search?.state === 'error' ) {
    return html`<div class="alert alert--error">Search isn't available right now. Please try again later.</div>`;
  }
  const results = this.results;
  if ( !results ) return html`<p>Searching…</p>`;

  const { q, total } = results;
  if ( !total ) {
    return html`
      <h2 class="search-findings">No results for “${q}”.</h2>
      <p>Try fewer or different words, or clear the section filters.</p>
    `;
  }

  return html`
    <h2 class="search-findings">
      ${q ? html`Your search returned ${total} ${total === 1 ? 'result' : 'results'}.` : html`All ${total} pages, by section.`}
    </h2>
    ${results.fuzzy ? html`<p>Nothing matched “${q}” exactly, so these are close matches.</p>` : ''}
    ${results.results.map(result => html`
      <div class="search-result">
        <h3 class="search-result__title"><a href=${result.url}>${result.title}</a></h3>
        ${result.summary ? html`<p class="search-result__summary">${result.summary}</p>` : ''}
        ${result.snippet ? html`<p><small>…${unsafeHTML(result.snippet)}…</small></p>` : ''}
        <div class="search-result__info">${result.sectionLabel}</div>
      </div>
    `)}
    ${this.maxPage > 1 ? html`
      <cork-pager
        current-page=${results.page}
        max-page=${this.maxPage}
        @cork-pager-item-click=${e => this._onPageClick(e)}>
      </cork-pager>
    ` : ''}
  `;
}
