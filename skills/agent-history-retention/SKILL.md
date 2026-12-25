---
name: agent-history-retention
description: 'Use when asked to preserve agent history, or when the user says "preserve history" or "keep agent history". Make every coding agent config on every machine keep session history for at least 6 months.'
---

# Agent history retention

Source: Theo's prompt thread, [the post](https://x.com/theo/status/2136193752117252340) and [this prompt](https://x.com/theo/status/2136193754206015597). See the [index of Theo's prompts](../theo-prompt-skills/SKILL.md).

Theo introduces this one as light, but an easy win that helps the other prompts in the future: the audits of agent history ([compute-wins](../compute-wins/SKILL.md), [tool-call-wins](../tool-call-wins/SKILL.md), [history-to-evals](../history-to-evals/SKILL.md)) can only see what was kept.

## Prompt

> Go through all the agent configs on all my machines for the code agents I use, such as Claude Code, Codex, Antigravity etc. Make sure they all preserve history for at least 6 months.

## Steps

1. List the machines in scope and the coding agents installed on each (Claude Code, Codex, Antigravity, and any others actually in use). Say which machines you could not reach.
2. For each agent on each machine, find the settings that control history or transcript retention and cleanup (retention period, cleanup age, automatic deletion of old sessions). Record the current value and where it is set, including project-level overrides.
3. Where history is kept for less than 6 months, or is deleted by a cleanup job, change the setting so history is preserved for at least 6 months. Keep unrelated settings untouched. Do not delete existing history to make room.
4. Re-read each config after the change and confirm the effective retention is at least 6 months.

## Report

A table of machine, agent, config path, retention before, retention after, and anything left unchanged and why (unreachable machine, setting not supported, or a change that needs Alexander).

## Repository rules

- Follow the target repository's own rules and merge gate. Never use `gh pr merge --admin`.
- Do not merge, enable auto-merge, or close anything unless the approval this skill requires has been given and the repository's merge gate passes on the exact head SHA.
- These always wait for Alexander's explicit yes: production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images. A prompt that says to merge or close does not override them.
- Do not spend money beyond existing plans (for example moving CI to a paid platform) without Alexander's yes.

## When to Use

Load this skill when agent configs may delete session history sooner than 6 months. Do NOT load this skill when the job is to audit that history for compute or tool-call wins.

## Arguments

None. Inspect the machines and agent configs in scope.

## Anti-Patterns

- NEVER delete existing history to make room.
- NEVER change unrelated agent settings.
