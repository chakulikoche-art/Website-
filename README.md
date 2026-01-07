# Emotional Alignment & Manifestation — Static Site

This repository contains a simple, accessible static website for Emotional Alignment & Manifestation.

## What’s included
- `index.html` — main page with semantic HTML, meta tags, Open Graph and Twitter Card.
- `styles.css` — external stylesheet with responsive, accessible styles.
- `manifest.json` — basic PWA manifest.
- `sw.js` — minimal service worker for caching static assets.
- `README.md`, `LICENSE` — project docs.

## Contact form options
You can use either:
- Netlify Forms (recommended for static sites on Netlify): keep the form as-is in `index.html` (it includes `data-netlify="true"`). Deploy to Netlify and forms will work without server code.
- Formspree: replace the form `action` with your Formspree endpoint (uncomment Option B in `index.html` and replace `YOUR_ID`).

Also you can swap to any third-party form provider (Gatsby/Next/API endpoints, etc).

## How to deploy
- GitHub Pages:
  - Create a repository (e.g., `Website-`), push these files to the `main` branch.
  - In repo Settings → Pages, set the site to serve `main` / `/ (root)`.
- Netlify:
  - Create a new site from Git → connect the repo → deploy.
  - Netlify will also process the Netlify form in `index.html`.

## PWA & service worker
`manifest.json` is included; `sw.js` registers a simple cache. Edit `sw.js` to match your caching strategy before relying on it for production.

## Replace placeholders
- Replace example domain in meta canonical/og/url.
- Replace contact form destinations (Netlify/Formspree) with your production configuration.
- Add real icons and update the `icons` list in `manifest.json`.

## License
This project is released under the MIT License — see `LICENSE`.
