# Security policy

Use [private GitHub vulnerability reporting](https://github.com/brajesh31-dev/caliper-study-ui/security/advisories/new) if the repository exposes it. Do not open a public issue for a potentially exploitable problem or include real credentials. If the private interface is unavailable, use a private channel explicitly listed by the repository owner; otherwise report exposed secrets to their issuer for immediate revocation.

## Information to share

Include affected tag or commit, browser or package channel, a precise description of impact, and a minimal redacted report. Do not submit private drawings, live credentials, browser profiles, or personal details. For a leaked credential, revoke or rotate it without waiting for a report to be reviewed; removing only the latest occurrence is not sufficient.

## What the project ships

The browser modules have no runtime package dependencies. Inputs and outputs are handled locally; register labels are rendered as text. An embedder can observe composed events and decides whether it retains or transmits those values. See [Privacy](PRIVACY.md). Keep package and deployment credentials out of the checkout. Use minimal workflow permissions and inspect packed contents before release.

## Verification and coordinated disclosure

GitHub CodeQL, Dependabot, repository secret and malware scans, and native alert panels are different sources of evidence. A successful run does not automatically dismiss an existing alert. Verify fixes on the exact candidate, and document uncertainty rather than claiming no vulnerabilities. The [dependency policy](docs/DEPENDENCY_POLICY.md) and [release instructions](RELEASE.md) give maintainer steps. Coordinate publication of a security issue with maintainers when possible; no guaranteed response time is implied.
