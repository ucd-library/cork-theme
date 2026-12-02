import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';

import { HeadingController } from '@ucd-lib/cork-theme/utils/controllers';

import galleryCss from '@ucd-lib/cork-theme/styles/js/4_component/_gallery.css.js';
import headingClassesCss from '@ucd-lib/cork-theme/styles/js/2_base_class/_headings.css.js';

export function styles() {
  const elementStyles = css`
    :host {
      display: block;
    }

    /* Campus's border-box sizing reaches elements through inherit, which stops at the shadow root.
    The poster's full width title includes its padding */
    *, ::before, ::after {
      box-sizing: inherit;
    }

    /* Campus positions the expand icon against .gallery__item, which grid rows stretch to their tallest image,
    so on a shorter image it sits below it. It's positioned against the link instead, which is the image's size.
    The global stylesheet does the same for slotted links */
    .gallery a {
      position: relative;
    }

    /* An img's own link, for images that aren't wrapped in one */
    ::slotted(img) {
      display: block;
      max-width: 100%;
      height: auto;
    }
    .gallery--poster ::slotted(img) {
      width: 100%;
    }
  `;

  return [
    ...HeadingController.styles,
    headingClassesCss,
    galleryCss,
    elementStyles
  ];
}

export function render() {
  const galleryClasses = {
    'gallery': true,
    'gallery--poster': this.poster
  };
  const label = this.groupLabel || this.ctl.heading.heading?.title || 'Image gallery';
  return html`
    <div class=${classMap(galleryClasses)} role="group" aria-label=${label}>
      ${this._items.map((item, i) => html`
        <div class="gallery__item">
          ${item.linked ? html`<slot name=${item.slot}></slot>` : html`
            <a href=${item.src} target="_blank" data-item-index=${i}><slot name=${item.slot}></slot></a>
          `}
        </div>
      `)}
      <div class="gallery__title">
        ${this.ctl.heading.render({ classes: 'heading--primary' })}
      </div>
    </div>
  `;
}
