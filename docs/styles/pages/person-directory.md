# Person Directory

A list of people, grouped by type, with a panel of filters beside it. For a staff directory, where each name links to a [person](person.md) page.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), [breadcrumbs](../navigation/breadcrumbs.md) and [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md) (see [Footer](../navigation/footer.md)).
2. **Page title:** `page-title` (see [Text Components](../content/text-components.md)).
3. **Filters:** a [`cork-panel-mobile-collapse`](../../reference/elements/cork-panel-mobile-collapse.md) panel (campus's `panel--mobile-collapse`, which collapses behind its title on phones) holding [text fields](../forms/fields-and-choices.md), a [`cork-select`](../../reference/elements/cork-select.md) for the type (campus uses Web Awesome's `wa-select`; cork-select needs Web Awesome installed), and a [primary button](../content/buttons.md).
4. **Results:** a [panel](../content/panels.md) with a heading for each group, then a person [teaser](../content/cards-and-teasers.md#teaser) for each person, and a [`cork-pager`](../../reference/elements/cork-pager.md) (see [Pager](../navigation/pager.md)). It switches to its mini view ("Page 1 of 7") below 768px of its own width, which in this column is most screen widths; add `no-mini` to keep the page numbers. The teasers' contact icons are the global stylesheet's built-in icons: no Font Awesome needed.

## Layout

`l-container l-basic--flipped` puts the results in the left two thirds and the filters in a sidebar on the right (`l-sidebar-first`) from 992px; narrower, the filters stack above the results, collapsed behind their title.

```html preview
<main class="l-main">
  <section>
    <h1 class="page-title">The Drones Club</h1>
  </section>
  <div class="l-container l-basic--flipped">

    <div class="l-sidebar-first">
      <cork-panel-mobile-collapse class="o-box">
        <h2 class="panel__title">Filter Results</h2>
        <div class="panel__content o-flow">
          <div class="field-container">
            <label for="lastname">Last Name</label>
            <input type="text" id="lastname">
          </div>
          <div class="field-container">
            <label for="type">Type</label>
            <cork-select with-clear placeholder="Select type">
              <select id="type" multiple>
                <option value="1">Members</option>
                <option value="2">Honorary Members</option>
                <option value="3">Staff</option>
              </select>
            </cork-select>
          </div>
          <input type="submit" class="btn--primary-input" value="Apply Filter">
        </div>
      </cork-panel-mobile-collapse>
    </div>

    <div class="l-content">
      <div class="panel o-box">
        <h2>Members</h2>
        <article class="vm-teaser">
          <div class="vm-teaser__figure">
            <a href="#"><img src="https://library.ucdavis.edu/wp-content/uploads/2022/07/0B4A8191b-135x135.jpg" alt="" width="135" height="135" loading="lazy"></a>
          </div>
          <div class="vm-teaser__body">
            <h3 class="vm-teaser__title"><a href="#">Bertie Wooster</a></h3>
            <ul class="u-space-mb--small list--pipe">
              <li>Member</li>
              <li>Membership Committee</li>
            </ul>
            <ul class="vm-teaser__contact list--pipe text--smaller">
              <li><a class="icon icon--link icon--phone" href="#">(530) 555-0117</a></li>
              <li><a class="icon icon--link icon--envelope" href="#">bwooster@ucdavis.edu</a></li>
              <li><a class="icon icon--link icon--web" href="#">drones.example.org</a></li>
            </ul>
            <div class="icon icon--location">The Drones Club, Dover Street</div>
            <div><span class="icon icon--map u-space-mb--small">1 Shields Ave., Davis, CA 95616</span></div>
            <div class="text--smaller u-space-mb"><strong>Office Hours</strong> 11AM-1PM</div>
          </div>
        </article>
        <cork-pager current-page="1" max-page="7" page-param="page"></cork-pager>
      </div>
    </div>

  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/08-person-directory.hbs` (template) and `upstream/patterns/04-pages/08-person-directory.hbs` (page)
