// Catches SPA navigations to the Reddit home / r/popular that never fire a
// main_frame webRequest (e.g. clicking the Reddit logo or "Go to Reddit Home"
// from a subreddit). background.js blocks full page loads; this script blocks
// the client-side ones so the Explore feed can't be reached without a refresh.
(() => {
  "use strict";

  // Same patterns as background.js
  const urlAccueil = /^https?:\/\/(www\.)?reddit\.com\/?(\?.*)?$/;
  const urlPopular = /^https?:\/\/(www\.)?reddit\.com\/r\/popular\/?(\?.*)?$/;

  function estBloquee(href) {
    try {
      const { href: absolue } = new URL(href, window.location.href);
      return urlAccueil.test(absolue) || urlPopular.test(absolue);
    } catch {
      return false;
    }
  }

  function bloquerSiAccueil() {
    if (estBloquee(window.location.href)) {
      window.location.replace("about:blank");
    }
  }

  // 1) Intercept client-side navigations (history.pushState / replaceState)
  for (const methode of ["pushState", "replaceState"]) {
    const originale = window.history[methode];
    window.history[methode] = function (state, title, url) {
      if (url != null && estBloquee(String(url))) {
        window.location.replace("about:blank");
        return;
      }
      return originale.apply(this, arguments);
    };
  }

  // 2) Back / forward buttons (popstate)
  window.addEventListener("popstate", bloquerSiAccueil);

  // 3) Safety net: if the home page somehow loaded anyway
  bloquerSiAccueil();
})();