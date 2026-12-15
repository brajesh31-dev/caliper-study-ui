# Quick start: a bench session

## 1. Open the bench

Use the [live gallery](https://brajesh31-dev.github.io/caliper-study-ui/) or run `python3 -m http.server 8000` from a checkout. Open http://localhost:8000/ in a browser. If you are embedding instead of exploring, start with [Install](INSTALL.md).

## 2. Find the tolerance edge

In [Jaw Study](comparator/index.html), enter nominal `24.000`, actual `24.050`, tolerance `0.050`, all in millimeters. The status says the upper edge is inside. Choose **Clamp and record result** and notice the difference between the text result and the visual jaw travel. Add one thousandth to the actual value: the text now says outside. No visual frame or rounding determines that decision.

## 3. Keep the exact conversion separate

In [Dual Scale](conversion/index.html), enter `1` with millimeters selected. The exact fraction is `5/127 in`; the four-place display is `0.0394 in`. Switch the input unit to inches: the same text `1` now represents one inch, not the converted previous result. It gives `127/5 mm` and `25.4000 mm`.

## 4. Keep a named dimension

In [Dimension Register](register/index.html) add a fictional `Guide pin` at `3.025` mm. Edit the label, then Escape to discard the draft. Remove the original and use **Undo last change**; its stable ID returns. A reload clears the list. Copy only safe, non-confidential examples into a support report.

## 5. Record a batch

Open [Batch Gauge](batch-gauge/index.html). Use nominal `24`, tolerance `.05`, and `23.949,23.950,24,24.050,24.051` as the readings. Expect three inside and two outside. Activate **Record result**, then replace the readings with invalid text. Recording should be disabled, but the saved result is preserved. **Reset draft** restores the illustrative inputs; it does not erase the record.

Next: [measurement conventions](docs/MEASUREMENT.md), [API](docs/API.md), or the [host recording example](examples/recording/index.html).
