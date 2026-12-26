// Catches SPA navigations to the Reddit home / r/popular that never fire a
// main_frame webRequest (e.g. clicking the Reddit logo or "Go to Reddit Home"
// from a subreddit). background.js blocks full page loads; this script blocks
// the client-side ones so the Explore feed can't be reached without a refresh.
(() => {
  "use strict";

  // Same patterns as background.js (with fragment support for mobile)
  const homeUrl = /^https?:\/\/(www\.)?reddit\.com\/?(\?.*)?(#.*)?$/;
  const popularUrl = /^https?:\/\/(www\.)?reddit\.com\/r\/popular\/?(\?.*)?(#.*)?$/;

  function isBlocked(href) {
    try {
      const { href: absolute } = new URL(href, window.location.href);
      return homeUrl.test(absolute) || popularUrl.test(absolute);
    } catch {
      return false;
    }
  }

  function blockIfHome() {
    if (isBlocked(window.location.href)) {
      window.location.replace("about:blank");
    }
  }

  // 1) Intercept client-side navigations (history.pushState / replaceState)
  for (const method of ["pushState", "replaceState"]) {
    const original = window.history[method];
    window.history[method] = function (state, title, url) {
      if (url != null && isBlocked(String(url))) {
        window.location.replace("about:blank");
        return;
      }
      return original.apply(this, arguments);
    };
  }

  // 2) Back / forward buttons (popstate) and hash changes
  window.addEventListener("popstate", blockIfHome);
  window.addEventListener("hashchange", blockIfHome);

  // 3) Safety net: if the home page somehow loaded anyway
  blockIfHome();

  // 4) Catch-all: periodically check the URL to handle mobile edge cases
  //    (e.g. window.location.href assignment, or navigations that bypass
  //    pushState/replaceState on Firefox for Android)
  setInterval(blockIfHome, 500);
})();