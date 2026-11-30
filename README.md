# Batanes — Somewhere Beyond the Horizon

A responsive, editorial-style landmark explorer built with plain HTML, CSS, and JavaScript.

## Requirements
- No framework or package installation.
- Six local PNG images in `assets/`.
- A local HTTP server is recommended (avoids browser restrictions when testing).

## Image files
Copy your six images into `assets/` and keep these filenames:
- `basco-lighthouse.png`
- `racuh-payaman.png`
- `valugan-beach.png`
- `chawa-viewdeck.png`
- `house-of-dakay.png`
- `tukon-chapel.png`

## Run
From the project directory:

```bash
python -m http.server 8000
```
Then open http://localhost:8000.

## Features
- Responsive editorial landing page with Obsidian, cyan, and pink palette.
- Six landmark cards rendered from `js/landmarks.js` data.
- Interactive SVG-inspired road map with clickable location nodes.
- Modal detail view, previous/next controls, and keyboard Escape/arrow navigation.
- Mobile navigation menu and reveal animations.

The map route is illustrative and is not geographically accurate. Verify landmark descriptions and visitor safety details before publication.
