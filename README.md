# Shoot The Enemy — Arcade

A responsive, full-screen arcade target game. Track moving targets, click or tap to hit them, build your score and beat your personal best.

## Features

- Responsive desktop, tablet and mobile layouts, including landscape phones.
- Mouse, touch and stylus input through Pointer Events.
- High-DPI canvas rendering with viewport and orientation resizing.
- Live scoreboard for score, personal best, hits and missed targets.
- Persistent personal best using browser local storage.
- Pause/resume and restart controls.
- Keyboard shortcuts: **P / Space** to pause or resume, **R** to restart.
- Animated targets, hit bursts, particles and sound feedback.
- Game-over screen with final score and one-tap replay.
- No framework, build step, backend or API key required.

## Play locally

```bash
git clone https://github.com/harshit2k9/Shoot-The-Enemy-2D-Game-Collision-Engine.git
cd Shoot-The-Enemy-2D-Game-Collision-Engine
python -m http.server 8000
```

Open http://localhost:8000.

## Controls

| Device | Action |
| --- | --- |
| Desktop | Click a target to shoot |
| Mobile / tablet | Tap a target to shoot |
| Keyboard | P or Space: pause/resume |
| Keyboard | R: restart |

## GitHub Pages

A GitHub Actions workflow deploys the repository root to GitHub Pages on pushes to `main`. In **Settings → Pages**, select **GitHub Actions** as the build and deployment source.

## Assets

The game loads raven and explosion sprite sheets from an external asset host. If that host changes availability or usage terms, replace the URLs in `script.js` with locally hosted, appropriately licensed assets. The hit sound is synthesized in-browser.

## Project structure

- `index.html` — accessible game shell and HUD.
- `style.css` — responsive layout and visual system.
- `script.js` — game loop, target lifecycle, hit detection, effects and controls.
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow.

## License

No license is currently declared.
