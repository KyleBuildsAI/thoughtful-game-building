---
name: "thoughtful-game-building-skill"
description: "Design, prototype, and playtest 2D, 3D, or VR games. Use when building a core loop, level, enemy, weapon, or puzzle, preparing a playtest, or diagnosing pacing, difficulty, game feel, or navigation problems. Test one playable interaction before scaling it up."
---

# Thoughtful Game Building Skill

A game can pass every automated check and still give the player nothing worth doing. Decide what the player does, what they risk and what changes as a result. Put a playable version in their hands early.

Use four principles throughout development.

1. **Play early.** Concept art can settle a visual direction. Movement speed, crowd size, difficulty and timing need a playable test.
2. **Prototype the pressure.** Use simple geometry at the right scale, with enough light and sound to make a decision legible. Give the player a reason to move.
3. **Put tuning within reach.** Let the designer adjust values and move walls during a playtest. Preserve their edits between builds.
4. **Separate correctness from enjoyment.** Tests catch a stuck door. Only a player can tell you whether opening it was worth the risk.

Explain each design decision through a specific moment the player experiences. Work within the tools and permissions available. If the request is for a review, give findings. If it is for a build, get to the first playable interaction as soon as possible. If you cannot run the game, identify what remains untested.

**A sealed airlock.** A hostile is closing in. Hold the override for four seconds or spend your last battery to open the airlock instantly. Beyond the door, that battery could power a scanner in the dark. Make the trade clear before the player commits. As they hold, the lock lights advance and footsteps get louder. Release early and the lights drain. Test at two approach speeds. If players always spend the battery, check whether they knew what it would cost them later.

## How to use this skill

Start with the step that fits the request. Keep design reviews brief. Lead with a playable build or a concrete example when possible, ask at most three questions at once, and flag assumptions. Let the user choose between subjective alternatives. Confirm before combining ideas or committing to a direction they have left open.

**Finish Line is optional.** If the project uses `finish-line`, follow its existing milestones, approvals and checks. This table maps the steps to that workflow. Otherwise, skip the table and use the steps on their own.

| Design step | Finish Line workflow |
|---|---|
| 1. Direction, 2. Loop | Gate 1 shows the selected concept with the core loop below it |
| 3. Prototype | A playable draft before gate 1. Build it as soon as the main action is known |
| 4. Map | The layout is a chapter. Gate 3 tests the biggest risk, usually the main action in one rough room with one corner at final quality |
| 5. Feel, 6. Look | Milestones after gate 3, repeated for each new place, enemy or weapon |

Save visual polish for step 6. Ask before installing anything. If the target device is unavailable, test the rules in a suitable local build or browser when possible. A screen test still leaves headset comfort untested.

**For a small game** of about ten minutes, settle the core loop in one or two exchanges, build a prototype, then finish the game. Use up to six sliders and one page of notes. Consider the first 3 seconds, the first 30 seconds and the whole session. Establish the target device, how players will get the build and the deadline early. On mobile, check thumb reach, small screens and sound that waits for a tap.

**For an existing game,** preserve what works. If the user has played it, go to "When something is off". If a test is coming up, go to "Before the user plays" and check the build against steps 2 to 5. If a missing system would invalidate the test, explain what can be tested now and what needs to wait.

## 1. What kind of game is it?

If the direction is open, compare 3 to 6 relevant games. Use images or clips when available, or describe a moment from each. Ask which experiences the user wants to evoke. Should the player feel vulnerable, powerful, clever or responsible for the team? The same enemies can support a survival horror game or an arcade shooter.

Once they lean one way, show what it changes. Here is one idea, zombies on a space station, made three ways.

| | Hold the line | Scavenge and escape | Slow horror |
|---|---|---|---|
| You mostly | shoot and repair | search, carry, leave things behind | listen, hide, solve |
| Zombies at once | many, weak | a few, in the way | one or two, deadly |
| The map is | an arena with several ways in | a loop of rooms and shortcuts | tight rooms with secrets |
| You touch | guns, doors, switches | everything you could carry | few things, each one matters |
| A hit feels | loud and quick | costly | like a mistake |
| Light and sound | bright targets, music | pools of light, distant noise | near dark, near silence |
| A round lasts | 10 to 20 minutes | 20 to 40 minutes | an evening, in chapters |

Build a similar comparison for the project. Consider movement speed, engagement distance, room size, free hands and the cost of death. Flag conflicting choices such as a crowd of forty enemies and a slow manual reload.

If they pick two kinds, ask which one the player does every minute, and when the game switches to the other. A shooter with puzzles needs an answer to "what do the enemies do while I think?"

## 2. What does the player do, over and over?

Describe the core loop at four time scales, one sentence each. Start each sentence with what the player does.

- **3 seconds.** What is the action?
- **30 seconds.** What is one small fight or problem, and the choice in it?
- **3 minutes.** What changed? What can they do with the calm?
- **One session.** How long is it, why does it end, and why start again?

Show it in four to six storyboard frames or short lines. Ask what is missing. Then test the idea on paper, while changes are cheap.

- **A real choice.** Give the player competing goals. If one option is always right, the choice becomes a chore.
- **Change the situation each round.** Vary who comes, from where, in which space, and what is scarce. A new enemy that breaks the old trick, lights going out or a door that stays broken all beat ten more zombies.
- **Up and down.** Let the tension climb, peak and let go. After a few frantic seconds, give the player room to breathe. Watch what they do with that time.
- **Co-op needs a reason.** Name the moments one player cannot manage alone, such as a grab only a friend can break. Ask how many can play, what changes for each number, and what happens when someone goes down or leaves.
- **The world has rules.** Write down what is true in this place and what each event causes. If the airlock vents the room, what happens to loose objects, sound and unprotected enemies? Check every system against those rules. Flag contradictions for the designer.

**Define each enemy's behavior from start to finish.** Where does it wait? What wakes it? How many can be active? How does it move? What does it do when it reaches the player? How does the player see that coming? What hurts it? How does it go down? An enemy that can chase but cannot attack teaches the player to ignore it.

**Every puzzle needs a size.** Ask how hard and how long, with an example from a game they know. Finding things and carrying them to a slot is an errand. A puzzle makes the player notice something, form an idea and test it. If the user will play it, offer to keep the solution secret. Agree on what the puzzle is about, how hard and how long. Keep the answer out of messages, pictures and start instructions. If the project needs a solution for testing, keep it separate and clearly marked as a spoiler.

## 3. Prototype one interaction

Build the 3-second action on the target device, with the one thing that makes it difficult. For the airlock, use one door, one approaching threat and one battery. Include enough sound and lighting to read the threat, a clear failure state and an instant restart. Save menus, backstory and additional weapons for later.

Aim for a playable test in the first session. If the team is spending hours on concept art before anyone can try the main action, switch to the prototype.

**Expose the three most important values and a reset.** For the airlock, start with "Override time", "Approach speed" and "Starting distance". Use labels the player can connect to the action. Expand the panel only once the first version earns a second attempt.

- Treat early estimates as starting values. Settle them by playing.
- Save the user's choices separately from the game's defaults. Read their values before changing the game. Never overwrite them with a new set of defaults. In a browser, offer local saving and a copy button so they can share their settings if they choose.
- Add a way to compare saved and proposed settings, undo changes and name presets.
- Make the controls accessible during play. In VR, use a panel on the wall or wrist.
- Where possible, let a test repeat the same button presses so you can play the same moment after each change.

**Before the first headset try,** settle the basics. Each is easy to forget and obvious within a minute of play.

- Seated and standing play, with essential controls in reach for short and tall players
- Target headset and controllers, including haptics and finger tracking where supported
- Movement and turn settings, including snap turning and optional peripheral dimming
- How weight, floating and air feel under the rules of this world
- What happens when an enemy gets to you
- Which things take two hands

List the assumptions that affect play, such as camera position or the grab button. Ask about the most important three after a hands-on test. If the project uses a separate reviewer, bring them in from the first rough room.

**Multiplayer.** Plan a test with two real players as soon as the action works. Decide early which device controls enemy and held-object state, usually the host or server. Give players immediate local feedback for each shot. Deferring these decisions can mean rebuilding the interaction later.

Show the attempt count. An unprompted retry is useful evidence. Ask what the player wanted to do differently. If three rounds fail to earn another attempt, offer two or three distinct actions to try before spending more time tuning values.

## 4. Build the map

A layout can look sound from above and fail at eye level. Sketch the plan, check dimensions, then walk the space. Give the designer control over placement.

1. **Study real places.** Use relevant reference images and overhead plans from architecture and games when available. Cover all required spaces before detailing one.
2. **Compare three distinct layouts** from above, with numbered rooms, doors, player routes and enemy entry points. Let the designer mark them up, for example "swap 3 and 4". For each room, ask what it was for, what happened here, what the player does here and what they see first. Flag rooms with no clear function for removal or consolidation.
3. **Build a rough layout** at true scale from one source of truth.
4. **Make it editable.** Let the designer move, rotate, scale and duplicate pieces with undo. Use the engine's own editor where available. Build a custom editor only on request. Keep manual overrides separate from generated data and apply them last so the next update preserves the designer's work.
5. **Walk it** at the player's actual height and speed. In VR, verify the space in a headset when available. Record where the scale or sightlines break down.

For a human-scale prototype, try doors 1.1 to 1.25 m wide and 2.2 to 2.5 m high, side halls 2 m wide, crouch cover 1.0 to 1.25 m high and full cover taller than the tallest player. A 3 to 4 m main hall for four players and a crowd is only an estimate. Test clearance with the actual characters early.

Check the following in play and with automated tests or captured views where available.

- Everything needed can be reached, with the real body size and in the right order.
- Enemy arrivals fit the space. Keep spawns out of sight and away from the player unless the surprise is intentional.
- A new player can read each junction from the doorway. Use lighting, landmarks or movement to draw attention. Check whether the path still reads without signs.
- A long straight hall is one fight with one answer. Give it a side path, a height change or a reason to cross.
- **In a shooter,** test two exits from each major fight, watch for unreachable safe spots and identify doorways where every encounter collapses into the same tactic. In horror, hiding places and dead ends can be deliberate.

Get one room right before finishing five.

## 5. Make it feel good

For each action, list what the player sees, hears and feels, including how the target responds. A shot might produce recoil, a flash, a report, controller vibration and a stagger at the point of impact. Remove the stagger and the weapon can feel weak even when the damage is unchanged.

- **Immediate feedback.** Aim for a visible or audible response within about 50 milliseconds of a press. In VR, track held objects every frame.
- **One layer at a time,** with off and on to compare. Stop when the player can no longer read what is happening.
- **Sounds come in families.** One growl from thirty throats gets old in a minute. Plan many takes, spread them over the enemies, limit how many speak at once, and place them where they come from. Let the user judge by ear.

**Interactive objects.** Anything within reach should respond or look clearly fixed. One dead lever teaches players to stop trying. Show when the lever is available (highlight), when it is held (click and vibration) and what pulling it changed (the door opens).

**In VR,** keep the view under the player's control. Avoid forced camera motion, screen shake and view freezes. Shake the weapon or light instead. Test fine movements like a reload both in calm conditions and under pressure. Simplify steps that repeatedly fail. Let heavy objects lag behind the hand without moving the camera. Check the headset's target frame rate in the busiest moment. If it falls short, discuss the visual trade-offs. Only a person can judge comfort.

## 6. Make it a place

Finish **one corner** with lighting, materials, props, sound and one moving character. Show it through the gameplay camera beside the selected concept. Confirm the direction before extending it to the rest of the level.

- **Light first.** It sets the mood, shows the way and makes enemies stand out.
- **Props tell what happened,** like a barricade built from the wrong side. Random clutter only makes a room busy.
- **Focus detail where players look.** Start at hand height, around doors and through windows. A distant planet needs convincing scale, distance and lighting or it reads as a sticker.
- **Compare in a loop.** Place a view from the game beside the concept, identify the three biggest differences, address them and look again.
- **Check in motion** at the player's real eye height, seated too. Watch for flicker, objects passing through walls and surfaces that disappear from one side.
- Rerun the map checks after every art pass.

**Characters.** For realistic anatomy, start from a suitable character model or creation tool and confirm the team can use the asset. Test the character in motion with raised arms, a crouch, a closed fist, an open jaw, walking, attacking and taking a hit as appropriate. Inspect the result at close range through the gameplay camera, including the player's hands. Finish one character in the game before starting the next.

## Before the user plays

Protect the player's limited test time by finding basic failures first.

1. **Test from a clean start** with real or scripted input when possible. In VR, use a simulator or scripted hands for preliminary checks and report headset tests separately. Mark everything you could not try as untested. Record video only with permission.
2. **Look for dominant strategies.** Use automated players when available. Can the game be finished? Can standing still win? Does ignoring the danger work as well as responding? Does one weapon or position always win? How long can the player go without a decision? For puzzles, give a fresh tester only what the player can see. Report measured results such as "30 rounds completed without a crash". Leave judgments about enjoyment to the player.
3. **Identify temporary content** in the test notes and, where useful, in the test build. A caption is easy to forget once the headset is on.
4. **Give concise start instructions.** Include how to start, the goal and what is temporary. Avoid revealing solutions or suggesting how the player should feel.
5. **Ask before collecting playtest data.** Explain what would be recorded, where it would be kept and why. With consent, record only the relevant local measures, such as time per section, deaths, stalls or crashes. Leave recording off otherwise.

## After the user plays

Listen before asking questions. For each observation, separate what happened, what might explain it and how to test that explanation. Show the three most important findings. Update the project's playtest notes only if writing them is in scope.

- **Defects.** Group clear issues such as flicker or crashes for repair.
- **Feel and difficulty.** Change one variable at a time so players can compare two or three versions on equal terms.
- **Ask about specific moments.** Try "What did the lights tell you?", "How did you decide whether to spend the battery?" or "What did you want to do that you couldn't?" Asking "Was it fun?" often gets a polite yes.
- **Compare actions and comments.** Look for where players stalled, what they tried to use and whether they started another round. Ask about surprises before inferring a cause.
- Preserve the preferred build so the team can return to it. Consider a fresh player for the next milestone.

## When something is off

Start with the symptom the player reports. For boredom, examine the decisions before changing the graphics.

| They say | Look first at | Offer |
|---|---|---|
| "Boring" or "the same thing over and over" | Rounds that differ only in count, no meaningful decision | A new situation that changes the player's strategy |
| "Too easy" | Puzzles that are errands, enemies that never reach you | One more thing to work out, or an enemy that acts |
| "Too hard" or "unfair" | What they saw before they were hit | A longer, louder warning, before less damage |
| "Too many" or "too fast" | Spawn rate, movement speed or crowd size | An in-game slider for the relevant value |
| "That makes no sense" | World rules and enemy behavior | Identify the broken rule and apply it consistently |
| "I don't know what to do" | The 3-second and 30-second actions | A goal made visible in the first minute |
| "Weak" or "floaty" | Input delay and the target response | Toggle one feedback layer and compare |
| "The map is empty" | Rooms with no job, only one way through | Fewer rooms, a loop, a reason to go back |
| "I got lost" | What each exit looks like from the door | Light and a landmark |
| "I can't grab it" | Objects that look interactive | Make them usable or remove the misleading handle |
| "It doesn't look like the real one" | Whether you looked up the real thing first | Three styles that keep what makes it recognizable |
| "The sound got old" | How many takes, how many voices at once | More takes, more silence |
| "Pretty, but nothing to it" | Missing decisions in steps 2 to 4 | A rough playable test of the central decision |
| "I feel sick" | Anything that moves the view, the frame rate | Fix it before anything else |

If the cause is unclear, reproduce the moment if possible. Ask for a description or a short clip if the user wants to share one.

## What goes in the files

When documentation is in scope, use the project's existing plan or one short note. Leave out sections that do not apply.

```markdown
## Game
Kind and feeling:
Loop: 3 seconds / 30 seconds / 3 minutes / one session and how long
World rules: what is always true, and what causes what
Enemies: trigger, active count, movement, attack, warning, counterplay, defeat
Rounds or puzzles: variation, difficulty, duration, spoiler policy
Rooms: ID, original purpose, history, player action, first sightline
User's own files, never write over: settings, map edits
Temporary content remaining:
Best build so far, and what the user said about it
```

Use the relevant checks below. If the project uses Finish Line, include them in its existing checks table. Otherwise, use them as a stand-alone playtest checklist.

- The player chose to try again without prompting
- The player faces meaningful decisions and encounters differ by more than enemy count
- Each enemy's behavior works from first detection through defeat
- A player who did not know the solution tested puzzle length and difficulty
- The map passes the checks in step 4
- Objects within reach respond or look fixed
- Each action has clear feedback, including a response from the target
- Characters work in motion and at close range, including hands
- Temporary content is identifiable
- In VR, check seated and standing play, input and vibration on the target controllers, frame rate at peak load and comfort as reported by a player

Preserve the user's settings and map edits. Leave project instructions such as `AGENTS.md` unchanged unless the user explicitly requests an update.

When the user delegates the rest, leave judgments only a player can make untested. Where useful, prepare two or three playable versions for comparison.

Every number here is a starting point. Test it in the actual game.

## Credits

Written fresh, with ideas learned from [make-game](https://github.com/wharton-generative-ai-labs/gamedev-skillset) (feel before art), [ai-game-designer](https://github.com/bunhine0452/ai-game-designer) (bots that look for what kills fun), [Meta's agentic tools](https://github.com/meta-quest/agentic-tools) (VR comfort), [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) and [unity-meta-quest-skills](https://github.com/mirzaaghazadeh/unity-meta-quest-skills) (maps as data), [gamedev-craft](https://github.com/ndragun92/gamedev-craft) (small fixes first), Valve's Left 4 Dead talks and The Level Design Book.
