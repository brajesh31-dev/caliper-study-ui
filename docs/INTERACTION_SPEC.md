# Interaction specification

## Comparator: preload is not commitment

Edit nominal, actual or tolerance with visible fields. Valid edits update the current status. Pressing the clamp produces visual pre-contact movement where pointer and motion settings allow it. A recorded value exists only after activation; moving the jaws does not itself save. The suite samples the established animation at fixed times so an incorrect uniform translation cannot pass as the original choreography.

## Conversion: edit-driven result

A valid input amount or unit change recalculates the rational and rounded display. Switching units treats the displayed input as a value in the newly selected unit. Invalid input is not a zero result. A host that needs only explicit submissions should design its own form boundary around the component and not rely on every `caliper-convert` event as final.

## Register: duplicate names and cancellation

Use a short label and decimal size. Names are case-insensitively unique; editing does not change the entry ID. Save and remove have a one-action undo; Escape cancels an edit without saving. Successful register actions carry a current snapshot, not just a changed label. On page reload the instance resets; persistent save is a host concern.

## Extended instruments: independent draft and record

| Interaction | Visible/result contract | Host action |
| --- | --- | --- |
| Valid edit | Draft geometry and readout update | No record should be written |
| Invalid edit | Feedback, no valid draft, record disabled | Preserve the previous saved state |
| Record result | Snapshot updated and appropriate accent | Handle `caliper-record` |
| Reset draft | Example values restored; previous record retained | Do not erase stored host data |
| Reduced motion | Same result and events without decorative accent | No separate integration needed |

Use the [API](API.md) for keys and tags and the [example](../examples/recording/index.html) for handling a commit without listening to every input.
