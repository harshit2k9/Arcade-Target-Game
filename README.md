# Arcade Target Game

A responsive, full-screen browser arcade game. Track moving targets, click or tap to hit them, build your score and beat your personal best.

## Features

- Responsive desktop, tablet and mobile layouts, including landscape phones.
- Mouse, touch and stylus input through Pointer Events.
- High-DPI canvas rendering with viewport and orientation resizing.
- Live scoreboard for score, personal best, hits and missed targets.
- Persistent personal best using browser local storage.
- Pause/resume and restart controls.
- Keyboard shortcuts: **P / Space** to pause or resume, **R** to restart.
- Animated targets, hit bursts, particles and synthesized sound feedback.
- Game-over screen with final score and one-tap replay.
- No framework, build step, backend or API key required.

## Run locally

```bash
git clone https://github.com/harshit2k9/Arcade-Target-Game.git
cd Arcade-Target-Game
python -m http.server 8000
```

Open http://localhost:8000.

## Controls

| Device | Action |
| --- | --- |
| Desktop | Click a target |
| Mobile / tablet | Tap a target |
| Keyboard | P or Space: pause/resume |
| Keyboard | R: restart |

## Deployment

A GitHub Actions workflow deploys the repository root to GitHub Pages on pushes to `main`. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

## Project structure

- `index.html` — accessible game shell and HUD.
- `style.css` — responsive layout and visual system.
- `script.js` — game loop, target lifecycle, hit detection, effects and controls.
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow.

## Assets and licensing

The game loads sprite sheets from an external asset host. Verify availability and usage rights before redistributing those assets. No repository license is currently declared.
