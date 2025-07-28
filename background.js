chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({ blockedWords: [] });
});

chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    return { cancel: true };
  },
  {
    urls: ["<all_urls>"],
    types: ["main_frame", "sub_frame"]
  },
  ["blocking"]
);

chrome.webRequest.onBeforeRequest.addListener(
  function(details) {
    const url = new URL(details.url);
    const title = url.searchParams.get("q");

    if (title) {
      chrome.storage.sync.get("blockedWords", function(data) {
        const blockedWords = data.blockedWords || [];
        for (const word of blockedWords) {
          if (title.toLowerCase().includes(word.toLowerCase())) {
            chrome.webRequest.handlerBehaviorChanged();
            return { cancel: true };
          }
        }
      });
    }
  },
  {
    urls: [
      "*://www.google.com/search*",
      "*://www.bing.com/search*",
      "*://duckduckgo.com/*",
      "*://www.youtube.com/results*"
    ],
    types: ["main_frame"]
  },
  ["blocking"]
);
