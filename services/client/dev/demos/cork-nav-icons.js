import '@ucd-lib/cork-theme/elements/cork-nav-icons';

export const background = 'var(--ucd-blue-80)';

// Starting markup for the cork-nav-icons demo. The last button has no icon, so it isn't shown.
export default `
<cork-nav-icons>
  <a href="#"><cork-icon icon="fas.user"></cork-icon>My library account</a>
  <a href="#"><cork-icon icon="fas.book-bookmark"></cork-icon>Reading list</a>
  <button><cork-icon icon="fas.comments"></cork-icon>Chat with a librarian</button>
  <button>No icon, not shown</button>
</cork-nav-icons>
`;
