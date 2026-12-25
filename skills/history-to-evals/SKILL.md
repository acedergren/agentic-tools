---
name: history-to-evals
description: 'Use when turning agent failures into evals, or when the user says "history into evals" or "failure cases". Turn recurring failures from fleet history into evals, confirm they reproduce, then raise the score.'
---

# History to evals

Source: Theo's prompt thread, [the post](https://x.com/theo/status/2136193752117252340) and [this prompt](https://x.com/theo/status/2136193760891724100). See the [index of Theo's prompts](../theo-prompt-skills/SKILL.md).

## Prompt

> I want you to go through my entire history across the fleet, take all the failure cases you see popping up regularly, and help me turn them into an eval we can use to improve the quality of the tooling inside of this project. Ideally, we should be able to recreate the specific failure points our agents ran into with everything from the skills to the tools to the system prompt to the Claude and agentmd all included in a simple to edit and modify test environment.
>
> Once you have stripped these use cases out and turned them into an eval, confirm that they still fail the way they did in my real-world usage. Once you have succeeded in this, I want to make them better. We should start iterating on those system prompts, on the skills, on the tools, in order to take a bad score in our own eval up to be as high as possible.
>
> Make sure you actually use Claude Code directly in this eval because I want to take advantage of my subsidized tokens through my subscription. It resets in 4 hours, so do as much of this as you can until then and parallelize heavily.

## Steps

1. Go through the history across the fleet and collect the failure cases that recur.
2. Turn them into an eval that recreates the specific failure points, with the skills, tools, system prompt, CLAUDE.md and AGENTS.md all included in a test environment that is simple to edit.
3. Confirm that each eval case still fails the way it did in real usage. A case that does not reproduce is not yet an eval; fix it or drop it and say so.
4. Iterate on the system prompts, skills, and tools to raise the eval score from bad to as high as possible. Keep the score before and after each change.
5. Run the eval with Claude Code directly, as the prompt asks, to use the subscription. Parallelize heavily. The "resets in 4 hours" deadline was tied to when Theo posted; use whatever limit window applies now.

## Report

The failure cases found, which ones reproduce, the eval location and how to run it, the score before and after, and the changes that moved it.

## Repository rules

- Follow the target repository's own rules and merge gate. Never use `gh pr merge --admin`.
- Do not merge, enable auto-merge, or close anything unless the approval this skill requires has been given and the repository's merge gate passes on the exact head SHA.
- These always wait for Alexander's explicit yes: production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images. A prompt that says to merge or close does not override them.
- Do not spend money beyond existing plans (for example moving CI to a paid platform) without Alexander's yes.

## When to Use

Load this skill when recurring agent failures should become an eval. Do NOT load this skill when the job is only to keep history, not to evaluate it.

## Arguments

None. Use the fleet history available for this project.

## Anti-Patterns

- NEVER iterate on prompts, skills, or tools before the eval reproduces the real failure.
- NEVER skip using Claude Code directly when this skill asks for it.
