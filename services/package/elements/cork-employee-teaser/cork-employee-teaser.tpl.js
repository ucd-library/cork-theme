import { html, css } from 'lit';
import { html as staticHtml, unsafeStatic } from 'lit/static-html.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import linksCss from '@ucd-lib/cork-theme/styles/js/1_base_html/_links.css.js';
import headingsCss from '@ucd-lib/cork-theme/styles/js/1_base_html/_headings.css.js';
import listsCss from '@ucd-lib/cork-theme/styles/js/1_base_html/_lists.css.js';
import mediaCss from '@ucd-lib/cork-theme/styles/js/1_base_html/_media.css.js';
import iconCss from '@ucd-lib/cork-theme/styles/js/4_component/_icon.css.js';
import vmTeaserCss from '@ucd-lib/cork-theme/styles/js/4_component/_vm-teaser.css.js';

export function styles() {
  const elementStyles = css`
    :host {
      display: block;
      container-type: inline-size;
    }

    /* Campus's border-box sizing reaches elements through inherit, which stops at the shadow root */
    *, ::before, ::after {
      box-sizing: inherit;
    }

    .vm-teaser__title {
      margin-top: 0;
      margin-bottom: .25rem;
    }
    .vm-teaser__position {
      margin-bottom: .5rem;
    }

    .vm-teaser__position,
    .vm-teaser__contact {
      margin-top: 0;
    }

    /* Wide: the photo beside the text, at campus's teaser size. Set here, rather than by campus's window media queries,
    so it follows the element's own width */
    .vm-teaser__figure {
      flex: 0 0 auto;
      width: 25%;
      max-width: 25%;
      margin-right: 1rem;
    }
    .vm-teaser__figure img {
      display: block;
      width: 100%;
      height: auto;
    }

    /* Narrow: the photo above the text */
    @container (width < 400px) {
      .vm-teaser {
        flex-direction: column;
      }
      .vm-teaser__figure {
        width: 50%;
        max-width: 10rem;
        margin: 0 0 1rem;
      }
    }

    .employee-teaser__location {
      margin-top: .5rem;
    }
  `;

  return [
    linksCss,
    headingsCss,
    listsCss,
    mediaCss,
    iconCss,
    vmTeaserCss,
    elementStyles
  ];
}

export function render() {
  const data = this.data;
  if ( !data ) {
    if ( this._status !== 'error' || this.noErrorText ) return html``;
    return html`<p class="employee-teaser__error">${this.errorText}</p>`;
  }

  const level = [2, 3, 4, 5, 6].includes(Number(this.headingLevel)) ? Number(this.headingLevel) : 3;
  const heading = unsafeStatic(`h${level}`);
  const name = [data.nameFirst, data.nameLast].filter(Boolean).join(' ');
  const href = this.link || data.link;
  const photo = data.photo?.link;
  const positions = this._positions;
  const contacts = this._contacts;
  const libraries = this._libraries;

  return html`
    <article class="vm-teaser">
      ${photo ? html`<div class="vm-teaser__figure"><img src=${photo} alt=""></div>` : ''}
      <div class="vm-teaser__body">
        ${staticHtml`<${heading} class="vm-teaser__title">${href ? html`<a href=${href}>${name}</a>` : name}</${heading}>`}
        ${positions.length ? html`
          <ul class="vm-teaser__position">${positions.map(p => html`<li>${p}</li>`)}</ul>
        ` : ''}
        ${contacts.length ? html`
          <div class="vm-teaser__contact">
            ${contacts.map(c => html`
              <a class="icon icon--${c.icon}" href=${c.href} aria-label=${ifDefined(c.ariaLabel || undefined)}>${c.label}</a>${c.additionalText ? html` <span>${c.additionalText}</span>` : ''}
            `)}
          </div>
        ` : ''}
        ${libraries.length ? html`
          <div class="employee-teaser__location">
            <span class="icon icon--location"><span>${libraries.join(', ')}</span></span>
          </div>
        ` : ''}
      </div>
    </article>
  `;
}
