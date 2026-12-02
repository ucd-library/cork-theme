import '@ucd-lib/cork-theme/elements/cork-image-gallery';

// Starting markup for the cork-image-gallery demo. The last image has no data-pswp-width/height, so its size is measured when it opens
export default `
<cork-image-gallery>
  <h2>Fleetfield Gallery Dog Art</h2>
  <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8218b-2000x1707.jpg" data-pswp-width="2000" data-pswp-height="1707" title="A caption, from the link's title">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8218b-2000x1707.jpg" alt="UC Davis Library photo 1 of 8" loading="lazy">
  </a>
  <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8095b-2000x1408.jpg" data-pswp-width="2000" data-pswp-height="1408">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8095b-2000x1408.jpg" alt="UC Davis Library photo 2 of 8" loading="lazy">
  </a>
  <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8191b-2000x1673.jpg" data-pswp-width="2000" data-pswp-height="1673" title="Another caption">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8191b-2000x1673.jpg" alt="UC Davis Library photo 3 of 8" loading="lazy">
  </a>
  <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8134-2000x1395.jpg" data-pswp-width="2000" data-pswp-height="1395">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8134-2000x1395.jpg" alt="UC Davis Library photo 4 of 8" loading="lazy">
  </a>
  <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8075b-2000x1312.jpg" data-pswp-width="2000" data-pswp-height="1312">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8075b-2000x1312.jpg" alt="UC Davis Library photo 5 of 8" loading="lazy">
  </a>
  <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8243b-2000x1293.jpg" data-pswp-width="2000" data-pswp-height="1293" title="Captions are optional">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8243b-2000x1293.jpg" alt="UC Davis Library photo 6 of 8" loading="lazy">
  </a>
  <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8170b-2000x3000.jpg" data-pswp-width="2000" data-pswp-height="3000">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8170b-2000x3000.jpg" alt="UC Davis Library photo 7 of 8" loading="lazy">
  </a>
  <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8207b-scaled.jpg" title="No width or height given, so it is measured when opened">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8207b-scaled.jpg" alt="UC Davis Library photo 8 of 8" loading="lazy">
  </a>
</cork-image-gallery>
`;
