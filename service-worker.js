console.log("[Sucord] Service Worker démarré");

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    settings: {
      enabled: true,
      showIndicator: true
    }
  });
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "GET_SETTINGS") {
    chrome.storage.local.get("settings", (res) => {
      sendResponse(res.settings || { enabled: true, showIndicator: true });
    });
    return true;
  }
  if (msg.type === "SET_SETTINGS") {
    chrome.storage.local.set({ settings: msg.settings }, () => {
      sendResponse({ ok: true });
    });
    return true;
  }
});
