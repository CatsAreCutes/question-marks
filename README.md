# Question Marks

A tiny, offline-friendly question-and-answer toy. Type a question, press **Find an answer**, and see what the machine comes up with.

## Files

- `index.html` — the main experience.
- `404.html` — a custom not-found page.
- `offline.html` — a friendly offline fallback.
- `privacy.html` — explains what the app does with typed questions.
- `favicon.svg` — the site icon.
- `manifest.webmanifest` — installable-app metadata.
- `sw.js` — caches the app shell for repeat visits and offline use.
- `robots.txt` — crawler instructions.

## Run it

This is a static website. No build step, package installation, API key, or server-side code is required. Open `index.html` in a browser for the basic experience.

For service-worker and install features, serve the folder from a secure origin (HTTPS or localhost).

## GitHub Pages

1. Open the repository's **Settings**.
2. Open **Pages**.
3. Choose **Deploy from a branch**.
4. Select `main` and the `/(root)` folder, then save.
5. Open the Pages URL shown there.

The app is designed to work from a project subfolder as well as a domain root.
