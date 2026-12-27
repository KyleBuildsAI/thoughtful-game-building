![Thoughtful Game Building. An engineer faces a sealed airlock.](media/cover.png)

**A game design skill for Claude and Codex.** Turn a vague problem like "the combat feels flat" into one change you can play, adjust, and compare.

[**Download the skill (ZIP)**](https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/thoughtful-game-building-skill.zip) &nbsp; / &nbsp; [Install](#install) &nbsp; / &nbsp; [Download the 28-second video](https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Thoughtful-Game-Building.mp4)

## Four seconds at the airlock

https://github.com/user-attachments/assets/df8cead8-f518-4864-9c8d-0c1d0853844b

Your scanner runs on one battery. You can use it to open the door instantly, or hold the override for four seconds and keep the scanner for the dark on the other side.

The machine behind you reaches the door in 3.6 seconds. How much choice do you really have?

[**Download the playable example**](https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Airlock.html) and open it in a browser. Set **Time until contact** to 4.5 seconds and try again. The door hasn't changed. Now you have half a second to decide whether to risk it.

## Install

**Claude** &nbsp; [Download the ZIP](https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/thoughtful-game-building-skill.zip) and leave it zipped. Open [Plugins](https://claude.ai/plugins), choose **Add > Upload plugin**, and select the file. If you see **Customize** instead, use [Claude's alternate steps](https://support.claude.com/en/articles/12512180-use-skills-in-claude).

**Codex** &nbsp; Paste this into a Codex chat.

```text
$skill-installer Install this skill from https://github.com/KyleBuildsAI/thoughtful-game-building/tree/main/skills/thoughtful-game-building-skill
```

Or unzip the same download and put the folder containing `SKILL.md` in [your Codex skills folder](https://learn.chatgpt.com/docs/build-skills) at `~/.agents/skills/`. Start a new chat.

## Try it on your game

> Use Thoughtful Game Building. Players keep winning my arena by standing in one doorway. Show me why. Give me two layouts to compare before changing the level.

> Use Thoughtful Game Building. My shotgun feels weak. Keep the damage the same. Let me compare the kick, the sound, and how the target reacts, one change at a time.

> Use Thoughtful Game Building. I want a puzzle that takes about five minutes. Let me play a rough version without telling me the solution.

The skill walks through the player's goal, repeated actions, level layout, controls, sound, and playtesting. It asks the assistant to preserve your settings and map edits, and to say what it couldn't test. You decide what feels right.

[Read the full skill](skills/thoughtful-game-building-skill/SKILL.md) or [inspect the example](demo/). It works independently. [Finish Line](https://github.com/KyleBuildsAI/finish-line) is optional.
