# Batch Gauge

Count true pass/fail results against one inclusive tolerance band.

## Try it

Serve and open the [standalone instrument](index.html) over HTTP. Nominal `24`, tolerance `.05`, readings `23.949,23.95,24,24.05,24.051` records three passing and two failing.

## Use it in a page

```html
<script type="module" src="./batch-gauge.js"></script>
<caliper-batch-gauge></caliper-batch-gauge>
```

The equivalent umbrella subpath is `@brajesh31-dev/caliper-study-ui/batch-gauge`. See [Install](../INSTALL.md) for the separate scoped package and browser paths.

## State and validation

The pure helper is `calculateBatchGauge({nominal,tolerance,measurements})`. For listening to the record from a host page, see the [example](../examples/recording/index.html).

A valid edit updates the draft. Activate **Record result** to publish a `caliper-record` event. Invalid edits or **Reset draft** leave the saved snapshot intact. Use the [API](../docs/API.md) and [measurement conventions](../docs/MEASUREMENT.md) for precision and limitations. Do not supply confidential measurements to support reports.
