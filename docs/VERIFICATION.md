# Verification

## Reproduce the local gates

```sh
npm ci --ignore-scripts
npm test
GITHUB_SHA="$(git rev-parse HEAD)" npm run build
npx playwright install chromium
GITHUB_SHA="$(git rev-parse HEAD)" npm run test:browser
npm audit --audit-level=high
```

Use `CHROMIUM_BIN` to select a compatible existing browser. `PROJECT_EVIDENCE` saves fixture screenshots when comparing geometry. The SHA env variable is optional for informal checks, but must match the build marker when testing a candidate as a release artifact. The browser suite serves `dist`, not the repository root.

| Gate | What to observe |
| --- | --- |
| Arithmetic | Inclusive edges, exact rational conversion, asymmetric stacks, tie handling, and endpoint spacing |
| Browser | Ten standalone routes, gallery, and example; keyboard, press/release geometry, draft/record, 390 px touch and reduced motion |
| Dependencies and packages | Eleven archive import/install paths including the umbrella; correct package export and no unintentional payload |
| Documentation | Relative links resolve from the document tree; published files exist in the static allowlist |
| Security | CodeQL plus secret and malware jobs, native alert views, dependency audit kept distinct |
| Pages | Exact revision marker and representative file bytes match a build from current main |
| Release transport | Published tag unchanged; archives and checksums independently compare against release assets |

A successful run on main does not recreate or verify a tagged package automatically. Native scanning dashboards and a job log answer different questions. Browser emulation is not full accessibility validation; consult [Accessibility](../ACCESSIBILITY.md) for assistive technology checks. Keep proof free of confidential data and never redeploy simply to manufacture a passing history. The [release guide](../RELEASE.md) covers published transport checks.
