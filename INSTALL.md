# Install Caliper Study UI

| You want to… | Use |
| --- | --- |
| Try all instruments | [Hosted gallery](https://brajesh31-dev.github.io/caliper-study-ui/) |
| Self-host one instrument | The source ZIP in the [GitHub release](https://github.com/brajesh31-dev/caliper-study-ui/releases/tag/v1.0.0) |
| Bundle the full kit or one subpath | The umbrella GitHub Package, pinned to a version |
| Review an install without a registry | A local `npm pack` tarball in a disposable project |

## Browser modules

Unpack the source ZIP and serve its project root, then open the standalone instrument route. Keep the relative paths. Serve over HTTP and use a module script, rather than double-clicking an HTML file. For example, if you copy the comparator directory beside your page:

```html
<script type="module" src="./comparator/comparator.js"></script>
<caliper-comparator></caliper-comparator>
```

Use one copy of a given instrument module per page. For offline use, serve local files instead of a CDN URL and retain the accompanying license. The [integration example](examples/recording/index.html) shows an application handling a commit without a framework.

## Authenticated package install

In your consuming project, map the scope with `@brajesh31-dev:registry=https://npm.pkg.github.com`. Use your existing authenticated GitHub Packages setup; never write a real token into checked-in config. Pin the verified release to avoid a silent upgrade:

```sh
npm install @brajesh31-dev/caliper-study-ui@1.0.0
```

For a single custom element, a bundler can import `@brajesh31-dev/caliper-study-ui/comparator` from the umbrella, or consume a separate GitHub Package like `@brajesh31-dev/caliper-study-ui-comparator@1.0.0`. Prefer subpath imports when you do not need ten registrations. The [API table](docs/API.md) identifies all directories and tags.

## Offline package smoke test

With Node 22 or newer installed, run `npm pack .` for the umbrella or `npm pack ./batch-gauge` for the batch instrument. Copy the resulting tarball to a throwaway project and install it with `npm install --offline --ignore-scripts ./<archive-name>.tgz`; replace the placeholder with the actual output filename. Then serve a browser fixture to verify the expected tag. A Node import of a pure helper is not a substitute for custom-element registration in a browser.

## Diagnose the delivery channel

Use the [release instructions](RELEASE.md) for tag/CDN and SHA-256 evidence. Verify a ZIP against `SHA256SUMS` before redistribution. A success on Pages is not evidence that an authenticated package installed; a `404` from the public npm registry does not describe GitHub Packages. See [Troubleshooting](docs/TROUBLESHOOTING.md) if the page shows an undefined component or the scoped package is not visible.
