# Tables

Tables for tabular data. A plain `<table>` is styled already; add a modifier for a colored header, striped or highlighted rows, or an admin look. Wrap every table in `responsive-table`, so that a wide one scrolls rather than breaking the page.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partials: `@ucd-lib/cork-theme/styles/js/1_base_html/_tables.css.js` (plain tables), `@ucd-lib/cork-theme/styles/js/2_base_class/_tables.css.js` (the `table--` modifiers) and `@ucd-lib/cork-theme/styles/js/4_component/_responsive-table.css.js`.

## The table

A plain table fills its container's width, with bold, left-aligned headings and a thin light-blue line between rows. Headings sit at the bottom of their cells, and data at the top. A heading element (`<h2>` and so on) in a `<th>` is shrunk to the body text size.

```html preview
<div class="responsive-table" role="region" aria-label="Wodehouse first editions" tabindex="0">
  <table>
    <thead>
    <tr>
      <th>Title</th>
      <th>Published</th>
      <th>Series</th>
      <th>Copies</th>
    </tr>
    </thead>
    <tfoot>
    <tr>
      <th>Total</th>
      <th></th>
      <th></th>
      <th>10</th>
    </tr>
    </tfoot>
    <tbody>
    <tr>
      <td><a href="#">Leave It to Psmith</a></td>
      <td>1923</td>
      <td>Blandings</td>
      <td>2</td>
    </tr>
    <tr>
      <td><a href="#">Summer Lightning</a></td>
      <td>1929</td>
      <td>Blandings</td>
      <td>3</td>
    </tr>
    <tr>
      <td><a href="#">Right Ho, Jeeves</a></td>
      <td>1934</td>
      <td>Jeeves</td>
      <td>4</td>
    </tr>
    <tr>
      <td><a href="#">The Code of the Woosters</a></td>
      <td>1938</td>
      <td>Jeeves</td>
      <td>1</td>
    </tr>
    </tbody>
  </table>
</div>
```

## Scrolling

`responsive-table`, on a wrapper around the table, lets a table that's wider than its container scroll sideways, with a soft shadow at the edge that has more to see. Campus puts it around every table. The wrapper has a white background, for the shadows.

Its attributes make the scrolling region usable from the keyboard: `tabindex="0"` so it can be focused and scrolled with the arrow keys, and `role="region"` with an `aria-label` that names the table, so screen readers announce it.

## Styles

Add one of these to the `<table>`. Each example has the same rows as [The table](#the-table); only the class differs.

### Hover

`table--hover`: a dark blue (Aggie Blue) header with white text, no lines between rows, and a light-blue footer. The row under the pointer turns blue, with white text. Use it for tables people scan along a row, e.g. to compare values.

```html preview
<div class="responsive-table" role="region" aria-label="Wodehouse first editions" tabindex="0">
  <table class="table--hover">
    <thead>
    <tr>
      <th>Title</th>
      <th>Published</th>
      <th>Series</th>
    </tr>
    </thead>
    <tbody>
    <tr>
      <td><a href="#">Leave It to Psmith</a></td>
      <td>1923</td>
      <td>Blandings</td>
    </tr>
    <tr>
      <td><a href="#">Summer Lightning</a></td>
      <td>1929</td>
      <td>Blandings</td>
    </tr>
    <tr>
      <td><a href="#">Right Ho, Jeeves</a></td>
      <td>1934</td>
      <td>Jeeves</td>
    </tr>
    </tbody>
  </table>
</div>
```

### Bordered

`table--bordered`: the plain table, with a gold line under the header. Despite its name, it adds no borders around the table or between columns.

```html preview
<div class="responsive-table" role="region" aria-label="Wodehouse first editions" tabindex="0">
  <table class="table--bordered">
    <thead>
    <tr>
      <th>Title</th>
      <th>Published</th>
      <th>Series</th>
    </tr>
    </thead>
    <tbody>
    <tr>
      <td><a href="#">Leave It to Psmith</a></td>
      <td>1923</td>
      <td>Blandings</td>
    </tr>
    <tr>
      <td><a href="#">Right Ho, Jeeves</a></td>
      <td>1934</td>
      <td>Jeeves</td>
    </tr>
    </tbody>
  </table>
</div>
```

### Striped

`table--striped`: a dark blue header with gold text, alternate rows shaded light gray, and a darker gray footer. For long tables, where the stripes help the eye follow a row.

```html preview
<div class="responsive-table" role="region" aria-label="Wodehouse first editions" tabindex="0">
  <table class="table--striped">
    <thead>
    <tr>
      <th>Title</th>
      <th>Published</th>
      <th>Series</th>
    </tr>
    </thead>
    <tfoot>
    <tr>
      <th>3 titles</th>
      <th></th>
      <th></th>
    </tr>
    </tfoot>
    <tbody>
    <tr>
      <td><a href="#">Leave It to Psmith</a></td>
      <td>1923</td>
      <td>Blandings</td>
    </tr>
    <tr>
      <td><a href="#">Summer Lightning</a></td>
      <td>1929</td>
      <td>Blandings</td>
    </tr>
    <tr>
      <td><a href="#">Right Ho, Jeeves</a></td>
      <td>1934</td>
      <td>Jeeves</td>
    </tr>
    </tbody>
  </table>
</div>
```

Campus's demo gives the striped table's wrapper an inline white background; `responsive-table` is white already, so it isn't needed.

### Admin

`table--admin`: for data in admin screens. A white table with a thin light-blue border, a dark blue header, underlined links, light gray lines between rows, and a gold footer in normal-weight text. It also styles:

- `<mark>` in a cell, as a small red pill with white text, e.g. for a status;
- a row or cell with the `active` class, shaded light green, e.g. for the selected row or the sorted column.

```html preview
<div class="responsive-table" role="region" aria-label="Wodehouse first editions" tabindex="0">
  <table class="table--admin">
    <thead>
    <tr>
      <th>Title</th>
      <th>Published</th>
      <th>Series</th>
    </tr>
    </thead>
    <tfoot>
    <tr>
      <th>3 titles</th>
      <th></th>
      <th></th>
    </tr>
    </tfoot>
    <tbody>
    <tr>
      <td><a href="#">Leave It to Psmith</a></td>
      <td>1923</td>
      <td>Blandings</td>
    </tr>
    <tr class="active">
      <td><a href="#">Right Ho, Jeeves</a></td>
      <td>1934</td>
      <td>Jeeves</td>
    </tr>
    <tr>
      <td><a href="#">The Code of the Woosters</a> <mark>new</mark></td>
      <td>1938</td>
      <td>Jeeves</td>
    </tr>
    </tbody>
  </table>
</div>
```

## Classes

| Class | On | Does |
| --- | --- | --- |
| `responsive-table` | a `<div>` around the table | Scrolls a wide table sideways, with shadows at the edges |
| `table--hover` | `<table>` | Dark blue header; the row under the pointer turns blue |
| `table--bordered` | `<table>` | Gold line under the header |
| `table--striped` | `<table>` | Dark blue header with gold text; alternate rows shaded |
| `table--admin` | `<table>` | Bordered white table with a dark blue header and gold footer |
| `active` | a `<tr>` or `<th>`, in `table--admin` | Shades it light green |

## Accessibility

- **Use tables for data only,** not for layout. For layout, see [Containers and Columns](../layout/containers-and-columns.md).
- **Give columns headings:** put them in `<th>` cells in a `<thead>`. For headings down the side, use `<th scope="row">`.
- **Name the table:** give it a `<caption>`, or name the scrolling wrapper with `aria-label`, as above. Keep `role="region"` and `tabindex="0"` on the wrapper, so keyboard users can scroll it.
- **Don't rely on color alone:** the hover highlight and the admin table's `active` shading are visual only. Say in text which row is selected, or use `aria-selected` or `aria-sort` where they apply.

## Sources

- Campus patterns: `upstream/patterns/00-atoms/tables/` (`00-table.hbs` to `04-table-admin.hbs`)
- Sass: `services/package/styles/sass/1_base_html/_tables.scss`, `2_base_class/_tables.scss` and `_tables-mixin.scss`, `4_component/_responsive-table.scss`
