import '@ucd-lib/cork-theme/elements/cork-flip-fact';

export const backgroundMenu = true;
export const categoryBrandMenu = true;

// Starting markup for the cork-flip-fact demo. The wrapper keeps the card a realistic size
export default `
<cork-flip-fact stat="5 million" label="Books and Journals" back-label="Our Collections" style="max-width: 20rem;">
  <cork-icon icon="fas.book"></cork-icon>
  <p>Find print books, ebooks, journals and more in <a href="#">the library catalog</a>, or request items from other libraries.</p>
</cork-flip-fact>
`;
