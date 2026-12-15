# Component API

| Tag | State / math export | Event |
| --- | --- | --- |
| `caliper-comparator` | `value` is the last committed result or null. `compare(nominal, actual, tolerance)` takes nonnegative decimal text with up to 3 fractional places. Returns nominal, actual, tolerance and signed deviation in thousandths of a millimeter and boolean within. | `caliper-clamp` on commit |
| `caliper-conversion` | `value` gives the current result or null. `convert(text, unit)` accepts mm or in and returns exact integer numerator/denominator, target unit and rounded decimal text. | `caliper-convert` on valid edits |
| `caliper-register` | `value` is a snapshot of entries with stable nonreused integer ID, label and decimal size text (mm). Names are case-insensitively unique. Maximum 50 entries,1-level undo, no persistence. | `caliper-register`, detail contains snapshot entries and action add/edit/remove/undo |

Events bubble and compose. Arithmetic validity is independent of animation.
