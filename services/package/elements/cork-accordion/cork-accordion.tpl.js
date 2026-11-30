import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { repeat } from 'lit/directives/repeat.js';

import normalizeCss from '@ucd-lib/cork-theme/styles/js/1_base_html/_normalize.css.js';
import listsCss from '@ucd-lib/cork-theme/styles/js/2_base_class/_lists.css.js';
import accordionControlsCss from '@ucd-lib/cork-theme/styles/js/2_base_class/_accordion-controls.css.js';
import accordionCss from '@ucd-lib/cork-theme/styles/js/4_component/_accordion.css.js';

export function styles() {
  const elementStyles = css`
    :host {
      display: block;
    }

    .accordion-accessiblity button {
      cursor: pointer;
    }

    /* Campus's global reduced-motion rule can't reach into the shadow DOM, or match ::details-content */
    @media (prefers-reduced-motion: reduce) {
      .accordion__item::details-content {
        transition: none;
      }
    }

    /* Campus's spacing for content written directly in its details, applied to slotted titles and content */
    /* Inline, like text written directly in a summary, so a div title stays on the line of the FAQ's Q: prefix */
    .accordion__item > summary ::slotted(*) {
      display: inline;
      margin: 0;
    }
    .accordion__panel ::slotted(:last-child) {
      margin-bottom: 0;
    }

    /* The panel is a light box with dark text. The forced-contrast reset keeps slotted headings and links readable on it
    in force-contrast layout sections. The theme's global stylesheet also restores link colors, which can't be done from here.
    The FAQ style has no box, so it keeps the section's colors */
    .accordion:not(.accordion--faq) .accordion__panel {
      --forced-contrast: initial;
      --forced-contrast-heading-primary: initial;
      --forced-contrast-heading-secondary: initial;
      --forced-scheme: initial;
      --forced-scheme-contrast: initial;
    }
  `;

  return [
    normalizeCss,
    listsCss,
    accordionControlsCss,
    accordionCss,
    elementStyles
  ];
}

export function render() {
  const accordionClasses = {
    'accordion': true,
    'accordion--faq': this.faq
  };
  return html`
    ${!this.hideExpandAll && this._items.length > 1 ? html`
      <div class="accordion-accessiblity">
        <button type="button" class="accordion-accessiblity__expand" @click=${() => this._onToggleAllClick(true)}>Expand All</button>
        <span aria-hidden="true">|</span>
        <button type="button" class="accordion-accessiblity__collapse" @click=${() => this._onToggleAllClick(false)}>Collapse All</button>
      </div>
    ` : ''}
    <div class=${classMap(accordionClasses)}>
      ${repeat(this._items, item => item.title, (item, i) => html`
        <details class="accordion__item" ?open=${item.open} @toggle=${e => this._onDetailsToggle(e, i)}>
          <summary @click=${e => this._onSummaryClick(e, i)}><slot name="title-${i}"></slot></summary>
          <div class="accordion__panel"><slot name="content-${i}"></slot></div>
        </details>
      `)}
    </div>
  `;
}
