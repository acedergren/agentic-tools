---
name: kitchen-clean-as-you-go
description: 'Use when opening a PR, before the pass, or when finishing a job, and when the user says "clean up", "leftovers" or "one PR per station". Keeps one PR per station and lists anything left behind.'
---

# Clean as you go

- One open PR per station at a time.
- Artifact retention is 1 day for PRs and the merge queue, and 7 days for `main` and tags. Retention is the `retention-days` input on each artifact upload, as in [platform-checks](https://github.com/acedergren/ac-ci/blob/main/.github/workflows/platform-checks.yml).
- When a PR has merged, remove its worktree and local branch without asking, with the repo's cleanup script if it has one. All three must hold:
  - GitHub has everything: the merged PR contains the local head, and nothing is uncommitted, untracked or stashed.
  - No thread or process uses the worktree.
  - The worktree is not exempt from cleanup.
- Ask before removing unsaved work, data, evidence or anything without a PR. List what you leave behind in your final report.
- Before the pass, read the `SKILL.md` of `/no-comments` and `/no-prose` and follow both on your own diff. Agents cannot start them (`disable-model-invocation`). Then run `/deslop`.
- Commented-out code fails the PR.

## When to Use

Load this skill when you open, verify or hand back a job, and when its PR has merged. Do NOT load this skill to clean up another job's work.

## Arguments

None.

## Anti-Patterns

- NEVER close a PR or remove work that GitHub does not have.
- NEVER open a second PR for the same station.

## pstack

- `/no-comments` removes comments that restate code.
- `/no-prose` turns enforceable text into checks and prunes the rest.
- `/deslop` from the cursor-team-kit plugin removes AI slop from the diff.
