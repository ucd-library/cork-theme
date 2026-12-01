import '@ucd-lib/cork-theme/elements/cork-panel-mobile-collapse';

export const backgroundMenu = true;

// Starting markup for the cork-panel-mobile-collapse demo. It collapses below 992px wide
export default `
<cork-panel-mobile-collapse class="o-box">
  <h2>Library Hours</h2>
  <section>
    <p>Shields Library is open 7:30am to midnight on weekdays, and 24 hours during finals.</p>
    <p><a href="#">See all library hours</a></p>
  </section>
</cork-panel-mobile-collapse>
`;
