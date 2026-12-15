# Jaw Study

Check one actual dimension against an inclusive, symmetric tolerance band.

## Try it

Serve and open the [standalone instrument](index.html) over HTTP. Nominal `24`, actual `24.050`, tolerance `.05` is within the band; `24.051` is outside.

## Use it in a page

```html
<script type="module" src="./comparator.js"></script>
<caliper-comparator></caliper-comparator>
```

The equivalent umbrella subpath is `@brajesh31-dev/caliper-study-ui/comparator`. See [Install](../INSTALL.md) for the separate scoped package and browser paths.

## State and validation

Clamp is explicit; `value` remains null before the first record. The clamp emits `caliper-clamp`. Use `compare(nominal,actual,tolerance)` if you only need the exact calculation.

Use the [API](../docs/API.md) and [measurement conventions](../docs/MEASUREMENT.md) for precision and limitations. Do not supply confidential measurements to support reports.
