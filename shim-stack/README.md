# Shim Stack

Choose up to three separate entries closest to a desired lift.

## Try it

Serve and open the [standalone instrument](index.html) over HTTP. A target of `.40 mm` with `.35,.45` prefers `.35` on an equal-error tie.

## Use it in a page

```html
<script type="module" src="./shim-stack.js"></script>
<caliper-shim-stack></caliper-shim-stack>
```

The equivalent umbrella subpath is `@brajesh31-dev/caliper-study-ui/shim-stack`. See [Install](../INSTALL.md) for the separate scoped package and browser paths.

## State and validation

Use `calculateShimStack({target,shims})`. A catalog entry cannot be reused, but equal values entered twice represent different entries. After favoring undershoot on a tie, the model favors fewer shims.

A valid edit updates the draft. Activate **Record result** to publish a `caliper-record` event. Invalid edits or **Reset draft** leave the saved snapshot intact. Use the [API](../docs/API.md) and [measurement conventions](../docs/MEASUREMENT.md) for precision and limitations. Do not supply confidential measurements to support reports.
