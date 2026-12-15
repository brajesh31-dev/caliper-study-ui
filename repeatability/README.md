# Repeatability

Review spread, unrounded mean and greatest distance from that mean.

## Try it

Serve and open the [standalone instrument](index.html) over HTTP. `24.021,24.017,24.023,24.016` has a span of `.007 mm` and an unrounded mean of `24.01925 mm`.

## Use it in a page

```html
<script type="module" src="./repeatability.js"></script>
<caliper-repeatability></caliper-repeatability>
```

The equivalent umbrella subpath is `@brajesh31-dev/caliper-study-ui/repeatability`. See [Install](../INSTALL.md) for the separate scoped package and browser paths.

## State and validation

Use `calculateRepeatability({readings})`. The local decimal display can round values that divide to fractional thousandths; keep the precise result for analysis.

A valid edit updates the draft. Activate **Record result** to publish a `caliper-record` event. Invalid edits or **Reset draft** leave the saved snapshot intact. Use the [API](../docs/API.md) and [measurement conventions](../docs/MEASUREMENT.md) for precision and limitations. Do not supply confidential measurements to support reports.
