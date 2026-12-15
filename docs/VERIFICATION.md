# Verification

Run `npm test`; build with `GITHUB_SHA="$(git rev-parse HEAD)" npm run build`. Install declared browser tooling with `npm ci` and `npx playwright install chromium`, then run `npm run test:browser`. Environment variable `CHROMIUM_BIN` selects an external compatible binary, and `PROJECT_EVIDENCE` saves proof screenshots.
