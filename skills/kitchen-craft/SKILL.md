---
name: kitchen-craft
description: 'Use when creating, refining, assessing or recommending graphics, animation or interactive scenes in Kitchen, or when asked to "render test frames" or "make it look real". Compare against real references, iterate on visible flaws and obtain fresh expert critique before delivery.'
---

# Kitchen craft

## When to Use

Use throughout visual production. Aim for work that would impress a practitioner who knows the subject. Preserve the intended style. Even a stylized character needs convincing weight, contact and timing.

## Arguments

Work from the brief, supplied assets, target viewing conditions and project limits. Make open creative calls yourself and record the important choices and alternatives. If the user is away, carry a reversible choice through the full pass. Keep any reserved approval pending.

## Establish a baseline

Look before you judge. This also applies when the job is only a review, a ranking or advice. Open pictures of the current game before naming what is missing or what to fix first. Search for existing captures in the repo, delivery and scratch folders and other threads before you wait for render time. State the date or version of each picture. Code shows which techniques exist, not how the result looks. If no picture can be found, call the list a code inventory and do not rank it.

Before you recommend a technique, name what it needs from the asset and check that in the real files. Examples are vertex spacing for baked shading, UVs for texture maps, something to reflect for metal, and how each target renderer applies the effect. Support in the engine or an existing tool is not evidence that it will work here. Do not call a change cheap or nearly free until this check is done. Mark anything unchecked as a guess.

Study real examples before building. Find views at comparable scale, angle and lighting, plus footage of the action at a known speed when motion matters. Identify specific cues to match, such as when a heel lifts or how far a wake trails a moving body. Keep references available for side-by-side inspection.

Get a rough version working end to end, including the actual camera, playback or playable interaction and export path. Save repeatable views, timestamps and input sequences. Use quick previews in Blender, the target engine or a suitable renderer. Reserve time for a sharp final render and corrections after export.

## Spend most of the work looking and improving

Render test frames before showing the work. Inspect the whole composition at delivery size, then zoom into the subject, edges and background. Compare each against references under matched conditions. Note every visible mismatch by frame and location. Apply the relevant checks below.

- **Movement.** Watch at normal speed and in slow motion. Step through adjacent frames, turns, stops and loop seams. Look for flicker, pops, identical strides, stiff knees and a rigid or bouncing torso. Track a planted foot against a fixed point on the ground through stance. Check that hips shift over the supporting leg and that the upper body responds to momentum.
- **Contact.** Inspect takeoff, impact, compression and recovery. Check for floating objects, missing contact shadows, sinking feet and cloth passing through armor at extreme poses or between keyframes.
- **Materials and light.** Move the camera or light to expose plastic highlights, uniform roughness and flat lighting. Compare shadow direction, softness, scale and reflected light. Inspect distant trees, repeated silhouettes, tiling and geometry that breaks down in motion.
- **Water.** Check the waterline, displacement, reflections and the timing, direction and decay of ripples, splashes and wakes. Watch what happens as objects enter, stop and leave.
- **Interaction.** Play the actual build with the intended controls. Follow a typical user journey, then interrupt, reverse, retry and move the camera close to awkward edges. Check feedback, transitions and recovery from unexpected input.

Fix the most distracting flaw first. Rerender the same view or sequence and compare before and after. Check neighboring frames and another angle for regressions. If repeated adjustments stall, rebuild the offending part from the reference. Repeat until no visible mismatch remains or a concrete limit prevents further progress.

## Treat apparent completion as the first draft

Request a fresh expert subagent through [kitchen-stations](../kitchen-stations/SKILL.md). Give the reviewer the brief, references, representative frames, adjacent sequences and playable evidence, without your conclusions. Ask for the strongest remaining signs of artificiality, ranked by impact with exact locations and observable evidence. Verify each finding against the artifact.

Take another full inspection and correction pass even if the reviewer found little. If independent review is unavailable, still complete the second pass and disclose the gap.

## Final inspection

Render at delivery resolution and quality. Open the exported result and repeat the applicable checks, including full-speed playback, slow motion and interaction in the delivered build. Look for export-only defects such as compression shimmer, color shifts or dropped frames. Correct and recheck any affected output before sharing.

Deliver the inspected result with a short account of what still looks weak, what could not be checked and any outstanding approvals. Identify the affected shot, frame or interaction so the user can judge it.

## Anti-Patterns

Avoid presenting rough previews as finished work, hiding flaws with a flattering camera angle or letting a score substitute for inspecting the final output. Respect the project's review limits and distinguish a self-check from independent critique.
