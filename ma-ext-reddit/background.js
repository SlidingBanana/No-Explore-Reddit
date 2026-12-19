// Only block : https://reddit.com/, https://www.reddit.com/ et https://www.reddit.com/r/popular/
const urlAccueil = /^https?:\/\/(www\.)?reddit\.com\/?(\?.*)?$/;
const urlPopular = /^https?:\/\/(www\.)?reddit\.com\/r\/popular\/?(\?.*)?$/;

browser.webRequest.onBeforeRequest.addListener(
  (details) => {
    if (urlAccueil.test(details.url) || urlPopular.test(details.url)) {
      return { redirectUrl: "about:blank" };
    }
    // Everything else (subreddits, profils...) skip without doing anything
  },
  { urls: ["*://*.reddit.com/*"], types: ["main_frame"] },
  ["blocking"],
);
