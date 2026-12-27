<p align="center">
  <a href="https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/thoughtful-game-building-skill.zip"><strong>Download the skill (ZIP)</strong></a> &nbsp; / &nbsp;
  <a href="#install">Install in Claude or Codex</a> &nbsp; / &nbsp;
  <a href="https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Playable-Examples.zip">Play the examples (ZIP)</a> &nbsp; / &nbsp;
  <a href="https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Thoughtful-Game-Building.mp4">Download the video</a>
</p>

![Thoughtful Game Building. An engineer faces a sealed airlock.](media/cover.png)

## What does this skill do?

**Thoughtful Game Building gives Claude and Codex a process for designing a game around what the player does.** The download is a single [instruction file](skills/thoughtful-game-building-skill/SKILL.md). You bring the idea or an existing game. The assistant uses the instructions to help you work out what to build, make a small playable version, and improve it with you.

**Starting from scratch?** Say you want a rooftop chase. What makes the player hesitate at the edge? A safer route costs time. A shortcut means risking a jump. Try that choice across two rooftops before you build the city.

**Already have a build?** Describe the moment that feels wrong. With access to your project, the assistant can trace what happens and give you two versions to compare. It can check whether a jump is possible. **You decide whether it feels fair.**

## Try three playable examples

[Download all three games](https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Playable-Examples.zip), extract the ZIP, and open any HTML file in a browser. Each example lets you compare two versions, tune one setting, and play it yourself.

| What you tell the assistant | What it can help you test |
| --- | --- |
| [Roofline](https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Roofline.html) · 2D platformer<br>"I pressed jump. Why did I fall?" | Replay the same jump twice. On the second run, let the game accept a press up to a tenth of a second after you leave the ledge. Keep the gap and jump height the same. |
| [Impact](https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Impact.html) · 2D shooter<br>"My shots feel weak." | Keep the damage the same. Try a version where the target recoils when it's hit. |
| [Last Light](https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Last-Light.html) · 3D racing<br>"Everyone misses this turn." | Keep the car speed and road layout. Put a warning before the bend and watch when drivers start to steer. |

The replays use scripted controls. Last Light needs a browser with WebGL 2.

## Four seconds at the airlock

Watch what happens when the only battery that powers your scanner can also open a door. The first version gives you two buttons, but only one way to survive.

https://github.com/user-attachments/assets/df8cead8-f518-4864-9c8d-0c1d0853844b

<p align="center">
  <a href="https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/thoughtful-game-building-skill.zip"><strong>Download the skill (ZIP)</strong></a> &nbsp; / &nbsp;
  <a href="#install">Install in Claude or Codex</a> &nbsp; / &nbsp;
  <a href="https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Playable-Examples.zip">Play the examples (ZIP)</a> &nbsp; / &nbsp;
  <a href="https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Thoughtful-Game-Building.mp4">Download the video</a>
</p>

[Download Airlock](https://github.com/KyleBuildsAI/thoughtful-game-building/releases/latest/download/Airlock.html) and open the file in your browser. Hold the override for four seconds to keep the scanner, or use its battery to escape immediately. At 3.6 seconds the machine catches you before the override finishes. Change **Time until contact** to 4.5 seconds and play again. Now either approach can work.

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

The skill works on its own. [Finish Line](https://github.com/KyleBuildsAI/finish-line) is optional. [Read the design and playtesting guide](skills/thoughtful-game-building-skill/SKILL.md) or [inspect the Airlock example](demo/).
