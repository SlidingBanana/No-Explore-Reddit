# No Explore Reddit

A Firefox extension that removes the Reddit homepage ("Explore" feed) to prevent infinite scrolling. Subreddits, profiles and other pages remain fully accessible — only `https://reddit.com/`, `https://www.reddit.com/` and `https://www.reddit.com/r/popular/` are blocked.

## Install

**Firefox (desktop & Android):**
👉 [Add to Firefox — AMO listing](https://addons.mozilla.org/firefox/addon/no-explore-reddit/)

## How it works

A tiny background script listens to `webRequest` on `main_frame` navigations and redirects the Reddit root URL and `r/popular` to `about:blank`. Everything else passes through untouched.

## Install from source (desktop only)

1. Clone this repository
2. Open `about:debugging#/runtime/this-firefox` in Firefox
3. Click **Load Temporary Add-on…** and select `ma-ext-reddit/manifest.json`

## Releases

Pre-built `.xpi` files are available in the repository root and on [AMO versions page](https://addons.mozilla.org/firefox/addon/no-explore-reddit/versions/).

## License

[MIT](LICENSE)
