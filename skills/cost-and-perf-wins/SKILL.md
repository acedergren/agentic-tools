---
name: cost-and-perf-wins
description: 'Use when cutting cost or wait time, or when the user says "save money" or "cost and perf wins". Find cost and latency wins, challenge each idea first, and ship one small PR per surviving win.'
---

# Cost and perf wins

Source: Theo's prompt thread, [the post](https://x.com/theo/status/2136193752117252340) and [this prompt](https://x.com/theo/status/2136193763924226372). See the [index of Theo's prompts](../theo-prompt-skills/SKILL.md).

## Prompt

> Dig through this codebase for everything that costs us money or makes users wait: repeated database trips, queries that fetch more than they use, missing caches, huge payloads, noisy logs, jobs that run when nobody needs them. Check the providers and bills where you can, ask me asap if you're unable to find this information.
>
> Before any work starts, have a separate agent try to prove each idea wrong. Only build the ones that survive.
>
> Make one small PR per win. Each gets its own subagent, before and after numbers, and someone watching it until CI is green and review comments are handled.
>
> Merge the easy wins with no downside yourself. Anything that touches billing, auth, migrations or deleting data waits for me.
>
> When you run out of ideas, ask a fresh subagent "how else can we trim database trips?" and go again. Stop when two rounds in a row find nothing worth shipping.

## Steps

1. Dig through the codebase for everything that costs money or makes users wait: repeated database trips, queries that fetch more than they use, missing caches, huge payloads, noisy logs, jobs that run when nobody needs them. Check providers and bills where you can; if you cannot find that information, ask Alexander as soon as possible.
2. Before any work starts, have a separate agent try to prove each idea wrong. Only build the ones that survive.
3. Make one small PR per win. Each gets its own subagent, before and after numbers, and someone watching it until CI is green and review comments are handled.
4. Easy wins with no downside may be merged only when the repository's merge gate passes (see Repository rules). Anything that touches billing, auth, migrations, or deleting data waits for Alexander.
5. When you run out of ideas, ask a fresh subagent "how else can we trim database trips?" and go again. Stop when two rounds in a row find nothing worth shipping.

## Report

Each win with its PR link, before and after numbers, whether it merged, and what waits for Alexander.

## Repository rules

- Follow the target repository's own rules and merge gate. Never use `gh pr merge --admin`.
- Do not merge, enable auto-merge, or close anything unless the approval this skill requires has been given and the repository's merge gate passes on the exact head SHA.
- These always wait for Alexander's explicit yes: production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images. A prompt that says to merge or close does not override them.
- Do not spend money beyond existing plans (for example moving CI to a paid platform) without Alexander's yes.

## When to Use

Load this skill when the job is to save money or stop users waiting. Do NOT load this skill when the job is a read-only slop audit.

## Arguments

None. Check providers and bills where you can, and ask if that information is missing.

## Anti-Patterns

- NEVER build an idea that a separate agent has shown is wrong.
- NEVER merge billing, auth, migration, or data-deletion changes without Alexander.
