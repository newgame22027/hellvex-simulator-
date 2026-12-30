# HELLVEX Simulator — Web Prototype

A small browser-based 3D driving prototype built with Three.js.

## Run locally
Because this project uses JavaScript modules, serve the folder through a local web server (do not open `index.html` directly).

### Option A: VS Code
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.

### Option B: Python
From this folder run:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Deploy online
Upload the contents of this folder to a static hosting provider such as Render Static Site, Netlify, or GitHub Pages.
- Build command: leave blank
- Publish directory: `.`
- Entry page: `index.html`

The Three.js module is loaded from jsDelivr CDN, so an internet connection is required.

## Controls
- WASD / Arrow keys: steer, accelerate and brake
- E: change gear
- Mobile: on-screen buttons
- Camera button: chase / cockpit
- Switch Vehicle: car / bike

## Prototype limitations
This is an early browser prototype, not a finished commercial simulator. It has a procedural city corridor and simplified vehicle handling. It does not yet include licensed vehicle models, advanced collision physics, pedestrians, missions, saving, or multiplayer.
