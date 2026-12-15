# Privacy and local measurements

The ten components calculate inside the browser. The register and recorded results are kept in memory for the current page instance. The component modules do not implement accounts, analytics, form transmission, or persistence. Reloading the page resets local component state; this does not remove data already copied elsewhere by the embedding host.

## What changes when you embed the elements

Composed events carry the relevant input-derived result or register snapshot to listeners on your page. A host can independently log, persist, or transmit those values. Do not attach every measurement event to analytics, and do not put private dimensions in route URLs. The included example writes only to an on-page text result and uses no persistence or network submit. Your application is responsible for its own retention, permissions, and privacy disclosures.

## What changes when you use hosted services

GitHub serves the demo, package registry, and issue tracker under its own privacy practices. The README badges may load images from an external badge host on GitHub. Self-host the unpacked browser archive for a workflow that does not contact the demo host; independently review the environment if confidentiality is required. A support report should use fictional data that preserves the numeric behavior, not an actual inspection record. See [Support](SUPPORT.md) and [Security](SECURITY.md).
