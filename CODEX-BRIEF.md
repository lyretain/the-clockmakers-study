# make.fun bounty: Make the best escape room game (best-escape-room-game-20261221-1600)

Build the entry from scratch in this directory (`/home/hatch/workspace/makefun-escape-room`), in THIS codex session. The competition opened 2026-12-21 16:00 UTC (2026-12-22 00:00 Beijing) and ends 2026-12-22 16:00 UTC (2026-12-23 00:00 Beijing). Free entry, no fee. Do NOT submit, do NOT register, do NOT pay anything — I handle submission afterwards.

The kit is already downloaded and verified in `kit/` (tarball sha256 a910a96cca2dbfd8f32ad01533fd0be605d6e340dee538cb86abff46ce90bde8). Read `kit/*/RULES.txt` first and follow its screenshot caps and submission rules exactly.

## Order matters — run kit init FIRST, before writing any game code
1. Run FIRST: `node /home/hatch/workspace/makefun-escape-room/kit/best-escape-room-game-20261221-1600-kit/cli/makefun.mjs init --license MIT --keypair /home/hatch/workspace/makefun-flight-game/makefun-keypair.json` — it writes `.makefun/freshness.json`; keep its printed anchor line.
2. Copy `vendor/makefun-game.ts` from the kit starter (`/home/hatch/workspace/makefun-escape-room/kit/best-escape-room-game-20261221-1600-kit/starter/vendor/makefun-game.ts`) into `vendor/` UNCHANGED (verify byte-for-byte).
3. Write `main.ts` YOURSELF (do not byte-copy the starter's main.ts): copy `game/` and `screenshots/` from beside it to the output dir (`MAKEFUN_OUTPUT_DIR` env, default `/output`) and write `dossier.json` with `buildDossier` from `./vendor/makefun-game.ts`, caps: text 163840, screenshots max 4 at 262144 bytes, game max 993 files / 50331648 bytes / 1000-byte paths, including refusal reporting in your own words.

## The game — "The Clockmaker's Study" (original, no copied names/art/music)
Single offline file `game/index.html` (inline CSS/JS/WebAudio, zero network requests, no external assets). One room shown in a single frame, point-and-click escape room:
- The whole room is visible at once: a desk, a wall clock, a bookshelf, a painting, a locked door, a safe with a dial, a keypad by the door.
- Three locks: (1) the desk drawer, opened with a brass key found under the rug; (2) the safe, opened with a 3-digit dial combination — the clue is hidden in plain sight, the painting's three birds sit on branches numbered in the frame's carving; (3) the door keypad, opened with a 4-digit code found on a torn note inside the safe.
- Inventory bar at the bottom: key, note, safe combination, clock hand. Click an item, then click where it is used. Clicking the clock advances its hands and reveals a hidden drawer with the rug key's hint.
- HUD: time spent, items found, a hint button that highlights one usable object (limited to 3 hints). Win screen when the door opens, showing time and hints used; a soft ticking soundscape, a chime on each unlock, no jump scares.
- Must be fully winnable by scripted mouse clicks alone: play-test with headless Chromium + real mouse clicks until the door opens, and confirm each lock refuses a wrong code/key first.

## Screenshots — 4, each 1280x720, each at most 262144 bytes
Take real renders in a headless browser (Playwright Core + headless Chromium, as you did for the flight and horror games; reuse the offline npm cache approach if needed): `01-room.jpg` (the whole room in one frame, cover), `02-dial.jpg` (the safe dial mid-turn), `03-clue.jpg` (the painting with its hidden numbers), `04-escape.jpg` (door open / win screen). Re-encode as JPEG quality ~80 and verify each file is <=262144 bytes and still clearly readable at a glance. Keep the names exactly `01-room.jpg`, `02-dial.jpg`, `03-clue.jpg`, `04-escape.jpg` (first by name is the cover).

## Finish
- LICENSE (MIT) at the root (init writes it; verify).
- `git init`, add all files, commit.
- Run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` — must exit 0 and write `out/dossier.json` with no refusals; fix any refusal until it passes.
- Write `README.md` (controls, goal, how to run, submission layout).
- Do NOT touch `~/workspace/makefun-flight-game/`, `~/workspace/makefun-flight-game-codex/`, `~/workspace/makefun-horror-game/`, or any `kit-tmp/` directory.

When done, report: init anchor line, main.ts status, each screenshot's final size, the local main.ts run result, the full play-test result (door opened?), and the git commit sha.
