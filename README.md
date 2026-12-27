# Shoot The Enemy — Arcade

A full-screen canvas arcade game. Hit moving targets, build your score and avoid letting a target escape.

## Features

- Animated moving targets, collision detection and particle effects.
- Score tracking and restart flow.
- Pointer input for mouse, touch and stylus.
- Canvas resizing when the viewport changes.
- Responsive HUD and mobile-friendly full-screen layout.
- No build step or backend required.

## Run locally

```bash
git clone https://github.com/harshit2k9/Shoot-The-Enemy-2D-Game-Collision-Engine.git
cd Shoot-The-Enemy-2D-Game-Collision-Engine
python -m http.server 8000
```

Open http://localhost:8000.

## GitHub Pages

A GitHub Actions workflow publishes the repository root on pushes to `main`. Select **GitHub Actions** in Settings → Pages.

## Assets

The game currently loads sprite sheets and an audio effect from an external asset host. An internet connection is required for those assets. Their availability and usage permissions are controlled by that host; replace them with locally hosted, appropriately licensed assets before relying on long-term availability.

## Files

- `index.html` — canvas and application shell.
- `style.css` — full-screen responsive styling.
- `script.js` — animation, target lifecycle, collision detection and scoring.

## License

No license is declared.
