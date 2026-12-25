---
name: kitchen
description: 'Use when starting any build, verification or cleanup job in an acedergren repo, or when the user says "kitchen", "which station", "what gate applies" or "how do we ship this". The factory standard: maps a job to its station, gate and kitchen skill.'
---

# Kitchen

Every plate is the same every night. Every job runs the same line, and no step is skipped because the dish looks easy.

Read [FOUNDATION.md](FOUNDATION.md) for the aspiration, the hard limits that need Alexander's yes, the saved invocations Charlie puts in briefs, the routines and the brigade.

The default mode is poteto mode plus full send. A PR that clears the gate auto-merges. Full stop, which stops at a ready PR, runs only when Alexander asks for it.

## The line

| Step | What happens | Skill | Equipment |
| --- | --- | --- | --- |
| 1. Brief | Goal, Task, Done when, Scope, Limits, saved verbatim to `~/.t3/kitchen/briefs/<thread-id>.md` | [kitchen-mise-en-place](../kitchen-mise-en-place/SKILL.md) | |
| 2. Mise en place | Verify skill exists, main is green, job type classified | [kitchen-mise-en-place](../kitchen-mise-en-place/SKILL.md) | |
| 3. Station | Builder model for the job type, cooking with pstack | [kitchen-stations](../kitchen-stations/SKILL.md) | `/poteto-mode`, [pstack-models](https://github.com/acedergren/ac-ci/blob/main/.cursor/rules/pstack-models.mdc) |
| 4. ACCI | CI runs on the ACCI runners | [kitchen-pass](../kitchen-pass/SKILL.md) | [runner classes](https://github.com/acedergren/ac-ci/blob/main/README.md), [runner image](https://github.com/acedergren/ac-ci/blob/main/image/README.md) |
| 5. Pass | Green required checks plus a fresh verdict from another model family on the exact head | [kitchen-pass](../kitchen-pass/SKILL.md) | [APPROVAL_POLICY.md](https://github.com/acedergren/ac-ci/blob/main/APPROVAL_POLICY.md) |
| 6. Retro | Final check at the pass, delegated with `delegate_task` to another model family: every line of the original brief delivered, nothing dropped, ambition not lowered. Only SEND on the current head marks the PR ready | [kitchen-retro](../kitchen-retro/SKILL.md) | |
| 7. Auto-merge | Arm GitHub auto-merge (`gh pr merge --auto --squash`, never `--admin`) only when required checks are green, a verifier from another family posted PASS or PASS+NOTES, and the retro returned SEND, all for the same head SHA. A new commit drops the gate. The never auto-merged cases in [FOUNDATION.md](FOUNDATION.md#never-auto-merged) wait for Alexander | [kitchen-pass](../kitchen-pass/SKILL.md) | [AGENTS.md](https://github.com/acedergren/ac-ci/blob/main/AGENTS.md) |

```text
brief -> mise en place -> station (model + pstack) -> ACCI -> pass -> retro -> auto-merge
```

## Standing rules

- [kitchen-recipes](../kitchen-recipes/SKILL.md): a fault seen twice becomes a check.
- [kitchen-clean-as-you-go](../kitchen-clean-as-you-go/SKILL.md): one PR per station, no leftovers.
- [kitchen-bin-it](../kitchen-bin-it/SKILL.md): two failed passes on one dish, stop.
- [kitchen-stars](../kitchen-stars/SKILL.md): how the kitchen is measured.

## Theo's prompt skills

These skills are part of the kitchen. They come from [Theo's prompt thread](https://x.com/theo/status/2136193752117252340) and his own follow-up replies, one prompt per reply. Start at [theo-prompt-skills](../theo-prompt-skills/SKILL.md), which lists them in his order. Theo marks the compute audit "Do this one first".

| Skill | What it does |
| --- | --- |
| [agent-history-retention](../agent-history-retention/SKILL.md) | Keep agent history for at least 6 months on every machine. |
| [compute-wins](../compute-wins/SKILL.md) | Audit history for CPU, RAM, and compute bottlenecks. |
| [tool-call-wins](../tool-call-wins/SKILL.md) | Audit history for slow tool calls. |
| [ten-x-win-hunt](../ten-x-win-hunt/SKILL.md) | Hunt hidden 10x runtime wins. |
| [history-to-evals](../history-to-evals/SKILL.md) | Turn recurring agent failures into evals. |
| [slop-audit](../slop-audit/SKILL.md) | Read-only slop audit. Report only. |
| [cost-and-perf-wins](../cost-and-perf-wins/SKILL.md) | Cost and latency wins, each challenged first. |
| [stale-pr-issue-cleanup](../stale-pr-issue-cleanup/SKILL.md) | Propose closing stale PRs and issues, and close only after approval. |
| [test-suite-purge](../test-suite-purge/SKILL.md) | Find tests to keep, trim, or delete. |
| [ci-speed-wins](../ci-speed-wins/SKILL.md) | Make CI at least 2x faster, aiming for 4x. |

They run inside the kitchen line. A prompt that says to merge or close does not skip the pass, and full stop still runs only when Alexander asks for it.

## T-Stack principles

Pending. This section is a placeholder for the T-Stack (https://github.com/t3dotgg/tstack) principles, which arrive in a follow-up commit. T-Stack is reference only, as in [FOUNDATION.md](FOUNDATION.md) section 3. Until then this section adds no rules.

## When to Use

Load this skill when a job starts and you need the line from brief to merge. Do NOT load this skill when a narrower kitchen skill already covers the step, such as kitchen-pass for verification.

## Arguments

None. Read the job's brief and repo instead.

## Anti-Patterns

- NEVER skip mise en place because the change looks small.
- NEVER merge with `--admin`, force-push, or merge by hand.
- NEVER let the builder's own family verify its work.

## pstack

pstack is the brigade's technique. Each kitchen skill names the pstack skills it calls.

- `/poteto-mode`

## Install

Run from the root of an ac-ci checkout on `main`:

```bash
bash .cursor/install-pstack-skills.sh --refresh
```

It links pstack and this pack into `.agents/skills`. When `~/.agents/skills` exists it copies the pack there, and when `~/.claude/skills` also exists it links each kitchen skill to that copy. Cursor reads the pack from `.cursor/skills` directly. Rerunning it changes nothing.
