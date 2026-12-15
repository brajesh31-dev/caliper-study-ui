# Caliper Study release procedure

This document describes the maintainer gates, not authorization to publish. The existing `v1.0.0` tag and archives are immutable. Pages can be updated by maintenance on main without publishing a new version. Public npm belongs to the owner and is not a step of this repository maintenance.

## 1. Prove the candidate

- Capture the full main SHA and exact versions of the umbrella plus ten instrument manifests.
- Verify only `main` remains after preserving unique work. Clear issues and PRs with evidence, including Dependabot. Verify native scanning alerts separately.
- Require successful Pages, CodeQL, and secret/malware checks on that SHA. Compare live `version.json` and the expected built artifacts.
- Verify exact math, reduced-motion touch, desktop keyboard, documentation links, eleven offline packages and real browser entrypoints per [Verification](docs/VERIFICATION.md).

## 2. Prepare artifacts without publishing

Pack the umbrella plus ten instruments. Confirm each tarball contains intended modules and the MIT license; check that tests, HTML demo pages, and unrelated files do not leak into registry packages. Use a source ZIP for self-hosting the complete gallery or standalone browser route. Generate and verify SHA-256 checksums over the source ZIP and all eleven tarballs. A package test doesn't replace validating the actual release bytes.

## 3. If authorized, publish a new tag

With a new consistent version and the exact verified SHA, use the explicit release workflow. It refuses an existing tag and rechecks main before publishing. The package workflow and tagged delivery verification are separate; do not dispatch a publish action just to turn its historical badge green. Never overwrite, delete, or move a previously released version to repair a failed attempt.

## 4. Record verification by transport

| Transport | Evidence |
| --- | --- |
| GitHub Release | Full tag SHA, asset list, downloaded bytes matching both GitHub digest and `SHA256SUMS` |
| GitHub Packages | Workflow run and authenticated pinned install; confirm intended registrations |
| Tag-backed CDN | Tag-pinned module content and applicable cache behavior; no mutable main URL as evidence |
| GitHub Pages | Exact revision marker plus sample static assets and working standalone routes |

If any path is unverified, record which path and why. An authentication error is not proof that a package was not published. See [Install](INSTALL.md) for consumers.
