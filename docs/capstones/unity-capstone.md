# Unity capstone: 2D platformer with three levels

**Phase:** 4 - Unity + C#
**Time:** 20-30 hours
**Prerequisites:** [02-unity-basics.md](../02-unity-basics.md) worked through, including its exercises.

## Why

A platformer exercises the whole Unity workflow: the editor, prefabs, physics, animation, input, scene management, UI, audio, and builds. It is also the genre where "feel" matters most, so you'll learn that tuning is real work.

## Spec

Create a new 2D (URP or Built-in) project. Free art is fine ([Kenney](https://kenney.nl/assets), Unity Asset Store free section), but every script must be yours.

### Required

- **Player controller** (C#, `Rigidbody2D`): run, jump with variable height, coyote time (can jump for ~0.1 s after leaving a ledge), jump buffering (press just before landing still jumps). Ground check with a raycast or overlap circle, not a collision flag.
- **Animation**: idle, run, jump, fall using an `Animator` with parameters set from the controller.
- **Three levels** as separate scenes, built with a **Tilemap**. Each has collectibles, at least one hazard, at least one moving platform (level 2+), and an exit.
- **Enemies**: one patrolling type (turns at edges/walls) and one that hurts on touch from the side but dies when jumped on.
- **Prefabs** for player, enemies, collectibles, moving platform, checkpoint.
- **Checkpoints** and respawn. Falling off screen respawns at the last checkpoint.
- **Game state**: a persistent manager (`DontDestroyOnLoad` or a ScriptableObject) tracking lives, score, current level.
- **UI**: main menu, in-game HUD (score, lives), pause menu, level complete, game over. Built with UI Toolkit or uGUI.
- **Audio**: music with a per-scene track, SFX for jump, collect, hurt, death. A volume slider that persists via `PlayerPrefs`.
- **Camera**: follows the player with smoothing and is confined to the level bounds (Cinemachine is allowed).
- **Build**: a WebGL or desktop build that a friend can run. Link in the README.

### Milestones

1. Player runs and jumps in an empty scene. Tune it until it feels good before doing anything else.
2. Tilemap level 1 with collectibles and an exit that loads level 2.
3. Enemies and hazards; player can die and respawn.
4. Prefabs for everything; level 2 built entirely from prefabs; moving platform.
5. Game manager, HUD, menus, pause.
6. Animation and audio.
7. Level 3, difficulty pass, camera polish.
8. Build, README, playtest.

## Checklist

- [ ] Zero `Find`/`GetComponent` calls inside `Update`.
- [ ] Physics in `FixedUpdate`, input read in `Update`.
- [ ] Changing a level does not require touching any script.
- [ ] Every prefab can be dropped into a new scene and just works.
- [ ] The jump has coyote time and buffering, and you can feel the difference when they are disabled.
- [ ] No errors or warnings in the console during a full playthrough.
- [ ] A friend finished all three levels without help; you fixed their top complaint.
- [ ] README with build link, screenshot, what you learned, what you'd improve.

## Stretch

- Wall jump or dash with an ability pickup.
- A boss in level 3.
- Save the furthest level reached.
- Controller support via the new Input System.
- A level editor mode using Tilemap at runtime.

## What you should be able to explain afterwards

- Why `Update` and `FixedUpdate` exist and which of your scripts uses which.
- How the game manager survives scene loads.
- Three things you changed to make the jump feel better and why each worked.

Next phase: [portfolio-capstone.md](portfolio-capstone.md)
