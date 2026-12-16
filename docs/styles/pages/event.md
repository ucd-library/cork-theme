# Event

A single event: its image, date, time and place, a description, and related people and upcoming events in a sidebar. Use it for a talk, workshop, exhibition opening or any other dated happening.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), the [page title](../content/text-components.md) (the event's name) followed by [breadcrumbs](../navigation/breadcrumbs.md), and the [footer](../navigation/footer.md), with [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md).
2. **Main column, the details:** a featured [image](../foundations/images-and-logos.md), the date and time as an `event__date` heading (underlined, with the time in `date-separator` and `date-time` spans), an "Add to my Calendar" [dropdown](../navigation/header-and-menus.md), the place (`icon icon--location event__location`) and a map link (`icon icon--link icon--map`), then [social share](../navigation/social-links.md) links. The location and map icons and the dropdown's arrow are built into the global stylesheet: no Font Awesome needed.
3. **Main column, the body:** paragraphs and `<h2>`s, with an image and a [pull quote](../content/text-components.md) floated right at half width (`u-align--right u-width--half`, see [Utility Classes](../utilities/u-classes.md)), wrapped in `u-clearfix`.
4. **Main column, the footer:** a [download list](../content/lists.md) of documents, then the category and tags as [tags](../content/text-components.md), under [auxiliary headings](../foundations/typography.md).
5. **Sidebar:** a "People" panel of person [listings](../content/cards-and-teasers.md), "Upcoming Events" as an [event list](../content/cards-and-teasers.md), and a [category filter](../forms/search.md).

## Layout

`l-container l-basic--flipped` puts the event in `l-content`, two-thirds wide on the left, and `l-sidebar-second` on the right. Below 992px they stack, the event first. Each region holds `panel o-box` panels. The `event__date` and `event__location` classes work on their own: campus's `event` class on the page wrapper isn't needed.

```html preview
<main class="l-main">
  <section class="">
    <h1 class="page-title">The Market Snodsbury Prize-Giving</h1>
  </section>

  <div class="l-container l-basic--flipped">
    <div class="l-content">
      <div class="panel o-box">
        <div class="u-space-mb--large">
          <img src="https://library.ucdavis.edu/wp-content/uploads/2024/11/aatc_refresh_math_16x9-1536x864.jpg" alt="Students studying at tables in a bright room" width="1280" height="720" loading="lazy" />
        </div>
        <h2 class="event__date">Jul 31, 2026 <span class="date-separator">@</span> <span class="date-time">2:00pm - 4:00pm</span></h2>
        <div class="u-space-mb--small">
          <div class="dropdown">
            <button class="dropdown__btn">Add to my Calendar</button>
            <ul class="dropdown__content">
              <li class="dropdown__item"><a href="">Google Calendar</a></li>
              <li class="dropdown__item"><a href="">Outlook Calendar</a></li>
            </ul>
          </div>
        </div>
        <div>
          <span class="icon icon--location event__location">Market Snodsbury Grammar School, Worcestershire</span>
        </div>
        <div>
          <a class="icon icon--link icon--map" href="#">Map to Event</a>
        </div>

        <div class="u-clearfix">
          <p>Augustus Fink-Nottle presents the prizes. Attendees are asked not to supply the speaker with orange juice.</p>
          <h2>Getting there</h2>
          <div class="u-align--right u-width--half">
            <img src="https://library.ucdavis.edu/wp-content/uploads/2025/07/Bookshelves-near-Circ-Desk-2025-768x576.jpg" alt="Bookshelves showing research using Archives and Special Collections" width="640" height="480" loading="lazy" />
          </div>
          <p>A car leaves Brinkley Court at half past one.</p>
        </div>

        <h2 class="heading--auxiliary">Documents</h2>
        <ul class="list--download u-space-mb--large">
          <li><a class="icon icon--link icon--download" href="">Program</a></li>
        </ul>
      </div>
    </div>

    <div class="l-sidebar-second">
      <div class="panel o-box">
        <h2 class="panel__title">People</h2>
        <div class="vm-listing ">
          <div class="vm-listing__body">
            <h3 class="vm-listing__title"><a href="">Augustus Fink-Nottle</a></h3>
            Newt Studies
          </div>
        </div>
      </div>
      <div class="panel o-box">
        <h2 class="panel__title">Upcoming Events</h2>
        <section class="event-list">
          <div class="vm-listing ">
            <div class="vm-listing__body">
              <h3 class="vm-listing__title"><a href="">The Drones Club Darts Tournament</a></h3>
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

- Campus patterns: `upstream/patterns/03-templates/04-event.hbs` (template), `upstream/patterns/04-pages/04-event.hbs` (page) and `upstream/patterns/02-organisms/body-content/01-event-body.hbs` (the body)
