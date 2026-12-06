# clockwork-lighthouse-game

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/miuoas47-gif/clockwork-lighthouse-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/miuoas47-gif/clockwork-lighthouse-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Clockwork Lighthouse** — a point-and-click adventure game that runs in a desktop browser. You are the keeper of a clockwork lighthouse on a stormy night: the great lamp has gone dark and a ship is making for the rocks. Search the dock, find the brass key, gather oil, matches and a lens cloth, climb the winding stair, and relight the lamp — clean the sooty lens, fill the reservoir, strike the match — before the ship reaches the rocks.

Three scenes (the dock, the ground floor, the lamp room), an inventory satchel with use-item-on-hotspot puzzles, a live objective checklist, a click counter, and a win screen. All art is hand-drawn inline SVG and CSS; no network, no assets, no tracking. The game is fully deterministic: the decorative star twinkle uses a fixed seed, so every visit plays exactly the same way.

## Run it

```sh
node main.ts
```

Then open `output/index.html` in a desktop browser. (`main.ts` is the entrypoint the grader runs: it writes `index.html` and `game.js` into the output directory, byte for byte. You can also open `index.html` in this repository directly.)

## How to play

- Click things to look at them, pick them up, or use them.
- Click an item in your satchel to select it, then click where to use it — the brass key opens the lighthouse door, the lens cloth cleans the lamp, the oil fills it, and the matches light it.
- The objective list at the top tracks your progress. Relight the lamp to win.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6gvkzysc&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
