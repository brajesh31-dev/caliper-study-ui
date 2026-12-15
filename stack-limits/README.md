# Stack Limits

Calculate a worst-case interval using separate negative and positive allowances.

## Try it

Serve and open the [standalone instrument](index.html) over HTTP. Nominal `20,10,6`, minus `.1,.05,.02`, plus `.2,.05,.04` produces `35.830–36.290 mm`.

## Use it in a page

```html
<script type="module" src="./stack-limits.js"></script>
<caliper-stack-limits></caliper-stack-limits>
```

The equivalent umbrella subpath is `@brajesh31-dev/caliper-study-ui/stack-limits`. See [Install](../INSTALL.md) for the separate scoped package and browser paths.

## State and validation

Use `calculateStackLimits({nominal,minus,plus})`. Input lists must align by index and have equal lengths. This sum is not a probability or capability estimate.

A valid edit updates the draft. Activate **Record result** to publish a `caliper-record` event. Invalid edits or **Reset draft** leave the saved snapshot intact. Use the [API](../docs/API.md) and [measurement conventions](../docs/MEASUREMENT.md) for precision and limitations. Do not supply confidential measurements to support reports.
