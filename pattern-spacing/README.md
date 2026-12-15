# Pattern Spacing

Place equally spaced centers between explicit edge offsets. No center extends past the measured run.

Open [standalone browser instrument](index.html) via HTTP. Import `./pattern-spacing.js` and use `<caliper-pattern-spacing></caliper-pattern-spacing>`.

Edit the labeled input fields and inspect **Draft**. Activate **Record result** to save the draft in the component and emit a bubbling, composed `caliper-record` event. **Reset draft** restores example inputs without changing the recorded result. Read `draft` or `recorded` for a snapshot, or call `calculatePatternSpacing(inputs)` for a pure result. Inputs use signed millimeters with at most three decimals; invalid inputs are reported and not recorded. Values calculated from the readings are presented to three decimals. No state leaves the browser.
