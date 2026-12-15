# Dual Scale

Convert millimeters or inches without losing the exact fraction.

## Try it

Serve and open the [standalone instrument](index.html) over HTTP. Enter `1 mm`: exact `5/127 in` and rounded `0.0394 in`. Switch units: the input becomes `1 in` and gives `127/5 mm`.

## Use it in a page

```html
<script type="module" src="./conversion.js"></script>
<caliper-conversion></caliper-conversion>
```

The equivalent umbrella subpath is `@brajesh31-dev/caliper-study-ui/conversion`. See [Install](../INSTALL.md) for the separate scoped package and browser paths.

## State and validation

Valid input edits emit `caliper-convert`. Use `convert(text,unit)` for exact numerator/denominator plus display text; invalid arguments return null.

Use the [API](../docs/API.md) and [measurement conventions](../docs/MEASUREMENT.md) for precision and limitations. Do not supply confidential measurements to support reports.
