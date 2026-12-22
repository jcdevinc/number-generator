# number-generator

**Live app: https://jcdevinc.github.io/number-generator/**

Random number generator Progressive Web App: pick a number in any range, with double-draw support. Installable and works offline.

## Features

- Draws a random number in a configurable range (min/max, default 1–6)
- Optional **double draw** — draws two numbers at once, shown side by side
- Layout: top two-thirds is the number display, bottom third holds the range inputs, double-draw toggle and Generate button
- Auto-scales the number to fill the display area, only shrinking when needed to fit any viewport (portrait or landscape)
- Installable as an app and fully offline-capable

## Architecture

A dependency-free static site (HTML/CSS/vanilla JS):

| File | Purpose |
| --- | --- |
| `index.html` | App shell and layout — the number display (top two-thirds) and the controls (bottom third) |
| `style.css` | Styling; the number is sized relative to viewport height and scaled to fit via a CSS transform |
| `app.js` | Draw logic: reads min/max, draws one or two random numbers, and fits the result to the display |
| `manifest.json` | Web app manifest — enables installation, defines name, colors and icons |
| `sw.js` | Service worker — network-first caching with offline fallback (cache is only used when offline, so deploys take effect immediately) |
| `icons/` | App icons rendered as a die face |

The service worker guarantees the app opens offline after the first visit. Because it fetches over the network first, a server restart or redeploy is served instantly rather than from a stale cache.

## Deployment

Deployed via GitHub Pages from `main` (Settings → Pages → Deploy from a branch). Any push to `main` redeploys automatically.

## License

[MIT](LICENSE)
