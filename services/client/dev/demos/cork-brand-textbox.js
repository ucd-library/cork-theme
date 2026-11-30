import '@ucd-lib/cork-theme/elements/cork-brand-textbox';

export const backgroundMenu = true;
export const categoryBrandMenu = true;

// Starting markup for the cork-brand-textbox demo
export default `
<cork-brand-textbox collapsible>
  <h3>Finals week hours</h3>
  <p>Shields Library is open 24 hours during finals. See <a href="#">all library hours</a>.</p>
  <ul>
    <li>Bring your student ID after midnight</li>
    <li>Quiet floors are 3 and 4</li>
  </ul>
  <p><a href="#" class="btn btn--primary">Primary Button</a></p>
  <p><a href="#" class="btn btn--alt">Alternative Button</a></p>
  <blockquote>
    <p>Here's a blockquote.</p>
  </blockquote>
</cork-brand-textbox>
`;
