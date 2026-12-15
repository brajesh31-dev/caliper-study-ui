# Asset pipeline

The hero is a repository-local [SVG](hero.svg), and the instrument illustrations reside with their modules. Demo/gallery styles and their assets are served from the static build. No external font or authored media is required for the original designs, as documented in [NOTICE](../NOTICE). Do not infer the license of a new external asset from the MIT license of the surrounding JavaScript.

## Add or revise an asset

1. Prefer local SVG for linework; preserve the original hero and control artwork unless the change needs them. If a new asset is needed, document source, license, redistribution permissions, authorship, and any changed attribution requirements before publication.
2. Use a project path that works under a repository subpath, not a root-hosted absolute URL.
3. Use a concise text alternative for informative visuals. Keep purely ornamental gauges out of the accessibility tree when their result is already present in text.
4. Check local and built Pages with caching disabled for the first run. Inspect the asset at both desktop and narrow widths, and confirm the package does not gain unrelated site assets.
5. Update the static build allowlist intentionally. Do not collect all files from the root, because that could include unrelated material.

Use reserved diagrams for flow information and the existing hero or original capture for the README. Keep [license and distribution terms](../LICENSE) beside self-hosted archives and follow [Verification](VERIFICATION.md) for exact deployed-byte comparison.
