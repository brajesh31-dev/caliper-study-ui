# Contributing to Caliper Study UI

Thank you for helping make the bench clearer and more reliable. A good change tells a reviewer which instrument it affects, which value or interaction changed, and how they can see it without access to your real measurements. Read the [Code of Conduct](CODE_OF_CONDUCT.md), [architecture](docs/ARCHITECTURE.md), and [API](docs/API.md) before editing an instrument.

## Pick the right place to work

Each instrument owns its parser/model, element, drawing, and standalone demo in its top-level directory. The umbrella exports those modules and registers all their elements. For a documentation correction, find the canonical guide in the [documentation index](docs/README.md) and link there rather than copying the same instructions. For a potential vulnerability, use [the private route](SECURITY.md).

## Set up and establish a baseline

```sh
npm ci --ignore-scripts
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

Node 22 or newer is required by the developer toolchain. Node and Playwright are not delivered as runtime dependencies of the instruments. You can set `CHROMIUM_BIN` to a compatible local Chrome executable; see [Verification](docs/VERIFICATION.md) for the built-path checks. Run a static server rather than opening HTML directly. Never commit session tokens, proprietary drawings, genuine serial numbers, or inspection reports.

## Write a useful regression check

| Change | Include |
| --- | --- |
| Fixed-point arithmetic | A decimal at the decision edge, then one thousandth either side |
| Unit or rounding logic | An exact rational result and a separately checked display string |
| Draft, record, or undo | Before/after snapshots and the event boundary; include invalid input |
| Pointer motion | Keyboard operation, cancellation, and reduced motion without changing the committed value |
| Packaging or import paths | A clean local tarball install, correct registration, and direct route access |
| Documentation | Working relative links, verified commands, and accurate versions or explicit test limits |

Prefer fictional inputs that demonstrate only one behavior. For example, a 24 mm nominal with 0.050 mm tolerance makes edge inclusion obvious. Do not make an SVG transform the source of arithmetic truth. If a visual update changes timing, verify the reduced-motion behavior and keep textual results available right away.

## Prepare the review

Use one changed file per meaningful commit; keep going through the full change rather than waiting after each commit. A PR should still contain all dependent files and pass as a whole. Describe the observed problem, the smallest useful fix, and exactly which checks passed or could not run. Include screenshots only when they clarify layout or motion; a screenshot cannot prove arithmetic or accessibility. Keep provenance for new artwork and preserve the existing MIT and notice files. Follow [Support](SUPPORT.md) for accessibility and usage reports.

## Before merge or publication

Verify the exact head revision again after any follow-up changes. Check Issues, PRs, applicable security alerts and required workflow jobs separately. Confirm the built gallery still contains all ten original instruments, and compare deployed files when a Pages change goes out. Distribution has its own [release gates](RELEASE.md); never move an existing tag or republish a package to cover a bad result.
