import '@ucd-lib/cork-theme/elements/cork-collapse';

export const backgroundMenu = true;
export const categoryBrandMenu = true;

// Starting markup for the cork-collapse demo
export default `
<cork-collapse>
  <h3>How do I renew a book?</h3>
  <p>Sign in to your <a href="#">library account</a> and choose Renew. You can renew:</p>
  <ul>
    <li>Books, up to three times</li>
    <li>Media, once</li>
  </ul>
</cork-collapse>
`;
