import '@ucd-lib/cork-theme/elements/cork-select';

// Starting markup for the cork-select demo. A demo's markup has to start with the element, so the select is named with aria-label here.
// On a page, wrap it in a div.field-container with a label for the select, as in the JSDoc examples
export default `
<cork-select with-clear placeholder="Select formats">
  <select id="demo-format" name="format" multiple aria-label="Format">
    <optgroup label="Print">
      <option value="book">Book</option>
      <option value="journal" data-code="J">Journal</option>
      <option value="map">Map</option>
    </optgroup>
    <optgroup label="Media">
      <option value="video">Video</option>
      <option value="audio">Audio</option>
      <option value="data set">Data Set</option>
    </optgroup>
  </select>
</cork-select>
`;
