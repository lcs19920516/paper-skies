[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/lcs19920516/paper-skies/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/lcs19920516/paper-skies/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

# Paper Skies — Flight Game

A complete, self-contained HTML5 Canvas flight game. You pilot a paper plane through a sunset sky: thread golden rings for points and combo streaks, dodge floating rocks, boost for extra score, and survive as speed and obstacle density keep rising.

Built for the make.fun bounty **"Make the best flight game"**.

**No dependencies, no build step, fully offline.** Everything (art, sound, logic) lives in one `index.html`.

![Menu](screenshots/01-menu.png)
![Gameplay](screenshots/02-gameplay.png)

## How to play

| Input | Action |
|---|---|
| Mouse move | Steer the plane |
| Arrow keys / WASD | Steer the plane |
| Hold Shift or Space | Boost (more points, more danger) |
| Enter / Space | Start / restart |
| Touch drag | Steer (mobile bonus) |

- Fly through **golden rings**: +100 points, consecutive rings build a combo (+50 each step). A small chevron guides you to distant rings.
- Hit a **rock**: lose 1 of your 3 lives, brief invulnerability, combo resets.
- **Score** also ticks up with distance and speed; boosting multiplies it.
- **Difficulty** ramps continuously: base speed rises and obstacles spawn more often.
- Best score is saved in `localStorage`.

Sound effects (ring chime, hit thud, boost whoosh, game over) are synthesized live with the WebAudio API — no audio files.

## Run it

Option A — Node.js 22.18+ entry point (generates `dossier/` and serves the game):

```
node main.ts
# then visit http://localhost:8080
```

`main.ts` uses only erasable-syntax TypeScript, so Node 22.18+'s native type stripping runs it directly — no `tsc`, no `npm install`. It writes `dossier/DOSSIER.md` + `dossier/dossier.json` (game description, how to play, screenshot list), then serves the game and screenshots over HTTP. Use `node main.ts --dossier-only` to only generate the dossier, or `--port 9000` for a custom port.

Option B — just open the file (works offline):

```
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

Option C — `npm start` (same as `node main.ts`), or `npm run serve` for the minimal static server in `server.js`.

## Tech

- Single-file HTML5 Canvas 2D with a hand-rolled perspective projection (rings, rocks, clouds, ground grid and mountains all scale/move in pseudo-3D).
- Gradient sunset sky, twinkling stars, sun glow, parallax mountain ridges, perspective ground grid, drifting clouds, particle bursts and a paper-plane trail, screen shake, vignette.
- RequestAnimationFrame loop with delta-time physics; banking/pitching plane animation.
- WebAudio-synthesized SFX; no external assets, fonts, or network calls.

## Files

- `index.html` — the entire game
- `main.ts` — Node 22.18+ entry point: generates `dossier/` and serves the game
- `dossier/` — generated game dossier (`DOSSIER.md`, `dossier.json`)
- `screenshots/` — gameplay screenshots (menu + live gameplay)
- `server.js` — optional minimal zero-dependency static server
- `package.json` — scripts (Node >= 22.18), MIT license
- `.makefun/owner.json` — make.fun owner info (TODO: fill in Solana wallet before submitting)
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
