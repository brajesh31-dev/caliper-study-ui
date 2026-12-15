# Pattern Spacing

Find equal center spacing between explicit edge offsets.

## Try it

Serve and open the [standalone instrument](index.html) over HTTP. Length `96 mm`, left `8 mm`, right `12 mm`, and count `4` fixes first and last centers at `8 mm` and `84 mm`.

## Use it in a page

```html
<script type="module" src="./pattern-spacing.js"></script>
<caliper-pattern-spacing></caliper-pattern-spacing>
```

The equivalent umbrella subpath is `@brajesh31-dev/caliper-study-ui/pattern-spacing`. See [Install](../INSTALL.md) for the separate scoped package and browser paths.

## State and validation

Use `calculatePatternSpacing({length,left,right,count})`. The number of intervals is count minus one; offsets must leave a positive span. The drawing is not a manufacturing template.

A valid edit updates the draft. Activate **Record result** to publish a `caliper-record` event. Invalid edits or **Reset draft** leave the saved snapshot intact. Use the [API](../docs/API.md) and [measurement conventions](../docs/MEASUREMENT.md) for precision and limitations. Do not supply confidential measurements to support reports.
