---
name: theo-prompt-skills
description: 'Use when asked to run Theo''s prompts, or when the user says "Theo''s prompts" or "theo prompt skills". Index of the skills made from Theo''s thread of codebase prompts, in his order.'
---

# Theo's prompt skills

These skills turn the prompts Theo posted in [this thread](https://x.com/theo/status/2136193752117252340) (24 Dec 2026) into reusable skills. His follow-up is the chain of his own replies in that thread, one prompt per reply. Each skill quotes its prompt and links to the reply it came from.

## Order

Theo posted history retention first and marked the compute audit "Do this one first". Run them in this order unless Alexander picks one:

| # | Skill | What it does |
| --- | --- | --- |
| 1 | [agent-history-retention](../agent-history-retention/SKILL.md) | Keep agent history for at least 6 months on every machine. Light, and it helps the history audits below. |
| 2 | [compute-wins](../compute-wins/SKILL.md) | **Do this one first.** Audit history for CPU, RAM, and compute bottlenecks; PRs labeled "COMPUTE WINS", ranked by win and risk. |
| 3 | [tool-call-wins](../tool-call-wins/SKILL.md) | Audit history for slow tool calls; PRs labeled "TOOL CALL WINS", ranked by win and risk. |
| 4 | [ten-x-win-hunt](../ten-x-win-hunt/SKILL.md) | Separate Opus thread hunts hidden 10x runtime wins; PRs labeled "10WH (10x Win Hunt)"; nudge it when it stalls. |
| 5 | [history-to-evals](../history-to-evals/SKILL.md) | Turn recurring agent failures into evals, reproduce them, then raise the score. |
| 6 | [slop-audit](../slop-audit/SKILL.md) | Read-only slop audit with subagents; report only, no code changes. |
| 7 | [cost-and-perf-wins](../cost-and-perf-wins/SKILL.md) | Cost and latency wins, each challenged first; one small PR per win; stop after two empty rounds. |
| 8 | [stale-pr-issue-cleanup](../stale-pr-issue-cleanup/SKILL.md) | Review every open PR and issue; show the proposal and close only after approval. |
| 9 | [test-suite-purge](../test-suite-purge/SKILL.md) | Baseline, find "good tests", mark keep, trim, or delete; one PR with before and after numbers. |
| 10 | [ci-speed-wins](../ci-speed-wins/SKILL.md) | Make CI 2x faster, aim for 4x; PRs labeled "CI Win"; ask before auto-merging low-risk ones. |

## Repository rules

Each skill keeps the approval gates in its prompt. Merging still follows the repository's merge gate, and production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images always wait for Alexander.

## When to Use

Load this skill when choosing which of Theo's prompt skills to run, or when running them in his order. Do NOT load this skill when one named prompt skill already covers the job.

## Arguments

None. The index points at the skill for each prompt.

## Anti-Patterns

- NEVER run the prompts out of Theo's order unless Alexander picks one.
- NEVER treat this index as permission to merge or close anything.
