# Media

Images with captions, video, audio, slideshows and image galleries. For a slideshow or a gallery, use cork-theme's elements: [`cork-slideshow`](#slideshow) and [`cork-image-gallery`](#image-gallery).

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below, and import the elements you use (see each one's page).
- **In a Lit element's shadow DOM:** import `@ucd-lib/cork-theme/styles/js/1_base_html/_media.css.js` for figures, video and audio, and `@ucd-lib/cork-theme/styles/js/4_component/_responsive-iframe.css.js` for embedded video. The elements bring their own styles.
- **Images:** the global stylesheet makes every `<img>`, `<video>` and `<embed>` shrink to fit its container, keeping its shape. Give images their `width` and `height`, so the page doesn't jump as they load.

## Figure with a caption

An image with a caption below it, in small gray italics, centered. The caption wraps to the image's width.

```html preview
<figure>
  <img src="https://library.ucdavis.edu/wp-content/uploads/2026/02/book03-768x576.jpeg" alt="An open book with woodcut illustrations on both pages" width="640" height="480" loading="lazy" />
  <figcaption>Woodcut illustrations, from Archives and Special Collections</figcaption>
</figure>
```

The `<figure>` and `<figcaption>` are styled as they are: no classes needed. A figure also suits a video or an embed, as below.

## Embedded video

Wrap a YouTube, Vimeo or Kaltura iframe in `responsive-iframe`, and it fills the container's width at 16:9.

```html preview
<div class="responsive-iframe">
  <iframe src="https://www.youtube.com/embed/nZZDAzErkIU" width="853" height="480" frameborder="0" allowfullscreen title="A tour of the Wodehouse Collection" loading="lazy"></iframe>
</div>
```

Campus's markup also adds `responsive-iframe--16x9`, which has no styles: 16:9 is the default. For other shapes, add one of these:

- `responsive-iframe--4x3`: 4:3.
- `responsive-iframe--playlist-vertical`: square, for a Kaltura (Aggie Video) playlist with its list below the video.
- `responsive-iframe--flush`: no space below.

An Aggie Video playlist is a Kaltura iframe like any other. Campus's newer playlist embed has no wrapper, so it shows at the browser's default iframe size: wrap it in `responsive-iframe` too.

```html
<div class="responsive-iframe responsive-iframe--playlist-vertical">
  <iframe src='https://www.kaltura.com/p/1770401/embedPlaykitJs/uiconf_id/56019452?iframeembed=true&playlist_id=1_h5id0sfg&config[provider]={"widgetId":"1_bg761wau"}' allowfullscreen webkitallowfullscreen mozAllowFullScreen allow='autoplay *; fullscreen *; encrypted-media *' sandbox="allow-downloads allow-forms allow-same-origin allow-scripts allow-top-navigation allow-pointer-lock allow-popups allow-modals allow-orientation-lock allow-popups-to-escape-sandbox allow-presentation allow-top-navigation-by-user-activation" frameborder='0' title="Wodehouse readings playlist" loading="lazy"></iframe>
</div>
```

## Video and audio

A `<video>` shrinks to fit its container; an `<audio>` player has no styles of its own. Give each `controls`, and put a link to the file inside `<video>` for browsers that can't play it.

## Slideshow

Use [`cork-slideshow`](../../reference/elements/cork-slideshow.md) rather than campus's markup: a slideshow of images with titles and captions, previous and next buttons, dots, swiping, and an optional strip of thumbnails. It's built on Web Awesome's carousel, which your app must install itself (see its page).

```html preview
<cork-slideshow thumbnails>
  <figure data-title="The Reading Room">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2026/06/ArtScapes_16x9-1536x864.jpg" alt="The Main Reading Room at Shields Library, with study tables" width="1280" height="720">
    <figcaption>Where the <strong>Wodehouse Collection</strong> may be read.</figcaption>
  </figure>
  <figure data-title="Blandings Castle">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2025/02/Beaulieu-Vineyard-Winery_16x9-1536x864.jpg" alt="A black and white photo of a stone building with a tiled roof" width="1280" height="720">
    <figcaption>From the estate records.</figcaption>
  </figure>
  <img src="https://library.ucdavis.edu/wp-content/uploads/2026/01/Arboretum-Room-204_16x9-1536x864.jpg" alt="A room with a conference table and chairs" width="1280" height="720">
</cork-slideshow>
```

## Image gallery

Use [`cork-image-gallery`](../../reference/elements/cork-image-gallery.md) rather than campus's markup: a grid of thumbnails that open full size in a lightbox, with zoom, swiping and captions. With `poster`, it shows only the first image, full width, with the gallery's title below it.

```html preview
<cork-image-gallery group-label="Sighthounds in the collection">
  <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8095b-2000x1408.jpg" data-pswp-width="2000" data-pswp-height="1408" title="A sighthound in full stride, in dark bronze">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8095b-768x541.jpg" alt="A sculpture of a running sighthound" width="300" height="211">
  </a>
  <a href="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8170b-2000x3000.jpg" data-pswp-width="2000" data-pswp-height="3000" title="A porcelain lady with her borzoi">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8170b-768x1152.jpg" alt="A porcelain figurine of a woman walking a white borzoi" width="200" height="300">
  </a>
</cork-image-gallery>
```

## Classes

| Class | On | Does |
| --- | --- | --- |
| `responsive-iframe` | `<div>` around an iframe | Fills the width at 16:9 |
| `responsive-iframe--4x3` | with `responsive-iframe` | 4:3 |
| `responsive-iframe--playlist-vertical` | with `responsive-iframe` | Square, for a playlist below its video |
| `responsive-iframe--flush` | with `responsive-iframe` | No space below |

## Accessibility

- **Images:** give each image alt text that says what it shows, or an empty `alt=""` if it's decorative. A caption doesn't replace alt text: a screen reader reads both.
- **Iframes:** give each one a `title` naming what's in it.
- **Video and audio:** provide captions or a transcript, and don't autoplay with sound. Keep `controls`, so users can pause.
- **Fallback:** put a link to the file inside `<video>`, for browsers that can't play it.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/media/00-figure-with-caption.hbs`, `00-atoms/media/` (`00-video`, `01-video-youtube`, `01-video-aggie-playlist`, `01-video-aggie-playlist-modern`, `02-audio`), and, replaced by elements, `01-molecules/media/01-image-gallery.hbs`, `01-image-gallery-poster.hbs`, `02-slideshow.hbs`, `00-atoms/images/12-slideshow.hbs`, `13-slideshow-thumbnail.hbs`, `17-gallery-full.hbs`, `18-gallery-thumbnail.hbs`
- Sass: `services/package/styles/sass/1_base_html/_media.scss`, `4_component/_responsive-iframe.scss`
