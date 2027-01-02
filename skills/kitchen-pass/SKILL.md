---
name: kitchen-pass
description: 'Use when verifying a PR, choosing its verifier, or deciding whether a PR may auto-merge, and when the user says "the pass", "verify this PR", "who verifies" or "can this auto-merge". The tasting before a PR leaves the kitchen.'
---

# The pass

Nothing leaves without a tasting.

## The tasting

- The verifier's model family differs from every builder family on the PR.
- It runs as a fresh-context subagent in the owning thread, with no build context. In T3 a verifier never runs in a new thread (Alexander 2026-12-17 17:10).
- It names the exact head SHA it tasted. A new commit is a new tasting, unless it is the [same patch](#same-patch).
- It carries run evidence from the repo's verify skill: commands, outputs and side effects. Green CI alone is not a tasting.
- It checks the PR against the original brief plus its changes in `~/.t3/kitchen/briefs/<thread-id>.md` from [mise en place](../kitchen-mise-en-place/SKILL.md), not only the current brief. Any line of the original brief that is dropped, unclear or open is a FAIL.
- Never an Auto or router model as verifier. Name the model.
- The verifier posts its own verdict as a PR comment with two unquoted lines. A relayed or quoted verdict does not count.

```text
Verdict: PASS | PASS+NOTES | FAIL <40-character head SHA>
Verifier: <model id>
```

PASS+NOTES counts as PASS wherever the kitchen skills say PASS.

## The thermometer

The pass needs both green required checks on the head and the verdict. Required checks run on the ACCI runners: [runner classes](https://github.com/acedergren/ac-ci/blob/main/README.md), [runner image](https://github.com/acedergren/ac-ci/blob/main/image/README.md), [image tag](https://github.com/acedergren/ac-ci/blob/main/infra/variables.tf). The approval rules are in [APPROVAL_POLICY.md](https://github.com/acedergren/ac-ci/blob/main/APPROVAL_POLICY.md) and the workflow guard in [workflow-guard](https://github.com/acedergren/ac-ci/blob/main/docs/workflow-guard.md).

## The ticket

Record both on every PR, as commit trailers or PR-body fields:

```text
Job-type: graphics | performance | admin & maintenance | everything else
Built-by: <model id>, <effort>
```

## Families

| Family | Models |
| --- | --- |
| OpenAI | Astra, Sol, Terra, Luna |
| Anthropic | Opus, Sonnet, Fable, Haiku |
| Google | Neon |
| xAI | Grok |

## Same patch

PASS and SEND still count after a sync with `main` when required checks are green on the new head and this skill's script passes in the repo:

```bash
bash scripts/same-patch.sh <verdict SHA> <head SHA>
```

It compares `git patch-id --stable` and refuses a conflict resolved by hand. Post its output, which names both SHAs, on the PR. Otherwise taste and retro the new head.

## Last step: retro

After the verifier's PASS on the head SHA, delegate [kitchen-retro](../kitchen-retro/SKILL.md) with T3 `delegate_task`, never a provider-native subagent, to a model whose family differs from every builder family on the PR. Give it the main thread ID, the brief path, the PR number and the head SHA. The child's final reply is the verdict. Mark the PR ready only on SEND for the current head. A missing verdict, a failed or cancelled child, or a verdict that does not cover the current head is HOLD, and HOLD sends the PR back to its station. T3 does not enforce this gate. The main thread follows it as a rule.

## Auto-merge

Full send is the default. Arm GitHub auto-merge only when all three hold for the current head:

- required checks are green
- the verifier from another family has posted PASS
- the retro has returned SEND

```bash
gh pr merge <n> --auto --squash --match-head-commit <head SHA>
```

Never `--admin`, and never a merge by hand. A new commit drops the gate: run `gh pr merge <n> --disable-auto` before pushing it, or at once when it comes from elsewhere. Rearm when all three hold again. When Alexander asks for full stop, disable auto-merge, mark the PR ready after SEND and stop there.

### Never auto-merged

These remain hard limits. Leave the PR for Alexander and name the case:

- A merge that triggers a production deploy, publishing or an App Store release.
- Changes to `infra/` that lead to terraform apply.
- IAM or key changes.
- Deletion of ac-ci `factory/`.
- New ACCI runner images.
- By default, any change under `factory/` or `.github/workflows/`, as in [factory.toml](https://github.com/acedergren/ac-ci/blob/main/factory/factory.toml).

## When to Use

Load this skill when a PR has a head SHA ready for verification or auto-merge. Do NOT load this skill when the PR is still being built or CI is still running.

## Arguments

`<pr>` and its head SHA.

## Anti-Patterns

- NEVER accept a verdict that does not name the current head or cover it as the same patch.
- NEVER use an Auto or router model, or a builder family, as verifier.
- NEVER auto-merge the never auto-merged cases.

## pstack

- The repo's `verify-<app>` skill for run evidence.
- `/principle-prove-it-works` to test the real artifact, not a proxy.
- `/interrogate` when the design is contested.
