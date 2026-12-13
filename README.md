# Question Marks

A tiny, offline-friendly question-and-answer toy.

## Project files

- `index.html` — page structure and content.
- `styles.css` — visual design and responsive layout.
- `app.js` — browser-side interactions.
- `404.html` — custom not-found page.
- `offline.html` — offline fallback page.
- `privacy.html` — plain-language privacy explanation.
- `favicon.svg` — site icon.
- `manifest.webmanifest` — installable web-app metadata.
- `sw.js` — service worker and offline cache.
- `robots.txt` — crawler instructions.
- `TESTING.md` — manual smoke-test checklist.
- `CONTRIBUTING.md` — small project contribution guide.
- `CHANGELOG.md` — project change history.

## Run it

This is a static website. No build step, package installation, API key, or server-side code is required.

Open `index.html` for the basic experience. For service-worker and install features, serve the folder from a secure origin (HTTPS or localhost).

## GitHub Pages

1. Open the repository's **Settings**.
2. Open **Pages**.
3. Choose **Deploy from a branch**.
4. Select `main` and the `/(root)` folder, then save.
5. Open the Pages URL shown there.

The site uses relative file paths so it can run from a project subfolder.
