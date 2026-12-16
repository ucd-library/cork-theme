# Event Landing

A list of upcoming events, with filters beside it. Use it as the landing page for a set of [events](event.md), or for any paged list that people narrow down.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), the [page title](../content/text-components.md) followed by [breadcrumbs](../navigation/breadcrumbs.md), and the [footer](../navigation/footer.md), with [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md).
2. **First sidebar:** a "Filter Results" panel: [text fields](../forms/fields-and-choices.md) and a submit button (`btn--primary-input`, see [Buttons](../content/buttons.md)).
3. **Main column:** event [teasers](../content/cards-and-teasers.md), each with its date, map link, place and details link, then a [`cork-pager`](../../reference/elements/cork-pager.md).
4. **Second sidebar:** a "Filter by Category" panel with a [category filter](../forms/search.md); `category-filter__list-item--active` marks the chosen category.

Both filter panels collapse behind their titles on a phone. Campus does this with `panel panel--mobile-collapse` and its own script; in cork-theme use [`cork-panel-mobile-collapse`](../../reference/elements/cork-panel-mobile-collapse.md) instead, which keeps the panel classes. See [Panels](../content/panels.md).

## Layout

`l-container l-basic--flipped` puts `l-content` on the left, two-thirds wide, with `l-sidebar-first` and then `l-sidebar-second` stacked on the right. Below 992px all three stack in source order: the filters, then the events, then the categories.

```html preview
<main class="l-main">
  <section class="">
    <h1 class="page-title">Upcoming Events</h1>
  </section>

  <div class="l-container l-basic--flipped">
    <div class="l-sidebar-first">
      <cork-panel-mobile-collapse class="o-box">
        <h2 class="panel__title">Filter Results</h2>
        <div class="panel__content o-flow">
          <div class="field-container">
            <label for="event-name">Event Name</label>
            <input type="text" id="event-name" placeholder="e.g. Darts Tournament">
          </div>
          <input type="submit" class="btn--primary-input" value="Apply Filter">
        </div>
      </cork-panel-mobile-collapse>
    </div>

    <div class="l-content">
      <div class="panel o-box">
        <article class="vm-teaser   ">
          <div class="vm-teaser__body">
            <h3 class="vm-teaser__title"><a href="">The Drones Club Darts Tournament</a></h3>
            <ul class="vm-teaser__contact list--pipe text--smaller">
              <li><a class="icon icon--link icon--calendar" href="">Aug 5, 2026 <span class="date-separator">@</span> <span class="date-time">8:00 pm</span></a></li>
              <li><a class="icon icon--link icon--map" href="">View Map</a></li>
              <li><div class="icon icon--location">The Drones Club, Dover Street, London</div></li>
              <li><a class="icon icon--link icon--view-more" href="">Event Details</a></li>
            </ul>
          </div>
        </article>
        <cork-pager current-page="1" max-page="7" base-path="/events"></cork-pager>
      </div>
    </div>

    <div class="l-sidebar-second">
      <cork-panel-mobile-collapse class="o-box">
        <h2 class="panel__title">Filter by Category</h2>
        <div class="panel__content">
          <ul class="category-filter">
            <li class="category-filter__list-item category-filter__list-item--active category-brand--admin-blue">
              <a href="" class="category-filter__link">Talks</a>
            </li>
            <li class="category-filter__list-item  category-brand--double-decker">
              <a href="" class="category-filter__link">Exhibitions</a>
            </li>
          </ul>
        </div>
      </cork-panel-mobile-collapse>
    </div>
  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/05-event-landing.hbs` (template) and `upstream/patterns/04-pages/05-event-landing.hbs` (page)
