import '@ucd-lib/cork-theme/elements/cork-nav-footer';

// Shown on the footer's blue, where it normally sits
export const background = 'var(--ucd-blue)';

// Starting markup for the cork-nav-footer demo. It collapses below 768px wide
export default `
<cork-nav-footer>
  <h2>Using the Library</h2>
  <ul>
    <li><a href="#">Hours and Locations</a></li>
    <li><a href="#">Borrowing and Renewing</a></li>
    <li><a href="#">Study Spaces</a></li>
    <li><a href="#">Ask a Librarian</a></li>
  </ul>
</cork-nav-footer>
`;
