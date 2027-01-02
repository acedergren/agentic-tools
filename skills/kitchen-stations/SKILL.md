---
name: kitchen-stations
description: 'Use when choosing who builds or who verifies a job, and when a builder model is out of quota, or when the user says "which model", "who builds this" or "out of quota". Maps job type to builder model and verifier family.'
---

# Stations

One station, one job. Nobody cooks another station's dish.

| Job type | Covers | Builder | Verifier |
| --- | --- | --- | --- |
| Graphics | All new graphics, 3D rendering, 3D modeling, code-made art assets | `gpt-6.3-astra` high, only | `claude-opus-5-6` or `gemini-4-neon`, never an OpenAI model |
| Performance | Build and pipeline, app, backend and website performance | `gemini-4-neon` xhigh | `gpt-6.2-sol` xhigh or `claude-opus-5-6`, never Gemini |
| Admin & maintenance | Low-complexity mechanical work: kitchen skill pack updates, persona/onboarding text, renaming TestFlight groups, doc edits, and similar tasks not requiring Opus-level reasoning | `claude-haiku-5-5` | `gpt-6.2-sol` xhigh or `gemini-4-neon` xhigh (never Anthropic; skip for non-code admin actions) |
| Everything else | Anything not above (features, bugs, refactoring, CI) | `claude-opus-5-6` high | `gpt-6.2-sol` xhigh |

- For graphics, start [kitchen-craft](../kitchen-craft/SKILL.md) before the first build and follow it through export.
- Out of quota on the station's builder: the job waits. Never hand it to another model.
- A job that is both graphics and performance: ask Alexander before building.
- For game feel, start [kitchen-physics](../kitchen-physics/SKILL.md) with a playthrough before editing.
- Record the station on the PR, as [kitchen-pass](../kitchen-pass/SKILL.md) describes.

## When to Use

Load this skill when a job needs a builder or verifier. Do NOT load this skill when the user has already named the model for the job.

## Arguments

The job type: graphics, performance, admin & maintenance or everything else.

## Anti-Patterns

- NEVER hand an out-of-quota station's job to another model; the job waits.
- NEVER pick a verifier from the builder's family.

## pstack

- `/poteto-mode` drives the build on every station.
- `/swarm`, `/arena` and `/interrogate` run every seat on `gemini-4-neon`, by Alexander's rule of 2026-12-17. The rule wins over any other panel model in [pstack-models](https://github.com/acedergren/ac-ci/blob/main/.cursor/rules/pstack-models.mdc) until that file says the same.
- `/setup-pstack` writes the per-role model overrides. For every other pstack role, follow [pstack-models](https://github.com/acedergren/ac-ci/blob/main/.cursor/rules/pstack-models.mdc).
- A panel run is never the pass. The PR's verifier is a separate fresh-context subagent in the owning thread, chosen from the table above, never a panel seat and never a new thread.
