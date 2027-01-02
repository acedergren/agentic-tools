---
name: kitchen
description: 'Use when starting any build, verification or cleanup job in an acedergren repo, or when the user says "kitchen", "which station", "what gate applies" or "how do we ship this". The factory standard: maps a job to its station, gate and kitchen skill.'
---

# Kitchen

Every plate is the same every night. Every job runs the same line, and no step is skipped because the dish looks easy.

Read [FOUNDATION.md](FOUNDATION.md) for the aspiration, the hard limits that need Alexander's yes, the saved invocations Charlie puts in briefs, the routines and the brigade.

The default mode in acedergren repos is poteto mode plus full send. PRs open as drafts, and a PR that clears the gate auto-merges. Full stop, which stops at a ready PR, runs only when Alexander asks for it.

## The line

| Step | What happens | Skill | Equipment |
| --- | --- | --- | --- |
| 1. Brief | Goal, Task, Done when, Scope, Limits, saved verbatim to `~/.t3/kitchen/briefs/<thread-id>.md` | [kitchen-mise-en-place](../kitchen-mise-en-place/SKILL.md) | |
| 2. Mise en place | Verify skill exists, main is green, job type classified, [choose build skills](#choose-skills-before-implementation) | [kitchen-mise-en-place](../kitchen-mise-en-place/SKILL.md) | |
| 3. Station | Builder model for the job type, cooking with pstack | [kitchen-stations](../kitchen-stations/SKILL.md) | `/poteto-mode`, [pstack-models](https://github.com/acedergren/ac-ci/blob/main/.cursor/rules/pstack-models.mdc) |
| 4. ACCI | CI runs on the ACCI runners | [kitchen-pass](../kitchen-pass/SKILL.md) | [runner classes](https://github.com/acedergren/ac-ci/blob/main/README.md), [runner image](https://github.com/acedergren/ac-ci/blob/main/image/README.md) |
| 5. Pass | Green required checks plus a verdict from another model family for the current head | [kitchen-pass](../kitchen-pass/SKILL.md) | [APPROVAL_POLICY.md](https://github.com/acedergren/ac-ci/blob/main/APPROVAL_POLICY.md) |
| 6. Retro | Final check at the pass, delegated with `delegate_task` to another model family: every line of the original brief delivered, nothing dropped, ambition not lowered. Only SEND marks the PR ready | [kitchen-retro](../kitchen-retro/SKILL.md) | |
| 7. Auto-merge | Arm GitHub auto-merge (`gh pr merge --auto --squash`, never `--admin`) only when required checks are green, a verifier from another family posted PASS and the retro returned SEND, all for the current head. The never auto-merged cases in [FOUNDATION.md](FOUNDATION.md#never-auto-merged) wait for Alexander | [kitchen-pass](../kitchen-pass/SKILL.md) | [AGENTS.md](https://github.com/acedergren/ac-ci/blob/main/AGENTS.md) |

```text
brief -> mise en place -> station (model + pstack) -> ACCI -> pass -> retro -> auto-merge
```

## Choose skills before implementation

At mise en place, match the brief to every applicable row. Start these skills before the first edit and pass the same instructions to any builders. Resume existing notes and captures if a station already started them.

| When | Skill | What to do |
| --- | --- | --- |
| Any implementation | [kitchen-taste](../kitchen-taste/SKILL.md) | Track choices the brief leaves open as they arise. Collect builders' entries and end the handoff with the choices and alternatives. |
| Creating, refining, assessing or recommending visuals, animation or interactive scenes | [kitchen-craft](../kitchen-craft/SKILL.md) | Study references before building. Inspect test renders, get fresh critique, make another pass and inspect the final output. |
| Tuning game feel, weight, contacts or collision feedback | [kitchen-physics](../kitchen-physics/SKILL.md) | Play and capture the original first. Compare matched replays muted and run the ten extra impact rounds before handoff. |

For a landing that both looks and feels wrong, use both kitchen-craft and kitchen-physics. Capture the original landing once, then use the same camera and inputs to judge both motion and impact. For review-only jobs, use the relevant review workflow and skip implementation. A visual review still starts with the baseline in [kitchen-craft](../kitchen-craft/SKILL.md#establish-a-baseline).

## Standing rules

- [kitchen-recipes](../kitchen-recipes/SKILL.md): a fault seen twice becomes a check.
- [kitchen-clean-as-you-go](../kitchen-clean-as-you-go/SKILL.md): one PR per station, no leftovers.
- [kitchen-bin-it](../kitchen-bin-it/SKILL.md): two failed passes on one dish, stop.
- [kitchen-stars](../kitchen-stars/SKILL.md): how the kitchen is measured.

## T-Stack principles

Pending. This section is a placeholder for the T-Stack (https://github.com/t3dotgg/tstack) principles, which arrive in a follow-up commit. T-Stack is reference only, as in [FOUNDATION.md](FOUNDATION.md) section 3. Until then this section adds no rules.

## When to Use

Load this skill when a job starts and you need the line from brief to merge. Do NOT load this skill when a narrower kitchen skill already covers the step, such as kitchen-pass for verification.

## Arguments

None. Read the job's brief and repo instead.

## Anti-Patterns

- NEVER skip mise en place because the change looks small.
- NEVER merge with `--admin` or by hand.
- NEVER force-push without Alexander's yes.
- NEVER let the builder's own family verify its work.

## pstack

pstack is the brigade's technique. Each kitchen skill names the pstack skills it calls.

- `/poteto-mode`

## Install

Run from the root of an ac-ci checkout on `main`:

```bash
bash .cursor/install-pstack-skills.sh --refresh
```

It links pstack and copies this pack into `.agents/skills`. When `~/.agents/skills` exists it copies the pack there, and when `~/.claude/skills` also exists it links each kitchen skill to that copy. It refuses to overwrite a kitchen skill that differs from the installed version. `--check` only compares.
