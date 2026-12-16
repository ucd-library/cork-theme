import { LitElement } from 'lit';
import { render, styles } from "./cork-select.tpl.js";

import '@awesome.me/webawesome/dist/components/select/select.js';
import '@awesome.me/webawesome/dist/components/option/option.js';
import '@awesome.me/webawesome/dist/components/divider/divider.js';

import { MutationObserverController } from '@ucd-lib/cork-theme/utils/controllers';

/**
 * @description A select menu with campus's styles, built on Web Awesome's select (wa-select), from a native select element.
 * Multiple selects show their choices as tags. Option groups (optgroup) are shown as headings, with dividers between them.
 *
 * Web Awesome is an optional peer dependency of this package: apps that use cork-select must install it, with npm install @awesome.me/webawesome.
 *
 * The select stays the real form control: the user's choices are set on its options (the selected property only, never the markup, so templates
 * that render it, e.g. Lit's, aren't disturbed), and it fires change and input events, so a form submits the chosen values.
 * Changes to the select's options and attributes are followed, as are a form reset, and changes to its selection with a change event.
 * To set the selection from code without an event, e.g. a Lit property binding, set the element's value instead of the select's.
 * With required, an empty selection stops the form submitting, with the message shown on this element.
 *
 * Label it as you would the select: with a label element outside this element whose for is the select's id, which is used as its name
 * for screen readers, and focuses it when clicked. For no visible label, use a visually hidden label (campus's u-hidden--visually class),
 * whose text includes the placeholder's words, so voice control users can say what they see. An aria-label on the select also works.
 *
 * In a single select, an option with an empty value, e.g. <option value="">Choose a format</option>, is the empty choice:
 * it isn't listed, and its text is the placeholder if there's no placeholder attribute.
 * @property {String|String[]} value - The selected value, or values with multiple: the values of the select's selected options. Default: ''.
 * Set it to change the selection, which also sets the select's options, e.g. from a Lit property binding.
 * @property {String} placeholder - Shown when nothing is selected. Default: the text of the select's empty option, if it has one. Attribute: placeholder.
 * @property {Boolean} withClear - Shows a button that clears the selection. Attribute: with-clear.
 * @property {Number} maxOptionsVisible - With multiple, how many tags to show before "+n". 0 shows them all. Default: 3. Attribute: max-options-visible.
 * @slot - A select element. Its multiple, disabled and required attributes are used. Not shown itself.
 * @event cork-select-change - Fired when the user changes the selection. Bubbles and is composed.
 * detail.value: the selected value, '' if none; with multiple, an array of the selected values.
 * detail.selectedOptions: the selected options, always an array (empty if none), each { value, text, data }, where data is the option's data- attributes (its dataset).
 * @example <caption>Import</caption>
 * // first, in your app: npm install @awesome.me/webawesome
 * import '@ucd-lib/cork-theme/elements/cork-select';
 *
 * // or the class only, without registering the element:
 * import CorkSelect from '@ucd-lib/cork-theme/elements/cork-select/cork-select.js';
 *
 * @example <caption>Basic</caption>
 * <div class="field-container">
 *   <label for="sort">Sort by</label>
 *   <cork-select>
 *     <select id="sort" name="sort">
 *       <option value="relevance">Relevance</option>
 *       <option value="date">Date</option>
 *       <option value="title">Title</option>
 *     </select>
 *   </cork-select>
 * </div>
 *
 * @example <caption>Multiple, with option groups and a clear button</caption>
 * <div class="field-container">
 *   <label for="format">Format</label>
 *   <cork-select with-clear placeholder="Select formats">
 *     <select id="format" name="format" multiple>
 *       <optgroup label="Print">
 *         <option value="book">Book</option>
 *         <option value="journal" data-code="J">Journal</option>
 *       </optgroup>
 *       <optgroup label="Media">
 *         <option value="video">Video</option>
 *         <option value="audio">Audio</option>
 *       </optgroup>
 *     </select>
 *   </cork-select>
 * </div>
 *
 * @example <caption>Multiple, with options selected to start</caption>
 * <!-- the selected attribute sets the starting selection, e.g. from the server, and what a form reset goes back to -->
 * <div class="field-container">
 *   <label for="subjects">Subjects</label>
 *   <cork-select with-clear>
 *     <select id="subjects" name="subjects" multiple>
 *       <option value="art" selected>Art</option>
 *       <option value="biology">Biology</option>
 *       <option value="chemistry" selected>Chemistry</option>
 *       <option value="history">History</option>
 *     </select>
 *   </cork-select>
 * </div>
 *
 * @example <caption>Without a visible label</caption>
 * <div class="field-container">
 *   <label for="library" class="u-hidden--visually">Choose a library</label>
 *   <cork-select>
 *     <select id="library" name="library">
 *       <option value="">Choose a library</option>
 *       <option value="shields">Shields Library</option>
 *       <option value="blaisdell">Blaisdell Medical Library</option>
 *     </select>
 *   </cork-select>
 * </div>
 *
 * @example <caption>Listening for changes</caption>
 * ele.addEventListener('cork-select-change', e => {
 *   console.log(e.detail.value);                       // 'journal', or ['book', 'journal'] with multiple
 *   console.log(e.detail.selectedOptions[0]?.text);     // 'Journal'
 *   console.log(e.detail.selectedOptions[0]?.data.code); // 'J'
 * });
 *
 * @example <caption>In a Lit template, set the selection on the element</caption>
 * html`
 *   <cork-select .value=${this.format} @cork-select-change=${e => this.format = e.detail.value}>
 *     <select id="format" name="format">
 *       ${this.formats.map(f => html`<option value=${f.value}>${f.label}</option>`)}
 *     </select>
 *   </cork-select>
 * `
 */
export default class CorkSelect extends LitElement {

  static get properties() {
    return {
      placeholder: { type: String },
      withClear: { type: Boolean, attribute: 'with-clear' },
      maxOptionsVisible: { type: Number, attribute: 'max-options-visible' },
      _items: { state: true },
      _selectState: { state: true },
      _label: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.placeholder = '';
    this.withClear = false;
    this.maxOptionsVisible = 3;
    this._items = [];
    this._options = [];
    this._selectState = { multiple: false, disabled: false, required: false, emptyText: '' };
    this._label = '';
    this._select = null;
    this._labelEle = null;
    this._form = null;
    this._syncing = false;

    this._onSelectChange = this._onSelectChange.bind(this);
    this._onSelectInvalid = this._onSelectInvalid.bind(this);
    this._onFormReset = this._onFormReset.bind(this);
    this._onLabelClick = this._onLabelClick.bind(this);

    this.ctl = {
      mutationObserver: new MutationObserverController(
        this,
        {childList: true, subtree: true, attributes: true, characterData: true},
        this._onMutation
      )
    };
  }

  /**
   * @description The selected value, or values with multiple, from the select. '' if none.
   * @returns {String|String[]}
   */
  get value(){
    const selected = this._selectedOptions().map(o => o.value);
    return this._selectState.multiple ? selected : (selected[0] ?? '');
  }

  /**
   * @description Selects the options with these values, in the select and the menu. Fires no events.
   * @param {String|String[]} value - A value, or values with multiple.
   */
  set value(value){
    const values = (Array.isArray(value) ? value : [value]).filter(v => v !== undefined && v !== null).map(String);
    if ( !this._select ) {
      this._pendingValue = values;
      return;
    }
    this._setSelectSelection(values);
    this.requestUpdate();
  }

  /**
   * @description The shadow DOM wa-select.
   * @returns {HTMLElement|null}
   */
  get waSelect(){
    return this.renderRoot?.querySelector?.('wa-select') || null;
  }

  /**
   * @description Stops following the select, its form and its label.
   */
  disconnectedCallback(){
    this._watch(null);
    super.disconnectedCallback();
  }

  /**
   * @description Callback for MutationObserverController. Also runs when the host connects.
   * Reads the select's options, groups and attributes, follows its form and label, and updates the menu.
   */
  _onMutation(){
    const select = this.querySelector(':scope > select');
    if ( select !== this._select ) this._watch(select);
    if ( !select ) {
      this._items = [];
      this._options = [];
      return;
    }
    if ( this._pendingValue ) {
      this._setSelectSelection(this._pendingValue);
      this._pendingValue = null;
    }

    const multiple = select.multiple;
    const options = [];
    let emptyText = '';
    const readOption = (option) => {
      if ( !multiple && option.value === '' ) {
        emptyText = emptyText || option.textContent.trim();
        return null;
      }
      const item = {
        key: `o${options.length}`,
        value: option.value,
        text: option.textContent.trim(),
        disabled: option.disabled,
        ele: option
      };
      options.push(item);
      return item;
    };
    const items = [];
    for ( const child of Array.from(select.children) ) {
      if ( child.localName === 'option' ) {
        const item = readOption(child);
        if ( item ) items.push(item);
      } else if ( child.localName === 'optgroup' ) {
        const groupOptions = Array.from(child.children).filter(c => c.localName === 'option').map(readOption).filter(Boolean);
        items.push({ group: child.label || child.getAttribute('label') || '', options: groupOptions, disabled: child.disabled });
      }
    }
    this._options = options;
    this._items = items;
    this._selectState = { multiple, disabled: select.disabled, required: select.required, emptyText };
    this._findLabel();
  }

  /**
   * @description Starts following a select's events, its form's reset, and its label, and stops following the previous select's.
   * @param {HTMLSelectElement|null} select - The select, or null to stop.
   */
  _watch(select){
    if ( this._select ) {
      this._select.removeEventListener('change', this._onSelectChange);
      this._select.removeEventListener('invalid', this._onSelectInvalid);
    }
    this._form?.removeEventListener('reset', this._onFormReset);
    this._labelEle?.removeEventListener('click', this._onLabelClick);
    this._labelEle = null;
    this._select = select;
    this._form = select?.form || null;
    if ( !select ) return;
    select.addEventListener('change', this._onSelectChange);
    select.addEventListener('invalid', this._onSelectInvalid);
    this._form?.addEventListener('reset', this._onFormReset);
  }

  /**
   * @description Finds the select's name for screen readers: its label element (outside this element, with for set to the select's id),
   * or its aria-label, or the text of its aria-labelledby elements. A click on the label element focuses the menu.
   */
  _findLabel(){
    const select = this._select;
    const root = this.getRootNode();
    const labelEle = select.id && root.querySelector ? root.querySelector(`label[for="${CSS.escape(select.id)}"]`) : null;
    if ( labelEle !== this._labelEle ) {
      this._labelEle?.removeEventListener('click', this._onLabelClick);
      labelEle?.addEventListener('click', this._onLabelClick);
      this._labelEle = labelEle;
    }
    let label = labelEle?.textContent.trim() || select.getAttribute('aria-label') || '';
    if ( !label && select.getAttribute('aria-labelledby') && root.getElementById ) {
      label = select.getAttribute('aria-labelledby').split(/\s+/).map(id => root.getElementById(id)?.textContent.trim()).filter(Boolean).join(' ');
    }
    this._label = label;
  }

  /**
   * @description Focuses the menu when its label is clicked, since the label points at the select, which isn't shown.
   * @param {MouseEvent} e - The click event.
   */
  _onLabelClick(e){
    e.preventDefault();
    this.waSelect?.focus();
  }

  /**
   * @description The select's selected options, excluding a single select's empty option.
   * @returns {HTMLOptionElement[]}
   */
  _selectedOptions(){
    if ( !this._select ) return [];
    return Array.from(this._select.selectedOptions).filter(o => this._selectState.multiple || o.value !== '');
  }

  /**
   * @description The menu's value: the keys of the menu options matching the select's selected options.
   * @returns {String|String[]}
   */
  _getMenuValue(){
    const selected = new Set(this._selectedOptions());
    const keys = this._options.filter(o => selected.has(o.ele)).map(o => o.key);
    return this._selectState.multiple ? keys : (keys[0] || '');
  }

  /**
   * @description Selects the select's options with these values, and deselects the rest, by their selected property only.
   * For a single select with no value, selects its empty option, or none.
   * @param {String[]} values - The values.
   */
  _setSelectSelection(values){
    const select = this._select;
    if ( !select ) return;
    const wanted = new Set(values);
    if ( select.multiple ) {
      Array.from(select.options).forEach(o => { o.selected = wanted.has(o.value); });
      return;
    }
    const match = Array.from(select.options).find(o => wanted.has(o.value) && o.value !== '');
    if ( match ) {
      match.selected = true;
      return;
    }
    const empty = Array.from(select.options).find(o => o.value === '');
    if ( empty ) {
      empty.selected = true;
    } else {
      select.selectedIndex = -1;
    }
  }

  /**
   * @description Called when the user changes the menu. Stops the menu's own change and input events, sets the select's options,
   * fires change and input on the select, so a form and its listeners see the change, and fires cork-select-change.
   * @param {Event} e - The menu's change event.
   */
  _onMenuChange(e){
    e.stopPropagation();
    const keys = new Set([].concat(this.waSelect?.value || []).filter(Boolean));
    const values = this._options.filter(o => keys.has(o.key)).map(o => o.value);
    this._setSelectSelection(values);

    this._syncing = true;
    this._select.dispatchEvent(new Event('input', { bubbles: true }));
    this._select.dispatchEvent(new Event('change', { bubbles: true }));
    this._syncing = false;

    const selectedOptions = this._selectedOptions().map(o => ({ value: o.value, text: o.textContent.trim(), data: { ...o.dataset } }));
    this.dispatchEvent(new CustomEvent('cork-select-change', {
      detail: { value: this.value, selectedOptions },
      bubbles: true,
      composed: true
    }));
    this.requestUpdate();
  }

  /**
   * @description Stops the menu's own input events, which would otherwise come from this element with no detail.
   * @param {Event} e - The menu's input event.
   */
  _onMenuInput(e){
    e.stopPropagation();
  }

  /**
   * @description Updates the menu when the select's selection is changed from outside, with a change event. Ignores the events this element fires.
   */
  _onSelectChange(){
    if ( this._syncing ) return;
    this.requestUpdate();
  }

  /**
   * @description Updates the menu after its form is reset, once the reset has set the select back to its default options.
   */
  _onFormReset(){
    setTimeout(() => this.requestUpdate());
  }

  /**
   * @description Shows a required select's validation message on the menu, since the select isn't shown.
   * @param {Event} e - The select's invalid event.
   */
  _onSelectInvalid(e){
    e.preventDefault();
    const menu = this.waSelect;
    if ( !menu ) return;
    menu.focus();
    menu.reportValidity?.();
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-select'
   */
  static define(tagName='cork-select'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
