---
name: kitchen-recipes
description: 'Use when a reviewer, verifier or Alexander corrects the same mistake a second time, or when the user says "again", "same mistake" or "make this a check". Turns repeated faults into tests, types or lints.'
---

# Recipes

A fault seen twice becomes a recipe: a rule, lint, test or check. A reminder is not a recipe.

1. Run `/correct`.
2. Fix at the highest level that works: architecture first, then types, then a lint whose error names the fix, then a test, docs last.
3. Prove the new check fails on the real past mistake before you keep it.
4. Ship the check in its own PR through [the pass](../kitchen-pass/SKILL.md). That PR deletes the text the check replaces.

## When to Use

Load this skill when a correction repeats. Do NOT load this skill when a fault appears for the first time; fix it in place.

## Arguments

None. The repeated fault comes from the thread or PR review.

## Anti-Patterns

- NEVER answer a repeated fault with a comment or prose rule; encode it as a check.

## pstack

- `/correct` finds the fault classes and picks the level.
- `/principle-encode-lessons-in-structure` for why text alone does not count.
