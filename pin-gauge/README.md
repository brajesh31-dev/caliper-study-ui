# Pin Gauge

Find the largest catalog pin that fits the supplied bore dimension.

## Try it

Serve and open the [standalone instrument](index.html) over HTTP. An `8.025 mm` bore with pins `7.9,8,8.025,8.03` returns `8.025 mm` and zero nominal diametral clearance.

## Use it in a page

```html
<script type="module" src="./pin-gauge.js"></script>
<caliper-pin-gauge></caliper-pin-gauge>
```

The equivalent umbrella subpath is `@brajesh31-dev/caliper-study-ui/pin-gauge`. See [Install](../INSTALL.md) for the separate scoped package and browser paths.

## State and validation

Use `calculatePinGauge({bore,catalog})`. If nothing fits, `pin` is null. Clearance does not establish physical fit.

A valid edit updates the draft. Activate **Record result** to publish a `caliper-record` event. Invalid edits or **Reset draft** leave the saved snapshot intact. Use the [API](../docs/API.md) and [measurement conventions](../docs/MEASUREMENT.md) for precision and limitations. Do not supply confidential measurements to support reports.
