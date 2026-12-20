---
name: kitchen-clean-as-you-go
description: 'Use when opening a PR, before the pass, or when finishing a job, and when the user says "clean up", "leftovers" or "one PR per station". Keeps one PR per station and lists anything left behind.'
---

# Clean as you go

- One open PR per station at a time.
- Artifact retention is 1 day for PRs and the merge queue, and 7 days for `main` and tags. Retention is the `retention-days` input on each artifact upload, as in [platform-checks](https://github.com/acedergren/ac-ci/blob/main/.github/workflows/platform-checks.yml).
- No abandoned branches or worktrees. List what you leave behind in your final report. Never delete anything yourself. Deletion needs Alexander's yes.
- Run `/no-comments` and `/deslop` before the pass.
- Commented-out code fails the PR.

## When to Use

Load this skill when you open, verify or hand back a job. Do NOT load this skill when deleting branches or worktrees is the task; deletion needs Alexander.

## Arguments

None.

## Anti-Patterns

- NEVER delete branches, worktrees or PRs yourself.
- NEVER open a second PR for the same station.

## pstack

- `/no-comments` removes comments that restate code.
- `/deslop` from the cursor-team-kit plugin removes AI slop from the diff.
