---
name: tool-call-wins
description: 'Use when auditing slow tool calls, or when the user says "tool call wins" or "slow tool calls". Audit agent history for slow tool calls, measure waiting time, and open ranked PRs.'
---

# Tool call wins

Source: Theo's prompt thread, [the post](https://x.com/theo/status/2136193752117252340) and [this prompt](https://x.com/theo/status/2136193757372686745). See the [index of Theo's prompts](../theo-prompt-skills/SKILL.md).

Theo frames this as improving tooling for agents. It depends on kept agent history, see [agent-history-retention](../agent-history-retention/SKILL.md).

## Prompt

> Audit my history using agents in this codebase and find places where tool calls were slow. How much time is spent waiting on things? What things can we speed up by 10x? Open PRs for all the wins you find, and rank them by size of win and level of risk (high, medium and low). Label them all "TOOL CALL WINS" at the top of the description.

## Steps

1. Gather the agent history for this codebase, including tool call timings where they are recorded.
2. Use agents to find where tool calls were slow. Answer: how much time is spent waiting on things, and what can be sped up by 10x?
3. Trace each slow call to its cause (repeated calls, missing cache, polling, slow scripts, network round trips) and measure it.
4. Open a PR for every win worth shipping. Put `TOOL CALL WINS` at the top of each PR description, with the timing evidence, the saving, and the risk.
5. Rank all the PRs by size of win and level of risk (high, medium, or low).

## Report

Time spent waiting, the candidates for a 10x speedup, and the ranked list of PRs with links, win size, and risk.

## Repository rules

- Follow the target repository's own rules and merge gate. Never use `gh pr merge --admin`.
- Do not merge, enable auto-merge, or close anything unless the approval this skill requires has been given and the repository's merge gate passes on the exact head SHA.
- These always wait for Alexander's explicit yes: production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images. A prompt that says to merge or close does not override them.
- Do not spend money beyond existing plans (for example moving CI to a paid platform) without Alexander's yes.

## When to Use

Load this skill when the job is to find slow tool calls and time spent waiting. Do NOT load this skill when the bottleneck is CPU, RAM, or compute availability.

## Arguments

None. Use the agent history for this codebase, including tool call timings where recorded.

## Anti-Patterns

- NEVER claim a 10x speedup without timing evidence.
- NEVER merge those PRs unless the repository merge gate passes.
