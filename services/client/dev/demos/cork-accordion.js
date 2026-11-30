import '@ucd-lib/cork-theme/elements/cork-accordion';

export const backgroundMenu = true;

// Starting markup for the cork-accordion demo
export default `
<cork-accordion>
  <div>How do I renew a book?</div>
  <div>Sign in to your <a href="/account">library account</a> and choose Renew.</div>

  <div>When is the library open?</div>
  <div>See our <a href="/hours">hours</a>.</div>

  <div>How do I access electronic resources?</div>
  <div>Use the VPN or sign in via Single Sign-On (SSO).</div>
</cork-accordion>
`;
