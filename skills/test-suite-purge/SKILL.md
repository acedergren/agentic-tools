---
name: test-suite-purge
description: 'Use when purging useless tests, or when the user says "kill useless unit tests" or "test suite purge". Baseline the suite, find tests that caught real failures, and deliver one PR with before and after numbers.'
---

# Test suite purge

Source: Theo's prompt thread, [the post](https://x.com/theo/status/2136193752117252340) and [this prompt](https://x.com/theo/status/2136193767246094538). See the [index of Theo's prompts](../theo-prompt-skills/SKILL.md).

## Prompt

> The tests in this repo are slow, flaky and full of junk. I want a purge. I bet half of them could go and nobody would notice.
>
> Get a baseline first: total test time, CI wall time and how often CI fails for no good reason. Run the full suite 10 times to catch the flakes.
>
> After that, I want you to hunt through all the CI failures we've had in real PRs and my own agent use locally over the last 30 days. Find tests that actually caught mistakes or prevented regressions. Flag those as "good tests"
>
> Then use a workflow with a swarm of small, cheap agents to mark remaining tests as keep, trim or delete. Delete tests that can't fail, repeat what the types already prove, test the framework instead of our code or check that a removed feature is still gone (yes those really exist).
>
> Don't come back until you have one PR with before and after numbers. If CI wall time didn't drop, find out what's holding it up and fix that too.

## Steps

1. Get a baseline: total test time, CI wall time, and how often CI fails for no good reason. Run the full suite 10 times to catch flakes.
2. Hunt through CI failures in real PRs and local agent use over the last 30 days. Find tests that actually caught mistakes or prevented regressions and flag them as "good tests".
3. Use a workflow with a swarm of small, cheap agents to mark the remaining tests as keep, trim, or delete. Delete tests that can't fail, repeat what the types already prove, test the framework instead of the code, or check that a removed feature is still gone. Never delete a "good test".
4. Deliver one PR with before and after numbers.
5. If CI wall time didn't drop, find out what is holding it up and fix that too. CI infrastructure changes can touch hard limits (new runner images); those wait for Alexander.

## Report

The baseline, the good tests, counts of keep, trim, and delete, the PR link, and before and after numbers for test time, CI wall time, and flakes.

## Repository rules

- Follow the target repository's own rules and merge gate. Never use `gh pr merge --admin`.
- Do not merge, enable auto-merge, or close anything unless the approval this skill requires has been given and the repository's merge gate passes on the exact head SHA.
- These always wait for Alexander's explicit yes: production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images. A prompt that says to merge or close does not override them.
- Do not spend money beyond existing plans (for example moving CI to a paid platform) without Alexander's yes.

## When to Use

Load this skill when the test suite is slow, flaky, or full of junk. Do NOT load this skill when the job is to add tests.

## Arguments

None. Use the repo's test suite and recent CI failures.

## Anti-Patterns

- NEVER delete a test flagged as a good test from the last 30 days.
- NEVER return without one PR and before and after numbers.
