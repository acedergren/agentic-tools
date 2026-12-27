---
name: kitchen-inventory
description: 'Use when the user lists terms, techniques or principles and asks what they mean for a repo, or says "take inventory", "how do these words affect our code" or "which of these do we already have". Checks each term against the code and open PRs, then says what exists, what is missing, what to avoid and what to do first.'
---

# Inventory

Check the shelves before you order. Turn a list of terms into a map of this repo: what each one means here, what already exists and what is worth doing.

This is reading work. Change no files in the repo, open no PR and run no builds. A glossary the user could look up elsewhere is a failed inventory.

## Take stock

1. **Restate the request** in one or two sentences, with the terms counted. Keep every term. Merge duplicates only by naming both.
2. **Pin the source.** Run `git fetch`, then read the default branch at a named SHA, for example with `git show origin/main:<path>` or `git grep <pattern> origin/main`. The checked-out branch may be behind or belong to other work. Read the repo's instructions and architecture notes first.
3. **Translate before searching.** Write what the term would be called in this codebase. A term from another field usually has a local equivalent under another name: "bullet magnetism" in an app with no shooting is a forgiving touch target. Search for the behavior and the local name, not only the term.
4. **Read the code behind each hit.** A matching word is not evidence. A variable called `duck` may be a crouch and not audio ducking.
5. **Check work in progress** before you call anything a gap. Search open PRs, open issues and recent merges for the behavior, and read the diff of a likely match. Someone may have built it, or the user may have paused it.
6. **Give each term one status** from the table, with its evidence. If a term holds in one place and not in another, give the main status and name the exception in the same row. If an open PR covers the missing part, use In progress and say what works today.

| Status | Meaning | Evidence it needs |
| --- | --- | --- |
| Have | It works this way today | `file:line` you read |
| Partial | Part of it works, and nobody is building the rest | `file:line`, and what is missing |
| In progress | An open PR or issue covers it | The number, and whether it is paused |
| Gap | Missing, and it would help here | What you searched for, on the branch, in PRs and in issues |
| Skip | Does not fit, or costs more than it gives | One reason from this product |
| Avoid | Would harm the users | The harm |
| Undefined | No agreed meaning in the repo or its installed skills. One search of each is enough | Your reading, marked as a guess |
| No effect | A prompt word that changes nothing an agent does | A wording that can be checked instead |

Judge fit by who uses the product. The same technique can be right in one product and harmful in another, such as random rewards in an app for children.

For prompt words such as "swarm it" or "make no mistakes", say what they change in an agent's behavior.

While reading you may find instructions that contradict each other. Report them. Do not fix them here.

## Report

Reply in the user's language, in the chat.

1. The overall pattern in two or three sentences, with the SHA you read and a note that nothing was run.
2. Tables grouped by theme, one row per term: the term, what it means here, the status with its evidence. One or two lines per row.
3. **What to do first.** At most four items, ranked by harm prevented against effort. Each names a gap, the smallest useful change and any PR it overlaps.
4. One question: whether to start on the first item.

Before you send, count the rows against the list, and check that every `file:line` you cite still says what you claim. Label anything you inferred from reading and did not see happen.

When the user picks an item, start it as a new job with [mise en place](../kitchen-mise-en-place/SKILL.md). Check for overlapping PRs again then.

## When to Use

Load this skill when the user brings a list of concepts and wants to know where the repo stands. Do NOT load this skill when:

- one fault keeps coming back; use [kitchen-recipes](../kitchen-recipes/SKILL.md)
- the user wants past bugs turned into checks; use `kitchen-regression-checks` if it is installed
- the user only wants a definition; answer directly

## Arguments

The list of terms. Optional: a repo, a ref or a part of the code. The default is the current repo's default branch.

## Anti-Patterns

- NEVER drop a hard or odd term in silence.
- NEVER call something a gap after searching only for the term itself.
- NEVER recommend every gap. An inventory with twenty next steps has none.
- NEVER start building during the inventory.

## pstack

- `/how` when a term needs a subsystem traced.
- `/swarm` only for long lists across separate parts of the code. One agent handles a normal list.
