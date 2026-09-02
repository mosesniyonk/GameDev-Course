# Foundations capstone: Text adventure engine

**Phase:** 1 - Foundations
**Time:** 4-6 hours
**Tools:** JavaScript in the browser console or Node.js. No canvas, no graphics.

## Why

Before drawing anything, you need to be comfortable with objects, arrays, functions, loops and a game loop that isn't tied to a frame rate. A text adventure is the smallest complete game: it has state, input, rules and a win condition, and nothing else to hide behind.

## Spec

Build a data-driven text adventure. "Data-driven" means the rooms and items live in a data structure, and the engine code never mentions a specific room.

### Required

- A `rooms` object with at least 8 rooms. Each room has a `description`, `exits` (a map of direction -> room id), and `items` (array).
- At least 4 items. At least one item unlocks something (a door, a chest, an exit that is otherwise blocked).
- Commands: `look`, `go <direction>`, `take <item>`, `drop <item>`, `inventory`, `use <item>`, `help`, `quit`.
- A parser that ignores case and extra spaces, and gives a helpful message for unknown commands.
- A win condition (reach a room, or use an item in the right place) and a "You win!" message with the number of moves taken.
- The game runs in a loop until the player wins or quits. In Node use `readline`; in the browser use `prompt()` or an `<input>`.

### Milestones

1. Print the starting room description. `go` moves between rooms.
2. `take`/`drop`/`inventory` work and items persist in rooms when dropped.
3. `use` and locked exits. Win condition.
4. Parser hardening: `GO   north`, `take lamp` when there's no lamp, `go` with no direction.
5. Move counter, `help`, and a title screen.

## Checklist

- [ ] Adding a new room means editing only the data, not the engine code.
- [ ] Every command has an error message for misuse.
- [ ] You cannot get into a state where the game is unwinnable without being told so.
- [ ] There's a `README.md` with how to run it and a map (ASCII is fine).
- [ ] Code is split into at least: data, parser, game loop.

## Stretch

- Save/load to a JSON file or `localStorage`.
- A `talk` command with NPCs that have dialogue trees.
- Rooms with simple state (`lit`/`dark`) that changes what `look` prints.

## What you should be able to explain afterwards

- Why the engine should not know about specific rooms.
- The difference between the game state and the code that changes it.
- How your loop differs from `requestAnimationFrame` and why that's fine here.

Next phase: [01-html5-basics.md](../01-html5-basics.md)
