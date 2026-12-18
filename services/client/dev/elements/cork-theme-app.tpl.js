import { html, css } from 'lit';

import appConfig from '../lib/app-config.js';

export function styles() {
  const elementStyles = css`
    cork-theme-app {
      display: block;
    }
  `;

  return [elementStyles];
}

export function render() { 
return html`
  ${renderHeader.call(this)}
  <main class="l-main">
    <cork-pages selected=${this.page} attr-for-selected='page-id' fallback-selection='home'>
      <cork-theme-page-home page-id="home"></cork-theme-page-home>
      <cork-theme-page-search page-id="search"></cork-theme-page-search>
      <cork-theme-page-getting-started page-id="getting-started"></cork-theme-page-getting-started>
      <cork-theme-page-upgrade-guides page-id="upgrade-guides"></cork-theme-page-upgrade-guides>
      <cork-theme-page-styles page-id="styles"></cork-theme-page-styles>
      <cork-theme-page-elements page-id="elements"></cork-theme-page-elements>
      <cork-theme-page-elements-single page-id="elements-single"></cork-theme-page-elements-single>
      <cork-theme-page-utils page-id="utils"></cork-theme-page-utils>
      <cork-theme-page-utils-single page-id="utils-single"></cork-theme-page-utils-single>
      <cork-theme-page-controllers-single page-id="controllers-single"></cork-theme-page-controllers-single>
      <cork-theme-page-extensions-single page-id="extensions-single"></cork-theme-page-extensions-single>
    </cork-pages>
  </main>
  ${renderFooter.call(this)}
`;}

function renderHeader(){
  return html`
  <cork-header>
    <cork-primary-nav>
      <ul>
        <li>
          <a href="/getting-started">Get Started</a>
          <span data-nav='description'>Overviews for developers and AI agents.</span>
          <ul>
            <li><a href='/getting-started/build'>With a Build</a></li>
            <li><a href='/getting-started/bundles'>Without a Build</a></li>
            <li><a href='/getting-started/assets'>Images and Fonts</a></li>
            <li><a href='/getting-started/icons'>Icons</a></li>
            <li><a href='/getting-started/sass'>Compiling the Sass</a></li>
            <li><a href='/upgrade-guides'>Upgrade Guides</a></li>
          </ul>
        </li>
        <li>
          <a href="/elements">Elements</a>
          <span data-nav='description'>A collection of branded web components to drop into any site.</span>
          <ul>
            <li>
              <a href='/elements/cork-header'>Header</a>
              <span data-nav='description'>A site header and all its component parts.</span>
              <ul>
                <li><a href='/elements/cork-primary-nav'>Primary Nav</a></li>
                <li><a href='/elements/cork-nav-lite'>Lite Nav</a></li>
                <li><a href='/elements/cork-nav-icons'>Nav Icons</a></li>
                <li><a href='/elements/cork-search-tray'>Search Tray</a></li>
                <li><a href='/elements/cork-search-form'>Search Form</a></li>
                <li><a href='/elements/cork-quick-links'>Quick Links</a></li>
                <li><a href='/elements/cork-branding-bar'>Branding Bar</a></li>
              </ul>
            </li>
            <li>
              Other Navigation
              <span data-nav='description'>Other navigation components, including tabs, submenus, footer menus and collapses, and pagers.</span>
              <ul>
                <li><a href='/elements/cork-nav-footer'>Footer Nav</a></li>
                <li><a href='/elements/cork-nav-sub'>Submenu</a></li>
                <li><a href='/elements/cork-nav-sub-popover'>Submenu Popover</a></li>
                <li><a href='/elements/cork-nav-tabs'>Tabs</a></li>
                <li><a href='/elements/cork-pager'>Pager</a></li>
              </ul>
            </li>
            <li>
              Content Visibility
              <span data-nav='description'>Components for controlling content visibility, including pages, accordions, collapses, collapsing panels and brand textboxes.</span>
              <ul>
                <li><a href='/elements/cork-accordion'>Accordion</a></li>
                <li><a href='/elements/cork-brand-textbox'>Brand Textbox</a></li>
                <li><a href='/elements/cork-collapse'>Collapse</a></li>
                <li><a href='/elements/cork-pages'>Pages</a></li>
                <li><a href='/elements/cork-panel-mobile-collapse'>Panel Mobile Collapse</a></li>
                <li><a href='/elements/cork-footer-collapse'>Footer Collapse</a></li>
              </ul>
            </li>
            <li>
              Media
              <span data-nav='description'>Components for showing images and media.</span>
              <ul>
                <li><a href='/elements/cork-image-gallery'>Image Gallery</a></li>
                <li><a href='/elements/cork-slideshow'>Slideshow</a></li>
              </ul>
            </li>
            <li>
              Other Components
              <ul>
                <li><a href='/elements/cork-employee-teaser'>Employee Teaser</a></li>
                <li><a href='/elements/cork-flip-fact'>Flip Fact</a></li>
                <li><a href='/elements/cork-markdown'>Markdown Renderer</a></li>
                <li><a href='/elements/cork-modal'>Modal</a></li>
                <li><a href='/elements/cork-app-modal'>App Modal</a></li>
                <li><a href='/elements/cork-percentage-counter'>Percentage Counter</a></li>
                <li><a href='/elements/cork-range-slider'>Range Slider</a></li>
                <li><a href='/elements/cork-select'>Select</a></li>
                <li><a href='/elements/cork-toast'>Toast</a></li>
                <li><a href='/elements/cork-app-toast'>App Toast</a></li>
              </ul>
            </li>
          </ul>
        </li>
        <li>
          <a href="/styles">Styles</a>
          <span data-nav='description'>How to use the UC Davis campus styles: markup, variants and classes for each component.</span>
          <ul>
            <li><a href="/styles#md-foundations">Foundations</a></li>
            <li><a href="/styles#md-layout">Layout</a></li>
            <li><a href="/styles#md-content">Content</a></li>
            <li><a href="/styles#md-forms">Forms</a></li>
            <li><a href="/styles#md-navigation">Navigation</a></li>
            <li><a href="/styles#md-utilities">Utilities</a></li>
            <li><a href="/styles#md-page-examples">Page Examples</a></li>
          </ul>
        </li>
        <li>
          <a href="/utils">Utils</a>
          <span data-nav='description'>A collection of utility classes and mixins to use in your own components.</span>
          <ul>
            <li><a href="/utils/controllers">Controllers</a></li>
            <li><a href="/utils/mixins">Mixins</a></li>
            <li><a href="/utils/assets">Assets</a></li>
            <li><a href="/utils/layout">Layout</a></li>
            <li><a href="/utils/registry">Registry</a></li>
            <li><a href="/utils/slots">Slots</a></li>
          </ul>
        </li>
      </ul>
    </cork-primary-nav>
    <cork-quick-links highlight two-columns header-component-label="Extensions">
      <cork-icon icon="fas.puzzle-piece"></cork-icon>
      <a href="/extensions/cork-app-utils">Cork App Utils</a>
      <a href="/extensions/cork-app-state">Cork App State</a>
      <a href="/extensions/cork-icon">Cork Icon</a>
      <a href="/extensions/cork-app-build">Cork App Build</a>
      <a href="/extensions/spa-router-middleware">SPA Middleware</a>
    </cork-quick-links>
    <cork-search-form
      placeholder="Search the docs"
      label-text="Search the docs"
      @cork-search=${e => this._onHeaderSearch(e)}>
    </cork-search-form>
    <cork-branding-bar slogan="Cork Theme"></cork-branding-bar>
  </cork-header>
  `;
}

/**
 * @description Renders the footer's build lines, from the build info the server sends (APP_CONFIG.buildInfo, from cork-kube's
 * build info file; see spa-router-middleware): when the code last changed (the commit's time), and the version (tag or branch,
 * and commit). Nothing without build info, e.g. in an image cork-kube didn't build.
 * @returns {TemplateResult|String}
 */
function renderBuildInfo(){
  const info = appConfig.buildInfo;
  if ( !info ) return '';
  const commitTime = info.commitTime ? new Date(info.commitTime) : null;
  const version = [info.tag || info.branch, info.commit ? `(${info.commit})` : ''].filter(Boolean).join(' ');
  return html`
    ${commitTime && !isNaN(commitTime) ? html`<li>Last site update: ${commitTime.toLocaleDateString('en-US', { dateStyle: 'long' })}</li>` : ''}
    ${version ? html`<li>Version: ${version}</li>` : ''}
  `;
}

function renderFooter(){
  return html`
    <footer class="footer dark-background">
      <div class="footer__container">
        <div class="footer__flex">
          <cork-nav-footer>
            <h2>Locations</h2>
            <ul>
              <li><a href="https://library.ucdavis.edu/location/peter-j-shields-library/">Peter J. Shields Library</a></li>
              <li><a href="https://library.ucdavis.edu/location/blaisdell-medical-library/">Blaisdell Medical Library</a></li>
              <li><a href="https://law.ucdavis.edu/library">Mabie Law Library</a></li>
              <li><a href="https://library.ucdavis.edu/archives-and-special-collections/">Archives and Special Collections</a></li>
              <li><a href="https://datalab.ucdavis.edu/">DataLab</a></li>
            </ul>
          </cork-nav-footer>
          <cork-footer-collapse>
            <h2>Support The Library</h2>
            <div>
              <p>Make a gift to support students, faculty, and researchers.</p>
              <p>
                <a href="https://give.ucdavis.edu/ULIB" class="btn btn--primary">Give</a>
              </p>
              <p>
                <a href="https://library.ucdavis.edu/tag/donor-spotlights/">Read Our Donor Spotlights</a>
              </p>
            </div>
          </cork-footer-collapse>
        </div>
        <div class="footer__primary">
          <div class="site-credits">
            <div class="site-credits__logo">
              <a href="https://library.ucdavis.edu" aria-label="UC Davis Library homepage">
                <cork-icon icon="ucdlib-core.ucdlib-signature" auto-height></cork-icon>
              </a>
            </div>
            <p>UC Davis Library<br>100 NW Quad<br>University of California, Davis<br>Davis, CA 95616</p>
            <p><a href="tel:530-752-8792">530-752-8792</a></p>
            <p><a href="https://library.ucdavis.edu/directory/library-services/">Contact Us</a></p>
          </div>
          <div class="social-follow">
            <ul>
              <li><a aria-label="Facebook" href='https://www.facebook.com/UCDavisLibrary/'><cork-icon icon="fab.facebook"></cork-icon></a></li>
              <li><a aria-label="Blue Sky" href='https://bsky.app/profile/ucdavislibrary.bsky.social'><cork-icon icon="fab.bluesky"></cork-icon></a></li>
              <li><a aria-label="Instagram" href='https://www.instagram.com/ucdavislibrary/'><cork-icon icon="fab.instagram"></cork-icon></a></li>
              <li><a aria-label="YouTube" href='https://www.youtube.com/channel/UCRjjo_jpHml_Z3_5ctYq1lA'><cork-icon icon="fab.youtube"></cork-icon></a></li>
              <li><a aria-label="LinkedIn" href='https://www.linkedin.com/showcase/uc-davis-library'><cork-icon icon="fab.linkedin"></cork-icon></a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="uc-footer">
          <p><a href="https://www.ucdavis.edu/">University of California, Davis</a>, One Shields Avenue, Davis, CA 95616 | 530-752-1011</p>
          <ul class="uc-footer__list">
            <li><a href="https://library.ucdavis.edu/directory/library-services/">Questions or comments?</a></li>
            <li><a href="http://ucdavis.edu/help/privacy-accessibility.html">Privacy &amp; Accessibility</a></li>
            <li><a href="https://diversity.ucdavis.edu/principles-community">Principles of Community</a></li>
            <li><a href="https://www.universityofcalifornia.edu/">University of California</a></li>
          </ul>
          <ul class="uc-footer__list">
            ${renderBuildInfo()}
            <li>Copyright © The Regents of the University of California, Davis campus. All rights reserved.</li>
          </ul>
        </div>
    </footer>
  `;
}