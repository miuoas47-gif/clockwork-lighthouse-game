# clockwork-lighthouse-game

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/miuoas47-gif/clockwork-lighthouse-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/miuoas47-gif/clockwork-lighthouse-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Clockwork Lighthouse** is a point-and-click adventure playable in a desktop browser. You are the keeper of a clockwork lighthouse on a stormy night: the great lamp has gone dark and a ship is making for the rocks. Relight the lamp.

Explore three hand-drawn scenes — a moonlit dock, the lighthouse ground floor, and the lamp room — click hotspots to look at things, pick things up, and use them. A gull on the dock remembers what you have done and its line changes as the story moves on; the keeper stands by with his lantern, waiting on you. An objective checklist tracks your progress, a click counter counts your clicks, and a win overlay appears when the lamp burns again. All art is inline SVG and CSS — no external assets, no network, and nothing random: every load plays identically.

## Run it

```sh
node main.ts
```

Then open `output/game/index.html` in a desktop browser. `main.ts` is the grader entrypoint: it copies `game/` and `screenshots/` into the output directory and writes `dossier.json` there. `game/index.html` can also be opened directly, without running `main.ts`.

## How to play

1. **On the dock**, click the rowboat to find the brass key under its seat, and the supply crate to take a can of lamp oil. Click the gull — it has opinions.
2. **Unlock the lighthouse door**: click the brass key in your satchel to select it, then click the heavy door on the ground floor. The Ground Floor and Lamp Room buttons unlock too.
3. **Downstairs**, take the tin of matches from the workbench and the soft lens cloth from the hook by the stair, then climb the winding stair to the lamp room.
4. **In the lamp room**, use things in order: the lens cloth on the great lamp to clean it, then the oil can to fill its reservoir, then the matches to light it. Using something out of order gives you a hint — matches on a dry lamp will tell you to fill it with oil first.
5. When the lamp burns, the beam sweeps out over the bay and the ship turns away. The win screen tells you how many clicks it took. Press **Restart** to play again.

Click an item in your satchel to pick it up in hand, then click a hotspot to use it there. Clicking scenery shows a short descriptive line; the wrong item on a hotspot does nothing useful.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6gvkzysc&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
