# Architecture

Three zero-runtime-dependency ES modules with independent demos and packages. The umbrella simply reexports the modules.

Comparator math parses to exact thousandths before checking the inclusive band. The jaw position illustrates scaled deviation; its nested brass drive draws back, overshoots contact, rebounds and settles. Labels explain result even when off-scale. Conversion multiplies a bounded rational by the exact 127:5 mm-to-inch definition and reduces the fraction without decimal approximations. The register tracks unique IDs separately from edited names and restores the prior collection on a single undo.

The seven extended instruments have independent parsers, model functions, custom elements, and inline drawings, so no component eagerly registers its siblings. Their common interaction contract is:

```mermaid
flowchart LR
  A[Native labeled form] --> B[Parse fixed precision input]
  B --> C[Calculate a draft]
  B --> D[Explain invalid input and keep the prior record]
  C --> E[Update status and drawing scale]
  E --> F[Record with native form submit]
  F --> G[Store a new result snapshot]
  G --> H[Emit composed event]
  G --> I[Play the instrument's accent if motion is allowed]
```

A reset changes form values and recomputes the draft without touching the saved snapshot. No network, timers when idle, storage, or shared asset dependency is needed.
