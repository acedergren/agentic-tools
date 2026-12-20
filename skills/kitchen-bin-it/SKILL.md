---
name: kitchen-bin-it
description: 'Use when a PR has failed verification twice, or when the user says "bin it", "two strikes" or "this keeps failing". Stops a third fix and restarts the dish from the brief.'
---

# Bin it

After two failed passes on the same dish, stop. No third patch on top.

1. Stop building.
2. Report to Alexander with evidence: both verdicts, the head SHAs they tasted, and what each fix assumed.
3. Name the shared premise of both fixes and test it directly.
4. Wait for a new brief. A restart begins at [mise en place](../kitchen-mise-en-place/SKILL.md).

## When to Use

Load this skill when the second FAIL lands on the same PR. Do NOT load this skill when the first FAIL just arrived; fix it at the station.

## Arguments

`<pr>`: the PR that failed twice.

## Anti-Patterns

- NEVER write a third fix on top of two failed passes.
- NEVER reuse the failed branch for the restart.

## pstack

- `/principle-attack-the-premise` to find what both fixes assumed.
- `/principle-fix-root-causes` for the first place the system went wrong.
