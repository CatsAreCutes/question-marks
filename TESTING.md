# Testing checklist

The project has no build step or automated test runner. Use this quick checklist after changing the site.

## Main page
- [ ] The page loads without horizontal scrolling on a narrow screen.
- [ ] The question field accepts text and updates its character counter.
- [ ] Clicking **Find an answer** with an empty field keeps the user on the page and focuses the field.
- [ ] A non-empty question produces an answer.
- [ ] Repeated generations can produce different answers.
- [ ] **Surprise me** fills in an example and generates an answer.
- [ ] Ctrl+Enter (or Command+Enter) generates an answer from the text field.
- [ ] **Copy answer** copies the displayed answer when clipboard access is available.

## Supporting pages and offline behavior
- [ ] The custom not-found page links back to the home page.
- [ ] The privacy page links back to the home page.
- [ ] The offline fallback page loads when the network is unavailable after the app shell has been cached.
- [ ] The browser console has no unexpected errors.
- [ ] The service worker installs on HTTPS or localhost.

The clipboard and service-worker checks depend on browser permissions and secure-context support.
