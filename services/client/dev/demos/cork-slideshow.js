import '@ucd-lib/cork-theme/elements/cork-slideshow';

// Starting markup for the cork-slideshow demo: figures with and without titles and captions, and a bare img
export default `
<cork-slideshow thumbnails>
  <figure data-title="Slide Title">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8218b-2000x1707.jpg" alt="UC Davis Library photo 1">
    <figcaption>A <strong>caption</strong>, with some <em>formatting</em>.</figcaption>
  </figure>
  <figure>
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8095b-2000x1408.jpg" alt="UC Davis Library photo 2">
    <figcaption>A caption without a title.</figcaption>
  </figure>
  <figure data-title="Another Title">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8191b-2000x1673.jpg" alt="UC Davis Library photo 3">
  </figure>
  <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8134-2000x1395.jpg" alt="UC Davis Library photo 4">
  <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8075b-2000x1312.jpg" alt="UC Davis Library photo 5">
  <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8170b-2000x3000.jpg" alt="UC Davis Library photo 6">
</cork-slideshow>
`;
