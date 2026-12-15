# Caliper Study UI

![Original brass jaws on a glazed slate-blue drafting grid](docs/hero.svg)

Three working instruments for a dimensional bench: compare an actual measurement against a symmetric tolerance band, convert millimeters to inches or back, and keep an editable register of named dimensions.

Run `python3 -m http.server 8000` and open `http://localhost:8000/` for the direct gallery. All controls have standalone demos and archives:

| Instrument | Standalone demo | Package |
| --- | --- | --- |
| Jaw study | [Comparator](comparator/index.html) | `@brajesh31-dev/caliper-study-ui-comparator` |
| Dual scale | [Conversion](conversion/index.html) | `@brajesh31-dev/caliper-study-ui-conversion` |
| Dimension register | [Register](register/index.html) | `@brajesh31-dev/caliper-study-ui-register` |

Pack any one via `npm pack ./comparator`, `npm pack ./conversion`, or `npm pack ./register` and install its tarball offline; `npm pack .` creates the umbrella. Import the package once before adding its tag.

Read the [API](docs/API.md), [motion architecture](docs/ARCHITECTURE.md), [verification](docs/VERIFICATION.md) and [accessibility notes](ACCESSIBILITY.md). The diagrams are illustrative; this isn't calibration software or a substitute for metrology procedures.

Local candidate only; [release gates](RELEASE.md) distinguish local archives, Pages, and hosted registries. [MIT](LICENSE), Brajesh Kumar.

## Install the published kit

[Live instruments](https://brajesh31-dev.github.io/caliper-study-ui/) · [Versioned downloads](https://github.com/brajesh31-dev/caliper-study-ui/releases)

For bundlers, configure the `@brajesh31-dev` scope for `https://npm.pkg.github.com` and authenticate. Install the umbrella `@brajesh31-dev/caliper-study-ui@1.0.0` or choose an independent package from the table. Browser-only pages can use the release archives. Keep registry tokens outside the checkout.

## Extended drafting bench

| Instrument | Use | Independent package |
| --- | --- | --- |
| [Batch Gauge](batch-gauge/README.md) | Sort repeated checks into true pass and fail without rounding the decision. | `@brajesh31-dev/caliper-study-ui-batch-gauge` |
| [Repeatability](repeatability/README.md) | Find spread, mean, and largest distance from the mean for repeated readings of one feature. | `@brajesh31-dev/caliper-study-ui-repeatability` |
| [Stack Limits](stack-limits/README.md) | Combine nominal lengths and asymmetric error bounds; this is a worst-case interval, not a statistical prediction. | `@brajesh31-dev/caliper-study-ui-stack-limits` |
| [Shim Stack](shim-stack/README.md) | Choose up to three distinct shims closest to the desired lift. Ties favor undershoot, then fewer shims. | `@brajesh31-dev/caliper-study-ui-shim-stack` |
| [Pin Gauge](pin-gauge/README.md) | Choose the largest catalog pin no wider than the measured bore; report the remaining diametral clearance. | `@brajesh31-dev/caliper-study-ui-pin-gauge` |
| [Zero Correction](zero-correction/README.md) | Subtract a signed zero error from an indicated value. Review the result as a draft and apply only when appropriate. | `@brajesh31-dev/caliper-study-ui-zero-correction` |
| [Pattern Spacing](pattern-spacing/README.md) | Place equally spaced centers between explicit edge offsets. No center extends past the measured run. | `@brajesh31-dev/caliper-study-ui-pattern-spacing` |
