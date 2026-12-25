---
name: compute-wins
description: 'Use when auditing compute bottlenecks, or when the user says "compute wins" or "do this one first". Audit agent history for CPU, RAM, and compute bottlenecks, then open and rank PRs that use less compute.'
---

# Compute wins

Source: Theo's prompt thread, [the post](https://x.com/theo/status/2136193752117252340) and [this prompt](https://x.com/theo/status/2136193755938222190). See the [index of Theo's prompts](../theo-prompt-skills/SKILL.md).

Theo marks this one **"Do this one first"**: it helps agents do more in parallel. It works best when agent history has been kept, see [agent-history-retention](../agent-history-retention/SKILL.md).

## Prompt

> Audit my history using agents in this codebase and find places where we were bottlenecked by CPU, RAM and compute availability. How can we optimize our codebase and our workflows to use less compute? Open PRs for all the wins you find, and rank them by size of win and level of risk (high, medium and low). Label them all "COMPUTE WINS" at the top of the description.

## Steps

1. Gather the agent history for this codebase: session transcripts, logs, and recorded runs across the machines and agents in use.
2. Use agents to find where work was bottlenecked by CPU, RAM, or compute availability: jobs queued or killed for resources, memory pressure, slow builds or tests that serialize agents, workflows that run too many agents at once, repeated expensive work.
3. For each bottleneck, work out how the codebase or the workflow could use less compute, and measure the current cost where you can.
4. Open a PR for every win worth shipping. Put `COMPUTE WINS` at the top of each PR description, with the evidence, the measured or estimated saving, and the risk.
5. Rank all the PRs by size of win and level of risk (high, medium, or low).

## Report

The ranked list of PRs with links, the size of each win, and its risk, plus bottlenecks found that did not become a PR and why.

## Repository rules

- Follow the target repository's own rules and merge gate. Never use `gh pr merge --admin`.
- Do not merge, enable auto-merge, or close anything unless the approval this skill requires has been given and the repository's merge gate passes on the exact head SHA.
- These always wait for Alexander's explicit yes: production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images. A prompt that says to merge or close does not override them.
- Do not spend money beyond existing plans (for example moving CI to a paid platform) without Alexander's yes.

## When to Use

Load this skill when the job is to find compute, CPU, RAM, or parallelism bottlenecks in agent history. Do NOT load this skill when the bottleneck is slow tool calls rather than compute.

## Arguments

None. Use the agent history for this codebase.

## Anti-Patterns

- NEVER open a COMPUTE WINS PR without the evidence for the bottleneck.
- NEVER merge those PRs unless the repository merge gate passes.
