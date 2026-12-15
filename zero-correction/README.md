# Zero Correction

Subtract a signed zero error from an indicated value.

## Try it

Serve and open the [standalone instrument](index.html) over HTTP. Reading `24.006 mm`, zero error `-.008 mm` gives `24.014 mm`.

## Use it in a page

```html
<script type="module" src="./zero-correction.js"></script>
<caliper-zero-correction></caliper-zero-correction>
```

The equivalent umbrella subpath is `@brajesh31-dev/caliper-study-ui/zero-correction`. See [Install](../INSTALL.md) for the separate scoped package and browser paths.

## State and validation

Use `calculateZeroCorrection({reading,zero})`. An arithmetically corrected value does not establish calibration.

A valid edit updates the draft. Activate **Record result** to publish a `caliper-record` event. Invalid edits or **Reset draft** leave the saved snapshot intact. Use the [API](../docs/API.md) and [measurement conventions](../docs/MEASUREMENT.md) for precision and limitations. Do not supply confidential measurements to support reports.
