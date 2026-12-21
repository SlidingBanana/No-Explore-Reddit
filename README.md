# No Explore Reddit

A Firefox extension that removes the Reddit homepage ("Explore" feed) to prevent infinite scrolling. Subreddits, profiles and other pages remain fully accessible — only `https://reddit.com/`, `https://www.reddit.com/` and `https://www.reddit.com/r/popular/` are blocked.

## Install

**Firefox (desktop & Android):**
👉 [Add to Firefox — AMO listing](https://addons.mozilla.org/firefox/addon/no-explore-reddit/)

## How it works

Three layers work together:

- **`background.js`** listens to `webRequest` on `main_frame` navigations and redirects the Reddit root URL and `r/popular` to `about:blank`. This handles full page loads (typing the URL, refresh, opening a link in a new tab…).
- **`background.js`** also listens to `tabs.onUpdated`. Reddit is a single-page app: clicking the logo or the "Go to Reddit Home" button changes the URL client-side **without** firing a `main_frame` request, so `webRequest` never sees it. The `tabs.onUpdated` event catches that URL change and redirects to `about:blank` with `loadReplace`, so the back button doesn't return to the blocked page.
- **`content.js`** (injected at `document_start` on every reddit.com page) patches `history.pushState` / `history.replaceState` and listens to `popstate` as a safety net: it intercepts those SPA navigations before Reddit renders the Explore feed, avoiding a brief flash while `tabs.onUpdated` kicks in.

Everything else (subreddits, profiles…) passes through untouched.

## Install from source (desktop only)

1. Clone this repository
2. Open `about:debugging#/runtime/this-firefox` in Firefox
3. Click **Load Temporary Add-on…** and select `ma-ext-reddit/manifest.json`

## Releases

Pre-built `.xpi` files are available in the repository root and on [AMO versions page](https://addons.mozilla.org/firefox/addon/no-explore-reddit/versions/).

## License

[MIT](LICENSE)
