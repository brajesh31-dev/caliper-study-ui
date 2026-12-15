# Caliper Study architecture

Caliper Study is a static application and a library of ten independently served ES modules. The original comparator, conversion, and register each have a different data lifecycle. Seven extended instruments use a draft/record contract, with separate parsers, pure calculations, custom elements, and original drawings. None needs a backend or shared runtime package. The umbrella aggregates the instruments; a direct module entry point does not register its siblings.

```mermaid
flowchart LR
  Gallery[Gallery] --> Umbrella[Umbrella module]
  Demo[Standalone route] --> Module[Individual instrument]
  Umbrella --> Module
  Module --> Parser[Parse and validate decimal text]
  Parser -->|Valid| Model[Calculate values]
  Parser -->|Invalid| Feedback[Text feedback]
  Model --> Status[Text and optional drawing]
  Model -->|Explicit commit where applicable| State[Saved result or register]
  State --> Event[Composed event for host]
```

## Calculation, display, and commitment

| Instrument group | Source of truth | Commitment model |
| --- | --- | --- |
| Comparator | Exact integer thousandths and an inclusive absolute deviation check | Clamp produces one `caliper-clamp` record; preview motion is separate |
| Conversion | A reduced rational using `1 in = 127/5 mm` | Valid input edits update the result; four-place decimal text does not replace the exact fraction |
| Register | Array with stable IDs, distinct from mutable display labels | Add/edit/remove/undo produce a fresh snapshot; Escape cancels edit |
| Seven extended calculators | Pure functions using instrument-specific validity rules | `draft` updates on edits and `recorded` changes only on an explicit record |

Fixed-point parsing, presentation, and visual scale are separate concerns. Geometry uses a bounded or normalized illustration where appropriate; do not use an SVG position to derive a measurement. See [measurement conventions](MEASUREMENT.md) for boundary cases.

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Invalid: invalid edit
  Invalid --> Draft: correct input or reset
  Draft --> Recorded: explicit Record
  Recorded --> Draft: edit or reset draft
  Recorded --> Invalid: invalid edit
  note right of Recorded
    The saved snapshot is kept
    while another draft is evaluated.
  end note
```

## Browser and delivery boundary

The components own their private state and expose the [API](API.md) through documented getters and events. The integration example listens across the component boundary but does not persist. Neither Shadow DOM nor a decorative SVG is a data-security boundary: a host page can observe dispatched events. Import scripts from trusted copies and choose which event fields to retain.

The static builder includes a deliberate allowlist and writes a full source marker to `dist/version.json`. The gallery and each standalone demo share a visual environment but do not rely on the GitHub registry. Package archives take only public entrypoints and applicable license files. Releasing different transports on the same tag requires checking them separately. See [Verification](VERIFICATION.md) and [Release](../RELEASE.md).
