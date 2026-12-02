document.addEventListener("DOMContentLoaded", async () => {
  const enabledEl = document.getElementById("enabled");
  const showIndicatorEl = document.getElementById("showIndicator");
  const blockTrackingEl = document.getElementById("blockTracking");

  // Load current settings
  chrome.runtime.sendMessage({ type: "GET_SETTINGS" }, (response) => {
    if (chrome.runtime.lastError || !response?.settings) {
      console.warn("Could not load settings");
      return;
    }

    const s = response.settings;
    enabledEl.checked = s.enabled !== false;
    showIndicatorEl.checked = s.showIndicator !== false;
    blockTrackingEl.checked = s.blockTracking !== false;
  });

  function saveSettings() {
    const settings = {
      enabled: enabledEl.checked,
      showIndicator: showIndicatorEl.checked,
      blockTracking: blockTrackingEl.checked,
      theme: "default"
    };

    chrome.runtime.sendMessage(
      { type: "SET_SETTINGS", settings },
      (response) => {
        if (chrome.runtime.lastError) {
          console.error("Failed to save settings", chrome.runtime.lastError);
        }
      }
    );
  }

  enabledEl.addEventListener("change", saveSettings);
  showIndicatorEl.addEventListener("change", saveSettings);
  blockTrackingEl.addEventListener("change", saveSettings);
});
