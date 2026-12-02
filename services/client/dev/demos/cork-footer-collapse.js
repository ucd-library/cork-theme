import '@ucd-lib/cork-theme/elements/cork-footer-collapse';

// Shown in campus's footer, which colors the content's text, links and headings
export const outputClass = 'footer';

// Starting markup for the cork-footer-collapse demo. It collapses below 768px wide
export default `
<cork-footer-collapse>
  <h2>Contact Us</h2>
  <p>Peter J. Shields Library<br>100 NW Quad<br>Davis, CA 95616</p>
  <p><a href="#">Ask a Librarian</a></p>
</cork-footer-collapse>
`;
