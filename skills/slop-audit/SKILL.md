---
name: slop-audit
description: 'Use when auditing LLM slop, or when the user says "slop audit" or "kill slop". Read-only audit: catalog LLM junk, read every source and test file, challenge each finding, and report without changing code.'
---

# Slop audit

Source: Theo's prompt thread, [the post](https://x.com/theo/status/2136193752117252340) and [this prompt](https://x.com/theo/status/2136193762397438207). See the [index of Theo's prompts](../theo-prompt-skills/SKILL.md).

This is an audit. It does not change code.

## Prompt

> I'm sending you deep on a SLOP AUDIT. Use a workflow with tons of subagents. Leave no stone unturned.
>
> 1. Search the web for real examples of the junk LLMs add to codebases and turn them into a catalog: tests that can't fail, wrappers that do nothing, comments that repeat the code, "legacy" support nobody needs, handling for cases that can't happen, the same logic written three times.
> 2. Read every source and test file in full against that catalog. No sampling.
> 3. Give every finding to a second agent whose job is to prove the code is needed. Imports aren't the only callers. Check config, entry points, build scripts, dynamic loading and anything other people install or fork.
> 4. Merge duplicates so each line is only counted once.
>
> Don't change any code yet. Come back with the types of slop, where they are, how many lines can go, how risky each group is and any real bugs you found along the way.

## Steps

1. Build the catalog from real web examples of junk LLMs add to codebases, including the kinds listed in the prompt.
2. Read every source and test file in full against the catalog. No sampling.
3. Give every finding to a second agent whose job is to prove the code is needed, checking imports, config, entry points, build scripts, dynamic loading, and anything other people install or fork. Drop findings it defends.
4. Merge duplicates so each line is counted once.
5. Do not change any code.

## Report

The types of slop, where they are, how many lines can go, how risky each group is, and any real bugs found along the way.

## Repository rules

- Follow the target repository's own rules and merge gate. Never use `gh pr merge --admin`.
- Do not merge, enable auto-merge, or close anything unless the approval this skill requires has been given and the repository's merge gate passes on the exact head SHA.
- These always wait for Alexander's explicit yes: production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images. A prompt that says to merge or close does not override them.
- Do not spend money beyond existing plans (for example moving CI to a paid platform) without Alexander's yes.

## When to Use

Load this skill when the job is a read-only slop audit. Do NOT load this skill when the job is to delete the slop. This skill reports only.

## Arguments

None. Audit the current codebase.

## Anti-Patterns

- NEVER change code during the audit.
- NEVER count the same line twice.
