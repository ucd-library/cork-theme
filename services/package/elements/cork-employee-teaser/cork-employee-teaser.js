import { LitElement } from 'lit';
import { render, styles } from "./cork-employee-teaser.tpl.js";

import fontAwesomeSubsetCss from '@ucd-lib/cork-theme/styles/js/font-awesome-subset.css.js';

/**
 * @description Adds campus's Font Awesome icon subset to the document, once, so the teaser's icons show without the theme's global stylesheet.
 * A shadow root ignores @font-face, so the font is declared on the document.
 */
function adoptIconFont(){
  const sheet = fontAwesomeSubsetCss.styleSheet;
  if ( !sheet || document.adoptedStyleSheets.includes(sheet) ) return;
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
}

/**
 * @description Formats a phone number without a label as the library website does: 10 digits as 530-752-8792, 7 digits as 752-8792.
 * @param {String} value - The phone number.
 * @returns {String}
 */
function formatPhone(value){
  if ( /^\d{10}$/.test(value) ) return `${value.slice(0, 3)}-${value.slice(3, 6)}-${value.slice(6)}`;
  if ( /^\d{7}$/.test(value) ) return `${value.slice(0, 3)}-${value.slice(3)}`;
  return value;
}

/**
 * @description A teaser for a library employee, from the library website's directory.
 * Shown with campus's teaser styles, without needing the theme's global stylesheet.
 *
 * By default, it fetches the person whenever email changes, from the directory API at host + apiPath + email.
 *
 * The photo sits beside the text, or above it when the element is narrow (a container query, so it follows the element's own width).
 * @property {String} email - Email of the person to show. Attribute: email.
 * @property {String} host - Origin of the website whose directory to use. Default: 'https://library.ucdavis.edu'. Attribute: host.
 * @property {String} apiPath - Path of the directory's person endpoint, which the email is added to. Default: '/wp-json/ucdlib-directory/person/'. Attribute: api-path.
 * @property {String} link - Link for the person's name, instead of their directory profile. Attribute: link.
 * @property {Object} data - The directory's response for the person, or null. Set by a fetch, or set it yourself.
 * See API response for property names. Attribute: data.
 * @property {Boolean} noAutoFetch - Doesn't fetch when email changes. Call fetchEmployee() instead. Attribute: no-auto-fetch.
 * @property {Number} emailMax - The most email addresses to show. Default: all. 0 shows none. Attribute: email-max.
 * @property {Number} phoneMax - The most phone numbers to show. Default: all. 0 shows none. Attribute: phone-max.
 * @property {Number} websiteMax - The most websites to show. Default: all. 0 shows none. Attribute: website-max.
 * @property {Number} headingLevel - The heading level of the person's name, 2-6. Default: 3. Attribute: heading-level.
 * @property {String} errorText - Shown when a fetch fails. Default: 'Employee information could not be loaded.' Attribute: error-text.
 * @property {Boolean} noErrorText - Shows nothing when a fetch fails. The error event still fires. Attribute: no-error-text.
 * @event cork-employee-teaser-fetch-start - Fired when a fetch starts. detail: { email, url }. Bubbles and is composed.
 * @event cork-employee-teaser-fetch-complete - Fired when a fetch succeeds. detail: { email, data }. Bubbles and is composed.
 * @event cork-employee-teaser-fetch-error - Fired when a fetch fails: a network error, an error response (e.g. 404 for an unknown email), or bad JSON.
 * detail: { email, error, status }, where status is the response's HTTP status, if there was a response. Bubbles and is composed.
 * A fetch replaced by a newer one (e.g. email changed again) fires no complete or error.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-employee-teaser';
 *
 * // or the class only, without registering the element:
 * import CorkEmployeeTeaser from '@ucd-lib/cork-theme/elements/cork-employee-teaser/cork-employee-teaser.js';
 *
 * @example <caption>Basic</caption>
 * <cork-employee-teaser email="someone@ucdavis.edu"></cork-employee-teaser>
 *
 * @example <caption>One email, no websites, a custom link, and an h2</caption>
 * <cork-employee-teaser email="someone@ucdavis.edu" email-max="1" website-max="0" link="/about/staff/someone" heading-level="2"></cork-employee-teaser>
 *
 * @example <caption>Fetching by hand, and listening</caption>
 * <cork-employee-teaser email="someone@ucdavis.edu" no-auto-fetch no-error-text></cork-employee-teaser>
 *
 * teaser.addEventListener('cork-employee-teaser-fetch-error', e => console.warn(e.detail.status, e.detail.error));
 * await teaser.fetchEmployee();
 *
 * @example <caption>In a Lit template, listening</caption>
 * html`
 *   <cork-employee-teaser
 *     email=${this.email}
 *     @cork-employee-teaser-fetch-complete=${e => this.employee = e.detail.data}
 *     @cork-employee-teaser-fetch-error=${e => console.warn(e.detail.status, e.detail.error)}>
 *   </cork-employee-teaser>
 * `
 */
export default class CorkEmployeeTeaser extends LitElement {

  static get properties() {
    return {
      email: { type: String },
      host: { type: String },
      apiPath: { type: String, attribute: 'api-path' },
      link: { type: String },
      data: { type: Object, attribute: false },
      noAutoFetch: { type: Boolean, attribute: 'no-auto-fetch' },
      emailMax: { type: Number, attribute: 'email-max' },
      phoneMax: { type: Number, attribute: 'phone-max' },
      websiteMax: { type: Number, attribute: 'website-max' },
      headingLevel: { type: Number, attribute: 'heading-level' },
      errorText: { type: String, attribute: 'error-text' },
      noErrorText: { type: Boolean, attribute: 'no-error-text' },
      _status: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.email = '';
    this.host = 'https://library.ucdavis.edu';
    this.apiPath = '/wp-json/ucdlib-directory/person/';
    this.link = '';
    this.data = null;
    this.noAutoFetch = false;
    this.emailMax = undefined;
    this.phoneMax = undefined;
    this.websiteMax = undefined;
    this.headingLevel = 3;
    this.errorText = 'Employee information could not be loaded.';
    this.noErrorText = false;
    this._status = 'idle';
    this._abortController = null;
  }

  /**
   * @description Adds the icon font to the document.
   */
  connectedCallback(){
    super.connectedCallback();
    adoptIconFont();
  }

  /**
   * @description Cancels a fetch in progress when the element is removed.
   */
  disconnectedCallback(){
    this._abortController?.abort();
    super.disconnectedCallback();
  }

  /**
   * @description Fetches the person when email, host or apiPath change, unless noAutoFetch is set.
   * @param {Map} props - Changed properties.
   */
  willUpdate(props){
    if ( this.noAutoFetch ) return;
    if ( props.has('email') || props.has('host') || props.has('apiPath') ) this.fetchEmployee();
  }

  /**
   * @description The directory API URL for the current email. The email is URL-encoded, except its @, which the directory API
   * doesn't decode: it returns not found for %40.
   * @returns {String}
   */
  get url(){
    const email = encodeURIComponent(this.email).replace(/%40/g, '@');
    return `${(this.host || '').replace(/\/+$/, '')}${this.apiPath}${email}`;
  }

  /**
   * @description Fetches the person for the current email from the directory API, and shows them. Cancels a fetch still in progress.
   * With no email, clears the teaser. Fires the fetch-start, fetch-complete and fetch-error events.
   * @returns {Promise<Object|null>} The person's data, or null if there's no email, the fetch failed, or a newer fetch replaced it.
   */
  async fetchEmployee(){
    this._abortController?.abort();
    this._abortController = null;
    if ( !this.email ) {
      this.data = null;
      this._status = 'idle';
      return null;
    }

    const controller = new AbortController();
    this._abortController = controller;
    const email = this.email;
    const url = this.url;
    this._status = 'loading';
    this.data = null;
    this._dispatch('fetch-start', { email, url });

    let status;
    try {
      const response = await fetch(url, { signal: controller.signal });
      status = response.status;
      if ( !response.ok ) throw new Error(`Directory request failed with status ${response.status}`);
      const data = await response.json();
      if ( controller.signal.aborted ) return null;
      this._abortController = null;
      this.data = data;
      this._status = 'complete';
      this._dispatch('fetch-complete', { email, data });
      return data;
    } catch (error) {
      if ( controller.signal.aborted ) return null;
      this._abortController = null;
      this._status = 'error';
      this._dispatch('fetch-error', { email, error, status });
      return null;
    }
  }

  /**
   * @description Fires one of the element's fetch events.
   * @param {String} name - The event name, after 'cork-employee-teaser-'.
   * @param {Object} detail - The event detail.
   */
  _dispatch(name, detail){
    this.dispatchEvent(new CustomEvent(`cork-employee-teaser-${name}`, { detail, bubbles: true, composed: true }));
  }

  /**
   * @description The first items of a list, up to a limit. An unset or negative limit keeps them all.
   * @param {Array} items - The items.
   * @param {Number} max - The limit.
   * @returns {Array}
   */
  _limit(items, max){
    const n = Number(max);
    if ( max === undefined || max === null || Number.isNaN(n) || n < 0 ) return items;
    return items.slice(0, n);
  }

  /**
   * @description The person's contact links, as the library website lists them: emails, phones, the appointment link, then websites.
   * Each list is limited by emailMax, phoneMax and websiteMax.
   * @returns {Object[]} Each { href, label, ariaLabel, additionalText, icon }, where icon is a campus icon name.
   */
  get _contacts(){
    const data = this.data || {};
    const entries = (list) => (Array.isArray(list) ? list : []).filter(item => item?.value);
    const contact = (item, href, icon, label) => ({
      href,
      icon,
      label: item.label || label || item.value,
      ariaLabel: item.ariaLabel || '',
      additionalText: item.additionalText || ''
    });
    const out = [
      ...this._limit(entries(data.contactEmail), this.emailMax).map(item => contact(item, `mailto:${item.value}`, 'envelope')),
      ...this._limit(entries(data.contactPhone), this.phoneMax).map(item => contact(item, `tel:${item.value}`, 'phone', formatPhone(item.value)))
    ];
    if ( data.contactAppointmentUrl ) {
      out.push({ href: data.contactAppointmentUrl, icon: 'calendar', label: 'Book an Appointment', ariaLabel: '', additionalText: '' });
    }
    out.push(...this._limit(entries(data.contactWebsite), this.websiteMax).map(item => contact(item, item.value, 'web')));
    return out;
  }

  /**
   * @description The person's position title and department names, for the position list.
   * @returns {String[]}
   */
  get _positions(){
    const data = this.data || {};
    const departments = Array.isArray(data.departments) && data.departments.length ? data.departments : [data.department];
    return [data.positionTitle, ...departments.map(d => d?.title)].filter(Boolean);
  }

  /**
   * @description The names of the person's libraries, for the location line.
   * @returns {String[]}
   */
  get _libraries(){
    const libraries = Array.isArray(this.data?.libraries) ? this.data.libraries : [];
    return libraries.map(l => l?.name || l?.title).filter(Boolean);
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-employee-teaser'
   */
  static define(tagName='cork-employee-teaser'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
