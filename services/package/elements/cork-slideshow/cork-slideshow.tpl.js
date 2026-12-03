import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import slideshowCss from '@ucd-lib/cork-theme/styles/js/4_component/_slideshow.css.js';

export function styles() {
  const elementStyles = css`
    /* The Web Awesome theme tokens the carousel's styles use, which would otherwise come from its theme stylesheet.
    Campus's part styles override most of what they set; the focus ring keeps the buttons and dots visibly focused */
    :host {
      display: block;
      --wa-space-3xs: .125rem;
      --wa-space-xs: .5rem;
      --wa-space-s: .75rem;
      --wa-space-m: 1rem;
      --wa-font-size-l: 1.25rem;
      --wa-border-radius-m: .375rem;
      --wa-border-radius-circle: 50%;
      --wa-focus-ring: solid .1875rem var(--ucd-gold);
      --wa-focus-ring-offset: .0625rem;
      --wa-transition-fast: 75ms;
      --wa-transition-normal: 150ms;
      --wa-transition-slow: 300ms;
      --wa-color-text-quiet: var(--black-70);
      --wa-color-neutral-fill-normal: var(--black-20);
      --wa-form-control-activated-color: var(--ucd-gold);
    }

    /* Campus's border-box sizing reaches elements through inherit, which stops at the shadow root */
    *, ::before, ::after {
      box-sizing: inherit;
    }

    :host([contain]) .slideshow__item img {
      object-fit: contain;
    }

    /* Thumbnails take the slides' shape */
    .slideshow-nav__thumb img {
      width: auto;
      aspect-ratio: var(--cork-slideshow-aspect-ratio);
      object-fit: cover;
    }
  `;

  return [
    slideshowCss,
    elementStyles
  ];
}

export function render() {
  // Campus's caption is a flex container, which would make each run of text and inline element (e.g. strong) its own item,
  // dropping the spaces between them, so the caption's content is wrapped in one span, which lays out as a line of text
  const aspectRatio = this.aspectRatio || '16/9';
  return html`
    <style>:host { --cork-slideshow-aspect-ratio: ${aspectRatio}; }</style>
    <wa-carousel
      class="slideshow"
      navigation
      pagination
      mouse-dragging
      loop
      style="--aspect-ratio: ${aspectRatio}"
      @wa-slide-change=${this._onSlideChange}>
      ${this._slides.map(slide => html`
        <wa-carousel-item class=${classMap({'slideshow__item': true, 'slideshow__item--has-title': !!slide.title})}>
          <img
            src=${slide.src}
            srcset=${ifDefined(slide.srcset || undefined)}
            sizes=${ifDefined(slide.sizes || undefined)}
            width=${ifDefined(slide.width || undefined)}
            height=${ifDefined(slide.height || undefined)}
            alt=${slide.alt}
            loading="lazy">
          <div class="slideshow__text">
            ${slide.title ? html`<div class="slideshow__title">${slide.title}</div>` : ''}
            ${slide.captionNodes ? html`<div class="slideshow__caption"><span>${slide.captionNodes}</span></div>` : ''}
          </div>
        </wa-carousel-item>
      `)}
    </wa-carousel>
    ${this.thumbnails ? html`
      <div class="slideshow-nav" role="group" aria-label="Slideshow thumbnails">
        ${this._slides.map((slide, i) => html`
          <button
            type="button"
            class=${classMap({'slideshow-nav__thumb': true, 'slideshow-nav__thumb--active': i === this._active})}
            aria-current=${i === this._active ? 'true' : 'false'}
            aria-label=${`Show slide ${i + 1}${slide.title || slide.alt ? `: ${slide.title || slide.alt}` : ''}`}
            @click=${() => this.goToSlide(i)}>
            <img src=${slide.thumbSrc} alt="" loading="lazy">
          </button>
        `)}
      </div>
    ` : ''}
    <slot hidden></slot>
  `;
}
