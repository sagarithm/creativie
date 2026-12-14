# HERASCII

Interactive generative code-rain portrait compiled character-by-character from the page's own live JavaScript source code.

## Features
- **3 Switchable Portraits**: `Image 1` (natural color + forest theme), `Image 2` (full red hue + black matrix theme), `Image 3` (natural color + plum theme).
- **Click-to-Zoom (`5×`)**: Click or tap anywhere on the portrait to zoom directly into the readable source-code grid.
- **Code View**: Toggle between the layered portrait build and the uniform code-character grid.
- **Fullscreen Mode (`Full` / `F`)**: Expands cleanly on desktop and rotates `90°` on portrait mobile screens (YouTube-style) without cropping, leaving only a subtle transparent **`E`** button to exit.
- **Works Offline & Online**: Uses `assets/portraits.js` for zero-CORS local `file://` opening and clean GitHub Pages hosting.

## Keyboard Shortcuts
- `1`, `2`, `3` — Switch portrait
- `F` — Enter fullscreen
- `E` / `Esc` — Exit fullscreen
- `R` — Replay build animation
- `C` — Toggle Code view

## Customize for Your Own Photos
1. Replace `assets/portrait-1.jpg`, `assets/portrait-2.jpg`, and `assets/portrait-3.jpg` (recommended `16:9`, e.g. `1248×702`).
2. Regenerate `assets/portraits.js` (or remove `<script src="assets/portraits.js"></script>` if serving strictly over HTTP/GitHub Pages).
3. Update the `<title>` and `<meta>` tags in `index.html`.
