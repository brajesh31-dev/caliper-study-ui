# Caliper Study UI

![Original brass jaws on a glazed slate-blue drafting grid](docs/hero.svg)

**Ten browser-native instruments for working with dimensions, tolerances, and exact unit conversions.** Move from a single tolerance check to a batch, work through a worst-case stack, or keep an editable register of named dimensions. Brass jaws, glazed slate, and layered drawings communicate what the numbers do; the result is always available as text.

[![Live gallery](https://img.shields.io/badge/GitHub%20Pages-live%20gallery-263e50)](https://brajesh31-dev.github.io/caliper-study-ui/) [![MIT license](https://img.shields.io/badge/license-MIT-b89053)](LICENSE) [![GitHub release](https://img.shields.io/github/v/release/brajesh31-dev/caliper-study-ui)](https://github.com/brajesh31-dev/caliper-study-ui/releases)

## Contents

- [🔧 Choose an instrument](#-choose-an-instrument)
- [⚡ Quick start](#-quick-start)
- [📦 Install and distribute](#-install-and-distribute)
- [📐 Measurement rules](#-measurement-rules)
- [🎛️ Design and accessibility](#-design-and-accessibility)
- [✅ Verify and contribute](#-verify-and-contribute)
- [License and credits](#license-and-credits)

## 🔧 Choose an instrument

| Instrument | Useful for | Standalone |
| --- | --- | --- |
| Jaw Study | Judging one actual dimension against an inclusive tolerance band | [Comparator](comparator/index.html) |
| Dual Scale | Seeing the exact fraction and rounded conversion side by side | [Conversion](conversion/index.html) |
| Dimension Register | Naming, editing, and undoing changes to a short in-memory dimension list | [Register](register/index.html) |
| Batch Gauge | Counting measurements inside and outside the same tolerance band | [Batch Gauge](batch-gauge/index.html) |
| Repeatability | Comparing spread and departure from the unrounded mean | [Repeatability](repeatability/index.html) |
| Stack Limits | Adding nominal lengths and asymmetric worst-case bounds | [Stack Limits](stack-limits/index.html) |
| Shim Stack | Choosing up to three catalog entries to approach a target lift | [Shim Stack](shim-stack/index.html) |
| Pin Gauge | Selecting the largest catalog pin that fits the supplied bore dimension | [Pin Gauge](pin-gauge/index.html) |
| Zero Correction | Applying a signed zero offset to a reading | [Zero Correction](zero-correction/index.html) |
| Pattern Spacing | Placing equally spaced centers between two explicit edge offsets | [Pattern Spacing](pattern-spacing/index.html) |

## ⚡ Quick start

Run a static server from the checkout and open http://localhost:8000/. No backend or build is required to use the source gallery.

```sh
python3 -m http.server 8000
```

Start in Jaw Study with nominal `24.000` mm and tolerance `0.050` mm. Enter `24.050` and clamp, then try `24.051`. Only the first is within the band. Use the [hands-on guide](QUICKSTART.md) for four short scenarios, or open the [host integration example](examples/recording/index.html) to see how an application listens to a recorded result.

## 📦 Install and distribute

Caliper Study is a native custom-element library with no runtime package dependencies. Load the umbrella once, or import a single subpath such as `@brajesh31-dev/caliper-study-ui/comparator`. A standalone package is named `@brajesh31-dev/caliper-study-ui-<directory>`. Authenticated GitHub Packages installs, tag-pinned browser delivery, local tarballs, and direct release assets have different verification steps; start with [Install](INSTALL.md). GitHub Pages is the demo host, not a package registry. This repository does not claim a public npm release.

## 📐 Measurement rules

- Enter decimal text as specified by the individual instrument. Most dimensional inputs are in millimeters and accept up to three decimal places. Conversion supports both directions.
- Read the exact quantity where available; the display decimal and geometry can be rounded or scaled separately. The comparator uses integer thousandths for pass/fail.
- Draft and recorded values are different on the seven extended instruments. Invalid drafts and reset do not erase the previous record.
- Treat the kit as an illustrative calculator, not a calibration certificate, inspection system, or fit guarantee. Read the [worked examples](docs/MEASUREMENT.md) and [limitations](DISCLAIMER.md).

## 🎛️ Design and accessibility

Read the [architecture diagrams](docs/ARCHITECTURE.md), [design system](docs/DESIGN_SYSTEM.md), and [interaction specification](docs/INTERACTION_SPEC.md). Controls have labeled native inputs and text outcomes. Use [Accessibility](ACCESSIBILITY.md) for keyboard and reduced-motion behavior and [Compatibility](COMPATIBILITY.md) for verification limits.

## ✅ Verify and contribute

The [documentation index](docs/README.md) links the API, integration, troubleshooting, and maintainers' guides. The [verification guide](docs/VERIFICATION.md) covers exact arithmetic, browser behavior, deployed Pages and archive checks. Read [Contributing](CONTRIBUTING.md), the [Code of Conduct](CODE_OF_CONDUCT.md), and [Support](SUPPORT.md) before opening an issue. Report vulnerabilities using [Security](SECURITY.md), not a public issue.

## License and credits

Original code and drawings by [Brajesh Kumar](AUTHORS.md), under the [MIT License](LICENSE). See [NOTICE](NOTICE) for distribution credit and [Privacy](PRIVACY.md) for what the components and their host can see.
