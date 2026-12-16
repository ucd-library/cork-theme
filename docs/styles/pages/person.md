# Person

A profile page for one person: photo, position, contact details, bio and documents, with a list of their contributions beside it. For a staff or faculty profile, linked from a [person directory](person-directory.md).

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), [breadcrumbs](../navigation/breadcrumbs.md) and [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md) (see [Footer](../navigation/footer.md)).
2. **Page title:** `page-title` (see [Text Components](../content/text-components.md)).
3. **Main column:** a [panel](../content/panels.md) holding the profile: the photo floated right with [utility classes](../utilities/u-classes.md) (`u-align--right u-width--one-third`), position titles, units and pronouns, contact details as a [pipe list](../content/lists.md) with the global stylesheet's built-in icons (`icon icon--phone` and so on: no Font Awesome needed), office hours, the bio, and a [download list](../content/lists.md).
4. **Sidebar:** a [panel](../content/panels.md) of [listings](../content/cards-and-teasers.md#listing) of the person's articles, with a "View All" link.

## Layout

`l-container l-basic--flipped` puts the profile in the left two thirds and the contributions in a sidebar on the right (`l-sidebar-second`) from 992px; narrower, the sidebar stacks below the profile.

```html preview
<main class="l-main">
  <section>
    <h1 class="page-title">Reginald Jeeves</h1>
  </section>
  <div class="l-container l-basic--flipped">

    <div class="l-content">
      <div class="panel o-box">
        <div class="u-align--right u-width--one-third">
          <img src="https://library.ucdavis.edu/wp-content/uploads/2022/12/ASC_RareBooks_ChristmasCarol_Thumbnail-768x768.jpg" alt="An illustration of Ebenezer Scrooge at his desk, by Gordon Ross, 1934" width="520" height="520" loading="lazy">
        </div>
        <h2 class="person__position-title">Head of Reference</h2>
        <ul class="unit-list">
          <li>Shields Library</li>
          <li><a href="#">Special Collections</a></li>
        </ul>
        <div class="person__pronoun">He/Him/His</div>
        <ul class="list--pipe u-space-mb">
          <li class="icon icon--phone">530-555-0142</li>
          <li class="icon icon--link icon--envelope"><a href="#">rjeeves@ucdavis.edu</a></li>
          <li class="icon icon--link icon--web"><a href="#">library.ucdavis.edu</a></li>
          <li class="icon icon--location">Room 22, Shields Library</li>
          <li class="icon icon--map">1 Shields Ave., Davis, CA 95616</li>
        </ul>
        <label for="office-hours">Office Hours</label>
        <p id="office-hours">9am-5pm</p>
        <p>Jeeves answers reference questions of every kind, from the correct form of address for an earl to the plot of Spinoza's Ethics. He reads the Library's collection of P. G. Wodehouse first editions in his spare time.</p>

        <h2 class="heading--auxiliary">Documents</h2>
        <ul class="list--download">
          <li><a class="icon icon--link icon--download" href="#">A Guide to the Wodehouse Collection</a></li>
        </ul>
      </div>
    </div>

    <div class="l-sidebar-second">
      <div class="panel o-box">
        <h2 class="panel__title">Contributions</h2>
        <section class="article-list">
          <div class="vm-listing">
            <div class="vm-listing__body">
              <h3 class="vm-listing__title"><a href="#">Right Ho, Jeeves returns to the reading room</a></h3>
            </div>
          </div>
          <a href="#" class="icon icon--circle-arrow-right">View All</a>
        </section>
      </div>
    </div>

  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/07-person.hbs` (template), `upstream/patterns/04-pages/07-person.hbs` (page) and `upstream/patterns/02-organisms/body-content/02-person-body.hbs` (the profile)
