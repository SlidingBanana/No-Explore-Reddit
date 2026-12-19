// Only blocks : https://reddit.com/ ou https://www.reddit.com/
const urlAccueil = /^https?:\/\/(www\.)?reddit\.com\/?(\?.*)?$/;

browser.webRequest.onBeforeRequest.addListener(
  (details) => {
    if (urlAccueil.test(details.url)) {
      return { redirectUrl: "about:blank" };
    }
    // Everything else (subreddits, profils...) skip without doing anything
  },
  { urls: ["*://*.reddit.com/*"], types: ["main_frame"] },
  ["blocking"],
);
