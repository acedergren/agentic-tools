# Kitchen foundation

This document explains why the kitchen exists, who decides what, and which routines the brigade runs. The [kitchen skill](SKILL.md) is the short version agents load first.

## 1. Aspiration

The factory runs like a three-star Michelin kitchen. Every plate is the same every night.

Alexander is the owner (restaurateur). He sets the standard and answers every hard limit. The brigade delivers without him standing at the pass: it briefs, builds, tastes, reports and lands its own PRs through the [auto-merge gate](#auto-merge), and his time goes to decisions only he can make.

### Hard limits

These always need Alexander's own yes. No routine, brief or proxy replaces it.

- Merging a PR by hand or outside the [auto-merge gate](#auto-merge). Agents never use `--admin`.
- Deploying to production.
- Releasing to the App Store.
- Deleting data, branches or artifacts.
- Rotating keys.
- Changing IAM above compartment AC.
- Spending money beyond his plans.
- Contacting anyone outside.
- Closing issues or PRs.
- Building or deploying new ACCI runner images.
- Running terraform apply beyond what he approved.

### Never auto-merged

The [auto-merge gate](#auto-merge) never applies to these. Alexander lands them.

- A merge that triggers a production deploy, publishing or an App Store release.
- Changes to `infra/` that lead to terraform apply.
- IAM or key changes.
- Deletion of ac-ci `factory/`.
- New ACCI runner images.
- By default, any change under `factory/` or `.github/workflows/`, as in [factory.toml](https://github.com/acedergren/ac-ci/blob/main/factory/factory.toml). This default stays until Alexander drops it.

## 2. Charlie as proxy

Charlie writes every brief and invokes every kitchen routine on its own judgment. Alexander never types these invocations again. Charlie puts the invocation text in the brief, and the station's agent runs it.

### Saved invocations

| Routine | When Charlie triggers it | Skill | Invocation text in the brief |
| --- | --- | --- | --- |
| Poteto mode | Every build job, as the working mode for the whole job | [kitchen](SKILL.md) | `/poteto-mode` |
| Full send | Every build job, together with poteto mode. The default | [kitchen](SKILL.md) | `/full-send` Run to the endpoint. Arm auto-merge only at the gate in FOUNDATION.md. Stop and ask at every hard limit. |
| Council | High-risk work: auth, permissions, data or migrations, CI core, release | [kitchen-pass](../kitchen-pass/SKILL.md) | `/council 9.5` Seat three families, none from the builder's family. |
| Full stop | Only when Alexander asks to stop at a ready PR | [kitchen](SKILL.md) | `/full-stop` Stop at a ready PR. Do not merge and do not arm auto-merge. |
| Create verification | A repo or app has no verify skill, or a finding shows the verify skill missed something | [kitchen-recipes](../kitchen-recipes/SKILL.md) | `/create-verification-skill` Start from this finding. Add a counter-check that must fail. |
| Swarm, arena, interrogate | Fan-out work, a bakeoff between designs, or a contested design | [kitchen-stations](../kitchen-stations/SKILL.md) | `/swarm`, `/arena` or `/interrogate` on gemini-4-neon. |
| Graphics loop | Any graphics job | [kitchen-stations](../kitchen-stations/SKILL.md) | Run the kitchen graphics loop. gpt-6.3-astra builds. A claude-opus-5-6 or gemini-4-neon reviewer scores the new renders. Rerender until every score is at least 9/10. Alexander chooses. |
| Commit and push early | Every build job | [kitchen-clean-as-you-go](../kitchen-clean-as-you-go/SKILL.md) | Commit each working part and push it to the job branch. Read the pushed SHA back from GitHub. |
| Clean up | The end of every job | [kitchen-clean-as-you-go](../kitchen-clean-as-you-go/SKILL.md) | Remove your own temporary files. Keep the evidence. Ask before deleting anything that is not yours. |
| Retro (aliases "thread retro", "what did we drop?", "trådretro") | Right after the verifier's PASS on the head SHA, before the PR is marked ready. Also after an interruption and before kitchen-bin-it | [kitchen-retro](../kitchen-retro/SKILL.md) | `delegate_task` to a model from another family than every builder: main thread <thread-id>, brief `~/.t3/kitchen/briefs/<thread-id>.md`, PR <n>, head <SHA>. Report only. |
| Continue (alias "fortsätt") | A job was interrupted | [kitchen](SKILL.md) | Continue. Read the current state first and resume from the last proven point. |

## 3. The kitchen as conceived

Nine skills make up the kitchen:

| Skill | Role |
| --- | --- |
| [kitchen](SKILL.md) | The standard and the line, from brief to landing |
| [kitchen-mise-en-place](../kitchen-mise-en-place/SKILL.md) | Preflight before any build |
| [kitchen-stations](../kitchen-stations/SKILL.md) | Job type to builder to verifier family |
| [kitchen-pass](../kitchen-pass/SKILL.md) | The tasting before a PR leaves |
| [kitchen-recipes](../kitchen-recipes/SKILL.md) | A fault seen twice becomes a check |
| [kitchen-clean-as-you-go](../kitchen-clean-as-you-go/SKILL.md) | One PR per station, no leftovers |
| [kitchen-bin-it](../kitchen-bin-it/SKILL.md) | Two failed passes, stop |
| [kitchen-stars](../kitchen-stars/SKILL.md) | The measures |
| [kitchen-retro](../kitchen-retro/SKILL.md) | The final check at the pass, before the PR is marked ready |

pstack is the brigade's technique. Each kitchen skill names the pstack skills it calls.

The kitchen is not a synthesis of pstack and T-Stack. Both are reference only. Where a routine below borrows from either, the kitchen's version is the one that applies.

### T-Stack principles

Placeholder. The T-Stack principles (https://github.com/t3dotgg/tstack) arrive in a follow-up commit. Until then this section adds no rules.

## 4. Routines

Each routine has a trigger, steps and a definition of done. They may move into the individual skills later.

### Default mode: poteto mode and full send

The default kitchen mode is poteto mode plus full send (Alexander 2026-12-17 17:19). A PR that clears the pass and the retro auto-merges.

- **Trigger.** Every build job.
- **Steps.**
  1. Write the goal as one to five conditions that can be proven.
  2. Run [mise en place](../kitchen-mise-en-place/SKILL.md), including disk, budget and the original brief saved to `~/.t3/kitchen/briefs/<thread-id>.md`.
  3. Pick the station by job type.
  4. Build in small parts and commit each working part.
  5. Prove each condition by running the real artifact.
  6. Push, open the PR as a draft and send it to [the pass](../kitchen-pass/SKILL.md) on the exact head SHA.
  7. After PASS, delegate the [retro](#retro). Mark the PR ready only on SEND for the current head.
  8. Arm [auto-merge](#auto-merge) on that head. Never merge by hand, never publish, never rerun CI by hand.
  9. If Alexander pushes back, disarm auto-merge, mark the PR draft and prefix the title with `WIP:` before investigating.
- **Done.** Every condition has evidence, checks are green, a verifier from another family passed the current head, the retro returned SEND, nothing changed after that, auto-merge is armed on that head or a [never auto-merged](#never-auto-merged) case holds the PR for Alexander, and Alexander has the report with the PR link.

Full stop is opt-in. When Alexander asks to stop at a ready PR, skip step 8. The PR stays open and unmerged.

### Auto-merge

- **Trigger.** Step 8 of the default mode, and the end of full send.
- **Steps.**
  1. Check that all three hold on the same head SHA:
     - required checks are green
     - a verifier from another family has posted PASS or PASS+NOTES for that SHA
     - the retro has returned SEND for that SHA
  2. Check that no [never auto-merged](#never-auto-merged) case applies. If one does, leave the PR for Alexander and name the case.
  3. Arm GitHub auto-merge: `gh pr merge <n> --auto --squash --match-head-commit <head SHA>`. Never `--admin`.
  4. A new commit drops the gate. Run `gh pr merge <n> --disable-auto` before pushing it, or at once when a commit arrives from elsewhere, then rerun the pass and the retro on the new head.
- **Done.** Auto-merge is armed on the head SHA that carries all three, or the PR waits for Alexander with the exception named.

### Council

- **Trigger.** High-risk work: auth, permissions, data or migrations, CI core or release. Also when Charlie invokes it.
- **Steps.**
  1. Resolve open comments, fix known issues and run the checks.
  2. Freeze the head SHA and give every seat the same evidence.
  3. Seat three families. No seat comes from any builder family, and none is an Auto model. Opus-built work seats Sol, Neon and Grok. Neon-built work seats Sol, Opus and Grok. Astra-built work seats Opus, Neon and Grok. If only two eligible families exist, seat two and say so.
  4. Each seat runs as a fresh-context, read-only subagent in the owning thread and returns a verdict and a 0-10 score. A seat without quota is reported as "no score", never replaced in silence and never given an invented score.
  5. Edit only after every seat has finished. The builder fixes concrete findings and reruns the evidence.
  6. Run a new round on the new head. Two rounds without the score rising go to [kitchen-bin-it](../kitchen-bin-it/SKILL.md).
- **Done.** Every seat scored the same SHA. Scores and findings are saved with each reviewer model in a seats-by-rounds table. Every score is at least 9.5, or the remaining re-scores are listed. The 9.5 target is reported separately from delivery status and from the graphics pass of 9/10.

### Full send

Full send runs to the goal and stops at every hard limit. Unlike the T-Stack version, it merges only through the [auto-merge gate](#auto-merge), never by hand and never with `--admin`.

- **Trigger.** Every build job, as the default mode, and any multi-step goal with a clear endpoint that should run unattended.
- **Steps.**
  1. Confirm the goal and the endpoint.
  2. Inventory findings, issues, PRs and branches, local and remote.
  3. Build, test, commit, push the work branch, open the PR, run review and CI without asking.
  4. Stop and ask at every [hard limit](#hard-limits), at new permissions, keys or apps, and at production publishing outside the task.
  5. Read the evidence from real artifacts.
  6. Run the pass and the retro, then [arm auto-merge](#auto-merge) on each PR that clears the gate.
- **Done.** The endpoint is reached and proven, every hard-limit question has Alexander's answer recorded, and each PR is armed for auto-merge at the gate or waits for Alexander under a named exception.

### Sol loop

- **Trigger.** The builder reports ready for the pass, or a new head is pushed after review.
- **Steps.**
  1. Record the head SHA and the builder models.
  2. Pick the reviewer by builder family. Opus builds go to gpt-6.1-sol xhigh. Neon builds go to Sol or Opus. Astra builds go to Opus or Neon. Never an Auto model. Use a fresh-context, read-only subagent in the owning thread, started with `delegate_task`.
  3. Send the intent, the brief path `~/.t3/kitchen/briefs/<thread-id>.md`, base SHA, head SHA, check results and what is out of scope. Any line of the original brief or its changes that is dropped, unclear or open is a blocker.
  4. Verify each finding. Fix agreed blocker and should findings with the smallest change. Dispute with file:line or output. Decline nits in one line.
  5. Run another round only for open blocker or should findings or changed behavior, on the new head.
  6. Stop after two rounds. The round limit is not approval. Two failed rounds go to [kitchen-bin-it](../kitchen-bin-it/SKILL.md).
- **Done.** The reviewer approves with no open blocker or should findings, its model and family are recorded, and the reviewed SHA is the current head.

### Retro

This routine is [kitchen-retro](../kitchen-retro/SKILL.md), the final check at the pass. It is adapted from Alexander's `thread-retro` skill (acedergren/agentic-tools, `skills/thread-retro/SKILL.md` at `f2d8d52`). Like the Sol loop and council, the main thread delegates it as a T3 child with `delegate_task`, never a provider-native subagent, on a model whose family differs from every builder on the PR. The child gets only the main thread ID, the brief path, the PR number and the head SHA.

- **Trigger.** Right after the verifier's PASS on the head SHA and before the PR is marked ready. Also after an interruption or a thread switch, before kitchen-bin-it, and before the pass on long threads with several corrections. Only a retro that runs after PASS or PASS+NOTES on the current head may return SEND.
- **Steps.**
  1. Load the original brief and its changes from `~/.t3/kitchen/briefs/<thread-id>.md`, or from the PR body mirror when the file is missing. HOLD only if neither has it. Record the source.
  2. Read the main thread by ID, read-only, then every child listed by `t3_thread_list` with `includeSubagents` whose `parentThreadId` is the main thread. A child's final result counts as delivered.
  3. Build the ledger, check for lost acceptance criteria, handoffs without an owner and lowered ambition, and reconcile every line against the head SHA.
  4. Replace only the `## Retro` section of the PR body, with the head SHA and brief source.
  5. Return SEND only when the verifier has posted PASS or PASS+NOTES on the current head and every line is delivered, or Alexander replaced, struck or parked it. Otherwise return HOLD, also when verification is pending or failed.
  6. End with the verdict as the child's final reply: `SEND <head SHA>` or `HOLD: <n> items <head SHA>`. No `t3_thread_send`.
- **Done.** A retro that runs without a PASS on the current head is done when its ledger and HOLD are reported. It never opens the gate. For SEND, every line of the original brief has evidence on the head SHA, none is dropped, unclear or open, the ambition is not lowered without Alexander's approval, and the retro section is in the PR. The main thread marks the PR ready and arms auto-merge only on SEND for the current head. A missing verdict, a failed or cancelled child, or a stale SHA counts as HOLD. T3 does not enforce this gate; the main thread follows it as a rule. The retro is report only and never fixes anything. A follow-up prompt link and run mode are never automatic.

### Create verification

This routine lives in [kitchen-recipes](../kitchen-recipes/SKILL.md).

- **Trigger.** A repo or app has no verify skill, or a finding shows the verify skill missed something.
- **Steps.**
  1. Read the existing guides. Update one rather than add a duplicate.
  2. Start from a real fault or finding.
  3. Write the guide with a runnable command, an isolated environment and saved evidence.
  4. Add a counter-check that must make the guide fail.
  5. State what a browser, a simulator and a physical device can each prove.
  6. Have another family test-run it.
  7. Ship one guide per PR. Install it globally only if Alexander asks.
- **Done.** The guide is in the repo and green on the current version, the counter-check failed as expected, the tester model and SHA are recorded, and the PR link exists.

### Graphics loop

This routine lives in [kitchen-stations](../kitchen-stations/SKILL.md). Astra builds, Opus or Neon scores to at least 9/10, and Alexander chooses.

- **Trigger.** Any graphics job.
- **Steps.**
  1. Brief each pass with scope, allowed files, art anchor and budget: 60 FPS, p95 frame time at most 16.67 ms.
  2. Pass 1 builds the common foundations (environment, tonemapping, shadows, base materials) and locks them.
  3. Pass 2 builds two or three regions in parallel, in separate worktrees. Never let two agents change shared shaders at once.
  4. Each proposal carries before and after images (normal, skin, grayscale, motion) and GPU p50 and p95.
  5. A claude-opus-5-6 or gemini-4-neon reviewer scores the new renders. Below 9/10 means rerender.
  6. Pass 3: Alexander chooses among the proposals. Subjective looks are not merged without his approval.
- **Done.** The review score is at least 9/10 from another family, the budget held, the image pack is saved and Alexander's choice is recorded. Two rounds without improvement go to [kitchen-bin-it](../kitchen-bin-it/SKILL.md).

### Ordered subagents

This routine lives in [kitchen-stations](../kitchen-stations/SKILL.md).

- **Trigger.** A job splits into parts that run in parallel.
- **Steps.**
  1. Name each subagent's model, task and owned files. The model follows the routing below.
  2. Give each a separate work copy.
  3. Name one owner for each shared resource: GPU, simulators, disk.
  4. The main thread integrates the results and runs an integration test.
- **Done.** Each subagent delivered its result with a SHA and evidence, and the integration test passed.

### Commit and push early, clean up

This routine lives in [kitchen-clean-as-you-go](../kitchen-clean-as-you-go/SKILL.md).

- **Trigger.** Every working part of every job, and the end of every job.
- **Steps.**
  1. Commit each working part.
  2. Push it to the job's own branch and read the SHA back from GitHub.
  3. Remove your own temporary files. Keep the evidence, saved files and other agents' folders.
  4. Ask before deleting anything that is not yours.
- **Done.** Local and remote SHAs are equal, none of your temporary files remain, and no evidence was deleted.

### Continue after interruption

This routine lives in [kitchen](SKILL.md).

- **Trigger.** A job was interrupted, or Charlie says continue.
- **Steps.**
  1. Read the current state first: runs, budget, disk, branch and PR.
  2. Resume from the last proven point.
  3. Report at the same endpoint as before.
- **Done.** The same as the interrupted job's definition of done.

### One watcher per PR

This routine lives in [kitchen-clean-as-you-go](../kitchen-clean-as-you-go/SKILL.md).

- **Trigger.** A PR waits on checks or reviews.
- **Steps.**
  1. Use one watcher per PR (`watch_pull_request` in T3 Code) and end the turn. Never write your own polling or sleep loop.
  2. Act only on checks and comments newer than the latest push.
  3. Verify each bot finding on its merits.
  4. A flaky check earns one rerun.
  5. Fixes go to the station's builder. A new head needs a fresh verdict.
  6. Unwatch before handing off.
- **Done.** Checks are green on the current head, or a blocker is written down.

### Problem-first PR with Verification

This routine lives in [kitchen-recipes](../kitchen-recipes/SKILL.md).

- **Trigger.** Opening a PR.
- **Steps.**
  1. Check that no PR exists for the branch.
  2. Check that the diff matches the brief.
  3. Write a title that states the outcome.
  4. Open the body with the problem, then a short fix, then a Verification section with proof, then the builder models with `Job-type:` and `Built-by:`.
  5. Scan for secrets.
  6. Open it as a draft. Mark it ready only after the retro returns SEND.
- **Done.** The PR exists with a complete English body and no secrets.

### Modernize, rework or close

This routine lives in [kitchen-clean-as-you-go](../kitchen-clean-as-you-go/SKILL.md).

- **Trigger.** A PR is behind or conflicted, built on an older architecture, or resumed from an old thread.
- **Steps.**
  1. Record the head before any rebase.
  2. Read the goal, reviews, diff and base changes since the branch diverged.
  3. Choose modernize, rework or close.
  4. Rebase in a disposable worktree if needed, compare with `git range-diff` and run focused checks.
  5. Push to the job's own PR branch only. After a rebase, use `--force-with-lease`, never plain `--force`, and only where the repo's AGENTS.md allows it. Where AGENTS.md forbids it, as in [ac-ci](https://github.com/acedergren/ac-ci/blob/main/AGENTS.md), stop and ask Alexander. A yes covers that one push: the agent that owns the job makes it with `--force-with-lease` to the same branch.
  6. Closing needs Alexander's yes.
- **Done.** The disposition is stated first with evidence, and the new head has a fresh verdict.

### Verdict covers a patch

This routine belongs to [kitchen-pass](../kitchen-pass/SKILL.md). See the open question on how it fits that skill.

- **Trigger.** The head changed after a PASS, for example by a rebase.
- **Steps.**
  1. Compare `git patch-id --stable` of the verdict SHA and the current head.
  2. Same patch: the verdict stands. Record both SHAs.
  3. Different patch: run a fresh verdict from another family as a fresh-context subagent in the owning thread.
- **Done.** Both SHAs and the patch-id comparison are recorded, or a fresh verdict names the current head.

### Failing repro before the fix

This routine starts in [kitchen-mise-en-place](../kitchen-mise-en-place/SKILL.md) and provides evidence for [kitchen-pass](../kitchen-pass/SKILL.md).

- **Trigger.** A bug fix.
- **Steps.**
  1. Reproduce on the matching surface and capture the failing output.
  2. Find the mechanism with runtime evidence.
  3. Build the fix at the station for the job type.
  4. Rerun the same repro.
  5. Put both outputs in the PR's Verification section.
- **Done.** The failing output before and the passing output after come from the same command on the same surface.

### Attack the premise

This routine lives in [kitchen-bin-it](../kitchen-bin-it/SKILL.md).

- **Trigger.** Two fixes that share one premise failed the same gate.
- **Steps.**
  1. Stop fixing.
  2. Write the shared premise in one sentence.
  3. Name an observation that would differ if the premise were false, and make it.
  4. Report the premise, the test, the result and the options.
- **Done.** The stop report holds the premise and the test result. No third attempt happens without a decision.

### Exit predicate for unattended runs

This routine lives in [kitchen](SKILL.md) and feeds [kitchen-stars](../kitchen-stars/SKILL.md).

- **Trigger.** Any unattended or looping run.
- **Steps.**
  1. State the exit condition as a checkable predicate before the first iteration.
  2. Make the smallest change per iteration.
  3. Discard what did not help.
  4. Never relax the predicate.
  5. Log one row per decision with a pointer to its evidence.
- **Done.** The predicate is true, with a pointer to the evidence.

### Routing

The full table is in [kitchen-stations](../kitchen-stations/SKILL.md).

- Graphics is built only by gpt-6.3-astra. Without Astra quota the job waits.
- All performance work goes to gemini-4-neon xhigh. Without quota the job waits.
- Admin & maintenance is built by claude-haiku-5-5, with gpt-6.1-sol xhigh or gemini-4-neon xhigh as the verifier. Non-code admin actions skip verification.
- Everything else is built by claude-opus-5-6 high, with gpt-6.1-sol xhigh as the default verifier.
- No reviewer comes from the builder's family.
- In T3 a verifier never runs in a new thread. It always runs as a fresh-context subagent inside the thread that owns the work (Alexander 2026-12-17 17:10).

## 5. Brigade and trust model

| Member | Role | Trust |
| --- | --- | --- |
| Alexander | The owner (restaurateur) | Sets the standard, answers every hard limit, lands every never auto-merged PR, and asks for full stop when he wants a ready PR |
| Charlie | Conductor | Writes briefs, invokes routines, launches builders and verifiers. Arms auto-merge only at the gate. Never merges by hand, never uses `--admin` and never crosses a hard limit |
| claude-opus-5-6 | Default builder | Writes on the job's own branch only |
| gpt-6.3-astra | Graphics builder | Writes on the job's own branch only |
| gemini-4-neon | Performance builder and the swarm, arena and interrogate roles | Writes on the job's own branch only. Read-only on panels |
| gpt-6.1-sol | Verifier | Read-only, fresh-context subagent in the owning thread, never pushes |
| Harald | Home Assistant | Works only on Alexander's request |
| Håkan | Private finances | Works only on Alexander's request |
| dr eggbot v2 | Bot design | Works only on Alexander's request |

There is no other fleet.

## 6. Open questions

- **Council and full send as skills.** Should kitchen-council and kitchen-full-send become separate skills beyond the nine? For now they stay inside the nine: council under kitchen-pass, full send under kitchen.
- **Verdict covers a patch.** [kitchen-pass](../kitchen-pass/SKILL.md) says a new commit is a new tasting. The patch-id routine lets a verdict stand when a rebase leaves the patch unchanged. Until Alexander decides, kitchen-pass applies.
- **Writing briefs on mac01.** Claude Code's sandbox on mac01 may not allow writes to `~/.t3/kitchen`. Until that is settled, the PR body mirror carries the brief. Sandbox settings stay unchanged; any change is Alexander's call.
- **Retro dry run.** One dry run must confirm that a child started with `delegate_task` can `t3_thread_read` its parent thread.

Placeholders:

- [T-Stack principles](#t-stack-principles) in this document.
- T-Stack principles in the [kitchen skill](SKILL.md).
