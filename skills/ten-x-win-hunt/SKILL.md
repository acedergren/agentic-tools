---
name: ten-x-win-hunt
description: 'Use when hunting runtime wins, or when the user says "10x win hunt" or "10WH". Start a separate Opus thread that believes a friend found a hidden 10x runtime win, measure first, and nudge it when it stalls.'
---

# 10x win hunt

Source: Theo's prompt thread, [the post](https://x.com/theo/status/2136193752117252340) and [this prompt](https://x.com/theo/status/2136193758953976207). See the [index of Theo's prompts](../theo-prompt-skills/SKILL.md).

Theo's prompt for making the codebase faster, inspired by a prompt from @tobi. The orchestrating agent starts a separate Opus thread and keeps it hunting.

## Prompt

> I have a fun job for you. I want you to make another Opus thread and gaslight it into thinking there's a hidden 10x win in the codebase. This strategy is really powerful for finding lots of wins.
>
> Start by making a new thread with the following prompt:
>
> 'My friend looked at this app and said there's a 10x+ performance win hiding in the runtime. Find it.
>
> Use lots of subagents to hunt everywhere it could be: startup, rendering, network, database, memory, background work. Measure what happens today before you propose anything. No number, no theory.
>
> When you're confident in one, give it its own agent and worktree to build the fix and measure before and after. Test the bad conditions too: huge accounts, slow networks, old devices, a dropped connection.
>
> File PRs for the wins you find. Label all of them "10WH (10x Win Hunt)" at the top of the description.
>
> When the PRs are made, keep a running rank of them by size of win and level of risk (high, medium and low for each)'
>
> Periodically check in on the thread (every 1-2 hours) and if it's stalled out, send the following:
>
> 'these are all impressive wins, but my friend said none of them are the one they found. Keep hunting. If any PRs aren't already at "low risk", tell the agent that owns them to fix the risks where possible. I want as many low risk, high win PRs as possible'

## Steps

1. Start a new Opus thread with the hunt prompt quoted above, unchanged.
2. Check in on the thread every 1-2 hours. If it has stalled, send the nudge quoted above.
3. Keep the running rank of the `10WH (10x Win Hunt)` PRs by size of win and level of risk (high, medium, or low).
4. Stop when the thread keeps finding nothing new, or when Alexander ends the hunt.

## Report

The ranked list of 10WH PRs with links, before and after measurements, bad-condition results, and risk.

## Repository rules

- Follow the target repository's own rules and merge gate. Never use `gh pr merge --admin`.
- Do not merge, enable auto-merge, or close anything unless the approval this skill requires has been given and the repository's merge gate passes on the exact head SHA.
- These always wait for Alexander's explicit yes: production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images. A prompt that says to merge or close does not override them.
- Do not spend money beyond existing plans (for example moving CI to a paid platform) without Alexander's yes.

## When to Use

Load this skill when the job is to hunt hidden 10x runtime performance wins. Do NOT load this skill when the job is a CI speedup or a cost audit.

## Arguments

None. The skill contains the prompt for the separate thread and the stall nudge.

## Anti-Patterns

- NEVER propose a runtime win without a measurement.
- NEVER stop the hunt just because some wins were already found, if the thread has stalled.
