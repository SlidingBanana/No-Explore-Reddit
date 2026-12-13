// Ne bloque QUE la racine : https://reddit.com/ ou https://www.reddit.com/
const urlAccueil = /^https?:\/\/(www\.)?reddit\.com\/?(\?.*)?$/;

browser.webRequest.onBeforeRequest.addListener(
  (details) => {
    if (urlAccueil.test(details.url)) {
      return { redirectUrl: "about:blank" };
    }
    // tout le reste (subreddits, profils...) passe sans rien faire
  },
  { urls: ["*://*.reddit.com/*"], types: ["main_frame"] },
  ["blocking"]
);
