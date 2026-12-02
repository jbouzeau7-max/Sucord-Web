// Sucord - Background Service Worker (Manifest V3)

console.log("[Sucord] Service Worker started");

// Default settings
const DEFAULT_SETTINGS = {
  enabled: true,
  showIndicator: true,
  blockTracking: true,
  theme: "default"
};

// Initialize storage on install
chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === "install") {
    await chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
    console.log("[Sucord] Default settings initialized");
  }
});

// Message handling from content scripts / popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_SETTINGS") {
    chrome.storage.local.get("settings", (result) => {
      sendResponse({ settings: result.settings || DEFAULT_SETTINGS });
    });
    return true; // keep channel open for async response
  }

  if (message.type === "SET_SETTINGS") {
    chrome.storage.local.set({ settings: message.settings }, () => {
      sendResponse({ success: true });
      // Notify all Discord tabs that settings changed
      chrome.tabs.query({ url: ["*://*.discord.com/*", "*://discord.com/*"] }, (tabs) => {
        for (const tab of tabs) {
          chrome.tabs.sendMessage(tab.id, {
            type: "SETTINGS_UPDATED",
            settings: message.settings
          }).catch(() => {});
        }
      });
    });
    return true;
  }

  if (message.type === "LOG") {
    console.log("[Sucord Content]", message.data);
    sendResponse({ ok: true });
  }
});

// Optional: keep service worker alive a bit longer if needed
chrome.runtime.onConnect.addListener((port) => {
  // connection established
});
