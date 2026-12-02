# Lantern Catcher

A tiny browser game built from **one prompt** by an AI coding agent, for the
make.fun bounty "The agent builds a game from one prompt" (2 Dec 2026).

## The one prompt

> Build a tiny browser game in one HTML file: a night sky over a river,
> glowing paper lanterns drift down, move a basket with arrow keys or mouse
> to catch them — +10 each, golden lanterns +25, avoid firecrackers that
> cost a life, 3 lives, 60 seconds, combo bonus, score on screen.
> One file, glowing, calm, fun.

## How to play

- **Move:** Arrow keys, mouse, or touch — the basket follows.
- **Catch** glowing paper lanterns: **+10** each. Golden lanterns: **+25**.
- **Avoid firecrackers** (🧨): catching one costs **1 life**.
- **Combo:** every catch in a row adds +2 per catch (up to +24). Missing a
  lantern or catching a firecracker resets the combo.
- **3 lives, 60 seconds.** Best score is saved on the device.

## How it works

- Single file, vanilla JS, zero dependencies: `game.html`.
- Seeded RNG (mulberry32) + fixed 60 Hz simulation steps, so the same seed
  and the same inputs always play the same game — verified by the playtest
  (identical state hash across two fresh runs).
- Test hooks (`window.__start`, `__step`, `__hash`, `__state`, `__halt`,
  `__autoplay`, `__debugTime`) exist only so the game can be playtested
  headlessly; they are not part of the game UI.

## Files

- `game.html` — the whole game
- `main.ts` — copies `POST.json` to `/output` (the bounty program)
- `POST.json` — the X post carrying the video
- `screenshots/` — menu, gameplay, game-over captures
