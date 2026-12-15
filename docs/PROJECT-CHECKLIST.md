# Caliper Study maintenance checklist

Scope: ten existing instruments and their distribution; no new instruments, historical notice, backend, or public npm publish. Keep original artwork and behavior. The two source checklists are applied by purpose, so repeated candidate paths can point to one maintained file.

| Gate | Evidence location |
| --- | --- |
| Identity and usable entry point | [README](../README.md), original [hero](hero.svg), [Quickstart](../QUICKSTART.md) |
| Community and reporting | [Contributing](../CONTRIBUTING.md), [Code of Conduct](../CODE_OF_CONDUCT.md), [Support](../SUPPORT.md), GitHub issue and PR forms |
| Governance, license, and privacy | [Authors](../AUTHORS.md), [Maintainers](../MAINTAINERS.md), [MIT](../LICENSE), [NOTICE](../NOTICE), [Privacy](../PRIVACY.md), [limitations](../DISCLAIMER.md) |
| Architecture and use | [API](API.md), [Architecture](ARCHITECTURE.md), [Design](DESIGN_SYSTEM.md), [Interactions](INTERACTION_SPEC.md), [Measurement](MEASUREMENT.md), [example](../examples/recording/index.html) |
| Browser usability and route compatibility | [Accessibility](../ACCESSIBILITY.md), [Compatibility](../COMPATIBILITY.md), [Verification](VERIFICATION.md) |
| Supply-chain/security and branch state | [Dependency policy](DEPENDENCY_POLICY.md), [Security](../SECURITY.md); exact Actions results and native GitHub alerts reviewed separately |
| Deployment and original release | Exact Pages revision marker, stable tag/archive SHA-256 and prior published-package workflow; [release instructions](../RELEASE.md) |

For each maintenance revision record exact SHA, workflow outcomes, browser/package evidence, live bytes and known manual-test limits before calling it done. Do not point to a different commit's green checks or change a release merely to match documentation. A local or staged result is not a deployed result.
