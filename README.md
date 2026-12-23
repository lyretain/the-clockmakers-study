# The Clockmaker’s Study

A point-and-click escape-room puzzle game: 5 rooms, 14 locks, 3 endings. Explore the study, the workshop, the gear chamber, the cellar and the attic; gather clues, combine items and work out the clockmaker's disappearance date to escape.

Open `game/index.html` in desktop Chrome. Everything runs offline. Escape by opening the desk drawer, the safe and the study door — or find the cellar hatch, or finish the clockmaker's pocket watch.

Hover to find objects and click to examine them. Select an inventory item and click its destination. Use × to leave a close-up. Click the numbered stops on the safe and pull the handle. On the keypad, use ⌫ to erase and ↵ to confirm. Hint highlights one useful object, up to three times. The timer and synthesized sound start on your first interaction.

Tab cycles through targets and Enter activates one. Escape returns to the room. The dial and keypad accept number keys.

## Entry layout

- `game/index.html` contains the room, puzzles, canvas artwork and Web Audio.
- `screenshots/` holds four 1280×720 Chromium JPEGs in cover order.
- `main.ts` copies both folders and builds `dossier.json` using the unchanged `vendor/makefun-game.ts`.
- `LICENSE` contains the MITNC-1.0 license (MIT + NO CLAUDE). The kit created `.makefun/freshness.json`.

From the repository root with Node 24, run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` to package locally. The default output location is `/output`. Packaging performs no submission.
