---
name: kitchen-mise-en-place
description: 'Use when a job is about to start, before its first edit, or when the user says "mise en place", "preflight" or "is main green". Confirms the brief, the verify skill, a green main and the job type, and stops at the start when one is missing.'
---

# Mise en place

Nothing goes on the stove until the station is set. Check all four before the first edit.

1. **Brief.** It has Goal, Task, Done when, Scope and Limits. Missing a field: ask for it. Then save the original brief before the first edit to `~/.t3/kitchen/briefs/<thread-id>.md` on mac01. `<thread-id>` is the main thread's T3 ID (`currentThreadId` from `t3_thread_list`).

   ```text
   # Original brief

   <the brief, verbatim>

   ## Changes

   - <ISO 8601 time> <who>: <what changed>
   ```

   Create the file once. Never edit the frozen brief. Only append dated lines under `## Changes`. The path is outside every repo, so it never merges, and every thread and subagent on mac01 reads it by path. When the PR opens, mirror both parts verbatim into the PR body: the frozen brief under `## Original brief` and the `## Changes` log under `## Original brief changes`. Update the changes mirror whenever you append a line. The mirror keeps the brief when the file cannot be written and survives off the machine. [The pass](../kitchen-pass/SKILL.md) and [the retro](../kitchen-retro/SKILL.md) check against this brief plus its changes, not only the current brief.
2. **Verify skill.** The repo has a `verify-<app>` skill that covers the change, such as [verify-platform](https://github.com/acedergren/ac-ci/blob/main/.cursor/skills/verify-platform/SKILL.md) in ac-ci. Missing: report the gap.
3. **Main is green.** Every required check on the latest `main` commit passed. Required means listed by branch protection or a ruleset for `main`. Other checks do not count. Red or missing: report it and do not build on top. Read both required lists, then the newest result of each required check across every page of check runs and commit statuses:

   ```bash
   repo=<owner>/<repo>
   sha=$(gh api "repos/$repo/commits/main" --jq .sha)
   required=$( { gh api "repos/$repo/branches/main" --jq '.protection.required_status_checks.contexts[]?'
     gh api --paginate "repos/$repo/rules/branches/main" --jq '.[] | select(.type=="required_status_checks") | .parameters.required_status_checks[].context'; } | sort -u)
   latest=$( { gh api --paginate "repos/$repo/commits/$sha/check-runs?per_page=100" --jq '.check_runs[] | [.name, (.started_at // ""), (.conclusion // .status)] | @tsv'
     gh api --paginate "repos/$repo/commits/$sha/statuses?per_page=100" --jq '.[] | [.context, .updated_at, .state] | @tsv'; } | sort -t "$(printf '\t')" -k1,1 -k2,2r | awk -F '\t' '!seen[$1]++')
   echo "$required" | while IFS= read -r check; do
     state=$(printf '%s\n' "$latest" | awk -F '\t' -v c="$check" '$1 == c { print $3 }')
     case "$state" in success|skipped|neutral) echo "ok      $check" ;; *) echo "NOT OK  $check (${state:-missing})" ;; esac
   done
   ```

   Main is green when every line says `ok` and the required list is not empty.
4. **Job type.** Classify the job with [kitchen-stations](../kitchen-stations/SKILL.md). Both graphics and performance: ask Alexander.

If any check fails, stop now and say which one. Do not stop halfway through a build for something this list would have caught.

Before the first implementation choice, start every skill that matches the brief in [Choose skills before implementation](../kitchen/SKILL.md#choose-skills-before-implementation).

## When to Use

Load this skill when a new job starts, before any edit. Do NOT load this skill when the job is already past its first edit; resume at the station instead.

## Arguments

`<repo>`: the repo whose `main` must be green. The brief comes from the thread.

## Anti-Patterns

- NEVER build on a red or unknown `main`.
- NEVER edit the frozen brief; only append dated lines under `## Changes`.

## pstack

- `/architect` to name the data shape before code.
- `/blast-radius` to see what the change touches before you scope it.
- `/sharpen` when the brief is vague.
