---
name: kitchen-taste
description: 'Use when implementing a Kitchen brief or when asked to "track design decisions" or "list the alternatives". Record choices the prompt leaves open and report them at handoff.'
---

# Kitchen taste

## When to Use

Start a running list before implementing a Kitchen brief. Skip review-only work. For a build already underway, resume the existing list.

## Arguments

Use the prompt and any later clarifications. No separate input is required.

## During implementation

As you make a taste or design choice the user left open, note what you chose, the practical trade-off and the other options you actually considered. Include choices about behavior, wording, visuals and technical design. Skip mechanical steps and choices dictated by the brief or project constraints.

Keep the list in task notes, separate from the frozen brief. If a choice changes, update the entry and keep the earlier option as an alternative. When work is delegated, have builders return their entries and combine them for the user.

## Handoff

End the final response with **Taste and design decisions** in the user's language. Give one short bullet per decision, pairing the choice and its reason with its alternatives. If you considered no alternative, say so. If the list is empty, say that you made no discretionary design choices.

Example entry

- **Draft recovery.** I kept unsent text when the panel closes so an accidental dismissal is reversible. I also considered clearing it on close or asking before discarding it.

## Anti-Patterns

Avoid inventing alternatives at handoff or treating a design preference as a new requirement. Leave approval decisions with the user when the brief reserves them.
