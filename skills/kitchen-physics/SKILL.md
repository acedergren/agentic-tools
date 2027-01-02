---
name: kitchen-physics
description: 'Use when tuning game feel, contact timing, weight or collision feedback in Kitchen, especially when "hits feel like air" or "landings feel floaty". Play first and compare matched impacts with sound off.'
---

# Kitchen physics

## When to Use

Use for the physical feel of a game, from a fingertip tapping a switch to a vehicle hitting a wall. Preserve the art direction, assets and gameplay rules unless the brief explicitly changes them. For a simulation bug, establish the intended physical outcome before tuning feedback.

## Arguments

Use the playable build, intended controls, target devices and existing accessibility settings. Choose a repeatable route if none is supplied. Keep test saves isolated. If play or capture is unavailable, state the gap and keep any implementation claims separate from observed results.

## Play before editing

Play a normal session first. List every contact you encounter, including misses, blocked blows, crashes, takeoffs, landings, pickups, pushes, drags, slides, throws, catches and transitions between surfaces. Mark untested interactions. For each, record what touched what, where, relative direction and speed, the accepted outcome, what the player saw, heard and felt, and what was missing.

Record a baseline for each distinct response. Save the input sequence, starting state, camera, seed where available and capture timing. Include a light touch, a hard impact and a near miss. Keep the originals for comparison.

## Build the reaction around contact

Use the game's accepted event as the source of truth. Trace the simulation tick, first presented contact frame and first visible response separately. Start the reaction on that contact frame. Inspect the preceding frame for premature feedback and the next for lag. Check audio onset against the recorded mix. Report uncertainty if the capture cannot resolve a frame.

Derive direction from the blow and contact normal. Use relative closing speed, effective mass and material to grade the response within the game's existing range. A glancing scrape carries along the surface. A heavy head-on blow compresses across it. Use existing impact data where available. Keep cosmetic randomness separate from gameplay randomness.

- **Strike or crash.** Briefly hold both participants' displayed poses at contact, longer for bigger hits. Compress the struck shape around the contact point, then release into directional recoil and a short recovery. Keep the contact anchored. Preserve hitboxes, input windows, timers and simulation time.
- **Breakage.** When the rules already allow a break, follow compression with fragments driven away from the blow. Carry through momentum, vary spin, bounce against the actual surface, lose energy and settle on the ground. Keep resting pieces visible within the scene budget. They must never block movement or trigger another hit. For intact objects, show resistance and recovery.
- **Movement.** Distinguish push-off, flight, touchdown and weight transfer. Match landing compression to approach speed and surface give. Keep planted feet fixed while the body absorbs the load. Preserve jump height, travel, traction and control.
- **Sustained contact.** Separate entry, sustained pressure and release. Let friction, rolling, scraping or water drag follow relative motion. Stop feedback at separation. A resting overlap must not replay the initial impact every tick.
- **Pickups and controls.** Mark acceptance at the hand, cursor or collection point. Keep pickup, rejection, block and miss distinct. Never imply success before the game commits it.

## Coordinate the senses

Kick the camera briefly along the projected impact direction and damp it quickly. Keep aim, framing and the horizon stable. Cap overlapping impulses. Respect reduced motion and shake settings. The local reaction must carry the hit on its own.

Give each contact type a recognizable sound based on the two materials and force. Align the attack with contact, then let resonance, debris or a scrape decay naturally. Vary samples or pitch subtly across repeats. Check rapid hits for clipping, masking and duplication. Where supported and enabled, match haptic onset, strength and release to the same event. Verify vibration on hardware or mark it untested.

## Compare and refine

Replay the identical encounter before and after. Align recordings on contact, step through both frame by frame from approach through recovery, then play at normal speed and in slow motion. Mute audio and disable vibration. Can you tell what connected, from which direction, how hard, and whether it broke, resisted or missed? Repeat with camera motion disabled. Restore the full mix and check synchronization.

Compare gameplay outcomes with the baseline, including health, score, inventory, positions, collision results and when control returns. Revert any unintended change. Fix the weakest cue, repeat the capture and keep only demonstrated improvements.

## Ten more rounds, just on the hits

When the first pass feels done, run ten additional hands-on rounds focused solely on impacts. Each round needs a replay, an observation and a decision to keep, adjust or revert. Recheck any adjustment against the same baseline. Use the closest relevant impact where a scenario is absent.

1. Find the first frame of contact and check both participants.
2. Contrast a light tap with the hardest legal blow.
3. Reverse direction and test an off-center or glancing hit.
4. Compare soft, rigid, light and heavy targets.
5. Inspect hit-stop, compression, recoil and return of control.
6. Follow the aftermath through bounce, settling or recovery.
7. Contrast a clean hit with a miss, block or rejected contact.
8. Chain rapid and simultaneous hits. Check for doubled events and accumulated shake.
9. Replay at different supported frame rates or presentation cadences. Check for lost or delayed cues.
10. Judge the matched clips muted with shake and haptics off, then play the final build with normal settings.

Report the before-and-after evidence, observed timing, rule checks, completed rounds and remaining weak or untested cases. Count only rounds actually played.

## Anti-Patterns

Avoid global pauses, stronger damage, extra knockback, camera noise or louder audio as substitutes for contact. Never turn an ordinary interaction into destruction for spectacle or claim playtest results from code inspection.
