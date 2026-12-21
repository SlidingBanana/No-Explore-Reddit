// Only block: https://reddit.com/, https://www.reddit.com/ and https://www.reddit.com/r/popular/
const homeUrl = /^https?:\/\/(www\.)?reddit\.com\/?(\?.*)?(#.*)?$/;
const popularUrl =
  /^https?:\/\/(www\.)?reddit\.com\/r\/popular\/?(\?.*)?(#.*)?$/;

const isBlocked = (url) => homeUrl.test(url) || popularUrl.test(url);

// 1. Full page load (typed address, external link, refresh)
browser.webRequest.onBeforeRequest.addListener(
  (details) => {
    if (isBlocked(details.url)) {
      return { redirectUrl: "about:blank" };
    }
    // Everything else (subreddits, profiles...) is skipped without doing anything
  },
  { urls: ["*://*.reddit.com/*"], types: ["main_frame"] },
  ["blocking"],
);

// 2. Reddit internal navigation (logo click, etc.): the URL changes
// without reloading the page, so webRequest sees nothing.
browser.tabs.onUpdated.addListener(
  (tabId, changeInfo) => {
    if (changeInfo.url && isBlocked(changeInfo.url)) {
      // loadReplace: the "back" button doesn't bring you back to the blocked page
      browser.tabs.update(tabId, { url: "about:blank", loadReplace: true });
    }
  },
  { urls: ["*://*.reddit.com/*"], properties: ["url"] },
);
