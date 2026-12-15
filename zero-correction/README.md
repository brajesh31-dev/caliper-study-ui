# Zero Correction

Subtract a signed zero error from an indicated value. Review the result as a draft and apply only when appropriate.

Open [standalone browser instrument](index.html) via HTTP. Import `./zero-correction.js` and use `<caliper-zero-correction></caliper-zero-correction>`.

Edit the labeled input fields and inspect **Draft**. Activate **Record result** to save the draft in the component and emit a bubbling, composed `caliper-record` event. **Reset draft** restores example inputs without changing the recorded result. Read `draft` or `recorded` for a snapshot, or call `calculateZeroCorrection(inputs)` for a pure result. Inputs use signed millimeters with at most three decimals; invalid inputs are reported and not recorded. Values calculated from the readings are presented to three decimals. No state leaves the browser.
