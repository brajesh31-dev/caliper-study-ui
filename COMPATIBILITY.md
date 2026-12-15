# Compatibility and test scope

Caliper Study uses native custom elements, modules, Shadow DOM, scoped styles, modern CSS and SVG; it does not require React or another component framework. Serve the demos over HTTP with correct module MIME types. The isolated modules for individual instruments can be loaded separately from the umbrella.

| Path | What is checked |
| --- | --- |
| Maintainer build | Node 22 minimum declared; hosted CI uses Node 24 |
| Desktop browser | Chromium exercises the exact release-style static build, keyboard interaction, geometry and all standalone routes |
| Narrow display | Chromium touch emulation at 390 px checks taps, document width, and reduced-motion behavior |
| Runtime registration | Browser-native imports and the original tags; individual tarballs are installed offline by repository tests |
| Other browsers and assistive technology | Modern Chrome, Edge, Firefox and Safari are reasonable targets, but no blanket certification or old-browser support is claimed |

For Firefox or Safari, verify the actual embedding browser, keyboard focus and announcement behavior on the supported versions in your application. Webviews may have different module/CSP restrictions. Avoid relying on Node-only evaluation to assess custom-element registration or timing. If using SSR, import the runtime in the client, not during server rendering. File URLs are not a supported test substitute. See [Accessibility](ACCESSIBILITY.md) for the manual test matrix.
