# Viola Kart Racer

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/tehiyus0089-tech/viola-kart-racer/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/tehiyus0089-tech/viola-kart-racer/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

An original pastel kart racing game that plays offline in a desktop browser.
Race 3 laps against 7 AI racers, pick up stars on the track and spend them on
boosts to overtake, and cross the finish first.

- Track with hills, curves, a start/finish gate and roadside scenery
- 8 karts on the starting grid, live position and lap counter
- Star pickups that charge a boost, speedometer and minimap HUD
- Keyboard controls (arrows or WASD, Space/Shift to boost) and touch controls
- Synthesized sound effects and music, no audio files and no network requests

## Play

Open `game/index.html` in a desktop browser, or serve this folder:

```sh
node serve.ts
# then open http://localhost:8080
```

## Entry program

`main.ts` (Node 22.18 or later) copies `game/` and `screenshots/` to
`/output` and writes `/output/dossier.json` with the vendored make.fun
library in `vendor/makefun-game.ts`. Locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT, see `LICENSE`. The vendored `vendor/makefun-game.ts` is make.fun's kit
file, copied unchanged; it is Copyright (c) make.fun and is itself licensed
under the MIT License as part of the official make.fun starter kit. The MIT
license in `LICENSE` covers this repository's own work and does not relicense
make.fun's kit file beyond its own MIT terms.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software for cash rewards</sub>
