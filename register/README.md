# Dimension Register

Keep an editable local list of uniquely named dimensions.

## Try it

Serve and open the [standalone instrument](index.html) over HTTP. Add a fictional guide pin at `3.025 mm`, edit its label, cancel with Escape, then remove and undo to recover the same ID.

## Use it in a page

```html
<script type="module" src="./register.js"></script>
<caliper-register></caliper-register>
```

The equivalent umbrella subpath is `@brajesh31-dev/caliper-study-ui/register`. See [Install](../INSTALL.md) for the separate scoped package and browser paths.

## State and validation

Read `value` as a snapshot. `caliper-register` reports action and entries after add/edit/remove/undo. The list is limited to 50 items, uses case-insensitive name uniqueness, and is cleared on reload.

Use the [API](../docs/API.md) and [measurement conventions](../docs/MEASUREMENT.md) for precision and limitations. Do not supply confidential measurements to support reports.
