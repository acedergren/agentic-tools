---
name: stale-pr-issue-cleanup
description: 'Use when cleaning up stale PRs and issues, or when the user says "useless PRs" or "clean up issues". Review every open PR and issue, propose closures, and close only after approval.'
---

# Stale PR and issue cleanup

Source: Theo's prompt thread, [the post](https://x.com/theo/status/2136193752117252340) and [this prompt](https://x.com/theo/status/2136193765660610755). See the [index of Theo's prompts](../theo-prompt-skills/SKILL.md).

Closing is a deletion-like action. Nothing is closed until Alexander approves the proposal.

## Prompt

> This repo has too many PRs and open issues right now. Help me close as many as possible without losing anything important. Code is cheap nowadays thanks to agents, operate accordingly.
>
> Review every issue and PR currently open in this repo. Every single one. Use workflows, with about 30 agents at a time so you don't take down this machine. Be conscious of ram and cpu usage.
>
> Make sure each reviewer reads the whole pr/issue, checks it against the current code, recent commits and past closed items. Close it if it's fixed, a duplicate, stale, out of scope or too small to matter. Lean toward closing. We can always reopen.
>
> Anything that was touched by a maintainer in the last 7 days should be left alone.
>
> Before you close anything, show me the totals, 20 examples including the ones you're least sure about, and 3 sample comments.
>
> Once I approve, recheck each one for new activity right before closing it. Leave a short reason, and say it was an automated pass and we'll reopen it if we got it wrong. Try to be efficient with GitHub rate limits (look at T3 Code's repo if you want help being more efficient with them). Finish with the open items I should look at first.

## Steps

1. Review every issue and PR currently open in the repo, every single one. Use workflows with about 30 agents at a time, and stay conscious of RAM and CPU usage.
2. Each reviewer reads the whole PR or issue and checks it against the current code, recent commits, and past closed items. Propose closing it if it is fixed, a duplicate, stale, out of scope, or too small to matter. Lean toward closing; it can be reopened.
3. Leave alone anything a maintainer touched in the last 7 days.
4. Before closing anything, show Alexander the totals, 20 examples including the ones you are least sure about, and 3 sample comments. Wait for approval.
5. Once approved, recheck each item for new activity right before closing it. Leave a short reason that says it was an automated pass and that it will be reopened if that was wrong.
6. Be efficient with GitHub rate limits: batch reads, use GraphQL for lists, and avoid tight polling. T3 Code's repo is the reference the prompt suggests.

## Report

What was closed and what was skipped on recheck, then the open items Alexander should look at first.

## Repository rules

- Follow the target repository's own rules and merge gate. Never use `gh pr merge --admin`.
- Do not merge, enable auto-merge, or close anything unless the approval this skill requires has been given and the repository's merge gate passes on the exact head SHA.
- These always wait for Alexander's explicit yes: production deploy, App Store publish, terraform apply, IAM or key changes, deleting `factory/`, and new runner images. A prompt that says to merge or close does not override them.
- Do not spend money beyond existing plans (for example moving CI to a paid platform) without Alexander's yes.

## When to Use

Load this skill when open PRs and issues should be reviewed for closure. Do NOT load this skill when the job is to close items without showing the proposal first.

## Arguments

None. Review every open issue and PR in this repo.

## Anti-Patterns

- NEVER close anything before Alexander approves the proposal.
- NEVER close an item a maintainer touched in the last 7 days.
