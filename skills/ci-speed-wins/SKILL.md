---
name: ci-speed-wins
description: 'Use when speeding up CI, or when the user says "CI win" or "make CI faster". Make CI at least 2x faster, aiming for 4x, and open ranked PRs labeled CI Win.'
---

# CI speed wins

Source: Theo's prompt thread, [the post](https://x.com/theo/status/2136193752117252340) and [this prompt](https://x.com/theo/status/2136193768747589704). See the [index of Theo's prompts](../theo-prompt-skills/SKILL.md).

## Prompt

> I am tired of our CI being so slow. I know we can make it at least 2x faster. Aim for 4x.
>
> Find places to break things up and parallelize. Use the T3 Code repo on Github for inspiration, they've managed to get releases across half a dozen platforms built in under 10 minutes.
>
> If we're still on stock Github Actions or something similarly slow, evaluate faster platforms like Blacksmith and Depot to help speed things up even further.
>
> Open PRs for the wins you find. Label each one "CI Win" at the top of the description, and clearly state the following near the top:
>
> 1. The immediate improvement, i.e. "2m31s -> 1m54s (x% reduction)
> 2. Estimated time and cost savings over 30 days in the codebase (30 days: 852 hours -> 205 hours (~$85 in savings)
> 3. Risk associated with merging (high, medium or low)
>
> Rank all the PRs you open in your response to me, sorted by size of win and risk (high win low risk at top). If you find enough wins, ask me for permission and I'll let you start to auto merge the low risk ones

## Steps

1. Measure current CI wall time and cost as the baseline. The goal is at least 2x faster; aim for 4x.
2. Find places to break work up and parallelize. Use the T3 Code repo on GitHub for inspiration.
3. If CI is still on stock GitHub Actions or something similarly slow, evaluate faster platforms like Blacksmith and Depot. Report the evaluation; switching to a paid platform or new runner images waits for Alexander.
4. Open a PR for each win. Put `CI Win` at the top of the description and state near the top:
   1. The immediate improvement, for example "2m31s -> 1m54s (x% reduction)".
   2. Estimated time and cost savings over 30 days, for example "30 days: 852 hours -> 205 hours (~$85 in savings)".
   3. Risk of merging: high, medium, or low.
5. Do not auto-merge low-risk PRs until Alexander gives permission.

## Report

The ranked list of CI Win PRs, sorted by size of win and risk with high win and low risk at the top, progress toward 2x and 4x, and a request for permission to auto-merge the low-risk ones if there are enough wins.

## Repository rules

- Follow the target repository's own rules and merge gate. Never use `gh pr merge --admin`.
- Do not merge, enable auto-merge, or close anything unless the approval this skill requires has been given and the repository's merge gate passes on the exact head SHA.
- These always wait for Alexander's explicit yes: production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images. A prompt that says to merge or close does not override them.
- Do not spend money beyond existing plans (for example moving CI to a paid platform) without Alexander's yes.

## When to Use

Load this skill when CI is slow or expensive. Do NOT load this skill when the job is to purge unit tests, unless CI wall time is the target.

## Arguments

None. Measure current CI wall time and cost first.

## Anti-Patterns

- NEVER auto-merge low-risk CI PRs until Alexander gives permission.
- NEVER move CI to a paid platform without Alexander's yes.
