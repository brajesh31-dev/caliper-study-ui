# Dependency and workflow policy

The instruments have no runtime package dependencies. Keep Playwright and other developer tooling separate from the runtime footprint. Use the checked-in npm lockfile for repeatable CI installs; it is not a reason to accept a dependency update without testing.

## Triage

1. Note the affected package or workflow action, version, impact, and distribution surface (runtime, test-only, site deploy, or release).
2. Review the Dependabot change and lockfile scope. Keep action references pinned and use minimal workflow permissions.
3. Install and test the exact candidate with the current supported toolchain. Verify package imports and browser behavior if the update impacts build or test infrastructure.
4. Check GitHub's dependency alerts, CodeQL, Secret Scanning, and Malware panels separately. Do not dismiss alerts to get a green release.
5. Merge only after evidence supports it. Preserve the published tag and switch trusted consumers only through a new, authorized version.

A high-severity npm audit gate is not proof that all GitHub alerts are clear. A green tagged publish proves neither that the new main is ready nor that a private registry is anonymously accessible. Follow [Security](../SECURITY.md) and [Release](../RELEASE.md).
