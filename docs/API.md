# Component API

Use one import path for each desired element. The umbrella registers all ten tags; its subpath exports and standalone package entries allow smaller registrations. For installation and test conditions see [Install](../INSTALL.md) and [Compatibility](../COMPATIBILITY.md).

## Original three instruments

| Tag | State / math export | Event |
| --- | --- | --- |
| `caliper-comparator` | `value` is the last committed result or null. `compare(nominal, actual, tolerance)` takes nonnegative decimal text with up to 3 fractional places. Returns nominal, actual, tolerance and signed deviation in thousandths of a millimeter and boolean within. | `caliper-clamp` on commit |
| `caliper-conversion` | `value` gives the current result or null. `convert(text, unit)` accepts `mm` or `in`, with one to six integer digits and optionally up to six fractional digits and returns exact integer numerator/denominator, target unit and rounded decimal text. | `caliper-convert` on valid edits |
| `caliper-register` | `value` is a snapshot of entries with stable nonreused integer ID, label and decimal size text (mm). Names are case-insensitively unique. Maximum 50 entries, one level undo, no persistence. | `caliper-register`, detail contains snapshot entries and action add/edit/remove/undo |

Events bubble and compose. Arithmetic validity is independent of animation.

## Seven additional instruments

Each exposes `draft` and `recorded` as snapshot getters. Successful **Record result** replaces the previous record and emits a bubbling, composed `caliper-record` event with the saved result. An invalid draft never overwrites a record. **Reset draft** restores example inputs only. Each pure function accepts an object and returns metrics; dimensional integer metrics use thousandths of a millimeter unless they derive from division, in which case they may include fractional thousandths.

| Standalone tag suffix | Pure export | Input keys | Distinct result |
| --- | --- | --- | --- |
| `batch-gauge` | `calculateBatchGauge` | nominal, tolerance, measurements | Pass/fail counts at inclusive bounds |
| `repeatability` | `calculateRepeatability` | readings | Span, unrounded mean, and deviation |
| `stack-limits` | `calculateStackLimits` | nominal, minus, plus | Worst-case signed lower/upper bounds |
| `shim-stack` | `calculateShimStack` | target, shims | Best available stack and residual error |
| `pin-gauge` | `calculatePinGauge` | bore, catalog | Largest fitting pin or null; diametral clearance |
| `zero-correction` | `calculateZeroCorrection` | reading, zero | Signed correction, not calibration certification |
| `pattern-spacing` | `calculatePatternSpacing` | length, left, right, count | Equal pitch and ordered centers between fixed endpoints |

List-valued inputs are comma-delimited decimal millimeter strings with at most 24 entries. Shim selection uses up to three supplied entries and does not reuse a list entry; duplicate thickness values denote separate physical shims. These tools calculate from your input; they do not certify hardware, measurement procedures or fit.

## Listener example and output ownership

```js
await import('@brajesh31-dev/caliper-study-ui/batch-gauge');
const instrument = document.querySelector('caliper-batch-gauge');
instrument.addEventListener('caliper-record', ({detail}) => {
  document.querySelector('#result').textContent =
    `${detail.passed} within; ${detail.failed} outside`;
});
```

The seven extended helpers throw on invalid argument fields; their UI turns invalid edits into an unavailable draft while preserving the previous record. Comparator and conversion pure helpers return null for invalid input instead. Treat event payloads as view data, not a secure boundary. See the [working host example](../examples/recording/index.html) and [measurement conventions](MEASUREMENT.md).
