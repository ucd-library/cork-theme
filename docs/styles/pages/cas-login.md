# CAS Login

A sign-in page: a centered panel explaining that the site uses UC Davis credentials, with a button that starts the sign-in. For an app's login screen, whatever service handles the sign-in.

## Built from

1. **Site chrome:** [`cork-header`](../../reference/elements/cork-header.md), [breadcrumbs](../navigation/breadcrumbs.md) and [`cork-nav-footer`](../../reference/elements/cork-nav-footer.md) (see [Footer](../navigation/footer.md)).
2. **Page title:** `page-title` (see [Text Components](../content/text-components.md)).
3. **Content:** a centered [panel](../content/panels.md) (`panel--center`) holding a `heading--weighted-underline` heading (see [Typography](../foundations/typography.md)), a sentence, a [primary button](../content/buttons.md), a rule, and a link to another way in.

## Layout

One full-width column: `l-container` holding `l-content`, the same on a phone.

```html preview
<main class="l-main">
  <section>
    <h1 class="page-title">Log In</h1>
  </section>
  <div class="l-container">

    <div class="l-content">
      <div class="panel panel--center o-box">
        <h2 class="heading--weighted-underline">Central Authentication Service (CAS)</h2>
        <p>Access this site using your UC Davis credentials.</p>
        <a href="#" class="btn--primary">Log in</a>
        <hr>
        <a href="#">Visit the administrative access page.</a>
      </div>
    </div>

  </div>
</main>
```

## Sources

- Campus patterns: `upstream/patterns/03-templates/13-CAS-login.hbs` (template) and `upstream/patterns/04-pages/12-cas-login.hbs` (page)
