import '@ucd-lib/cork-theme/elements/cork-toast';

// the toast starts hidden, so a button above the demo shows it
export const actions = [
  { label: 'Show the toast', run: toast => toast.show() }
];

// Starting markup for the cork-toast demo
export default `
<cork-toast type="success">
  Right Ho, Jeeves was added to your list.
</cork-toast>
`;
