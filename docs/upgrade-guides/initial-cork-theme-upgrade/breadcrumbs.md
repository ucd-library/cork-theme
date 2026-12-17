# Breadcrumbs

Breadcrumb class and markup are nearly identical: 

```html
<ol class="breadcrumbs ">
  <li>
    <a href="/">Home</a>
  </li>
  <li>
    Current Page
  </li>
</ol>
```

Except campus's new design adds a row of decorative dots after the trail. Add it yourself: it's a `<div class="breadcrumbs__dots">` after the `<ol>`, not something the stylesheet adds:
```html
<ol class="breadcrumbs">
  <li>
    <a href="/">Home</a>
  </li>
  <li>
    Current Page
  </li>
</ol>
<div class="breadcrumbs__dots"></div>
```