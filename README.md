# Guía CRTQ Monterrey · 26–27

Static site for the CRTQ × NO MAD CORNER guide, mirrored file-for-file from the Claude Design project.

- `index.html` opens the magazine, `Guia CRTQ v3.dc.html`.
- Other pages: `Lugar CRTQ.dc.html?id=…` (one page per place), `Guia CRTQ Libro.dc.html`, `Guia CRTQ Impresa.dc.html`, `Fotos CRTQ.dc.html`, and the map, `Mapa CRTQ v3.html`.
- `crtq-datos.js` holds places, categories and routes. `crtq-fotos.js` holds the photos by slot. `.image-slots.state.json` holds the photos dragged into image slots.
- `.nojekyll` keeps GitHub Pages from hiding `_ds/` and `.image-slots.state.json`.

## Publishing

GitHub Pages: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
The site is served at `https://<user>.github.io/guia-crtq/`.

## Updating

Export the Claude Design project again, then replace these files with the new ones and push to `main`.

## Note

The password gate (`crtq-clave.js`) and the accounts (`crtq-usuarios.js`) run in the visitor's browser. They hide the guide, but the data files are readable by anyone who knows their URLs.
