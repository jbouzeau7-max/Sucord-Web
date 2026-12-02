// Sucord - Content Script
// Injected at document_start on discord.com

(function () {
  "use strict";

  const SUCORD_VERSION = "0.1.0";
  let settings = null;
  let indicatorEl = null;

  // ========== Settings ==========
  async function loadSettings() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ type: "GET_SETTINGS" }, (response) => {
        if (chrome.runtime.lastError) {
          console.warn("[Sucord] Could not load settings:", chrome.runtime.lastError);
          resolve({
            enabled: true,
            showIndicator: true,
            blockTracking: true,
            theme: "default"
          });
          return;
        }
        resolve(response?.settings || {});
      });
    });
  }

  // ========== Tracking Blocker (basic) ==========
  function setupTrackingBlocker() {
    if (!settings?.blockTracking) return;

    // Block common Discord analytics endpoints at a high level
    // (This is a simple approach - can be expanded later)
    const originalFetch = window.fetch;
    window.fetch = function (...args) {
      const url = typeof args[0] === "string" ? args[0] : args[0]?.url || "";

      if (
        url.includes("/api/v9/science") ||
        url.includes("/api/v10/science") ||
        url.includes("discord.com/api/science") ||
        url.includes("/track") ||
        url.includes("sentry.io") ||
        url.includes("discord-activities")
      ) {
        // Silently drop tracking requests
        return Promise.resolve(new Response(null, { status: 204 }));
      }

      return originalFetch.apply(this, args);
    };

    console.log("[Sucord] Basic tracking protection enabled");
  }

  // ========== Visual Indicator ==========
  function createIndicator() {
    if (!settings?.showIndicator || indicatorEl) return;

    indicatorEl = document.createElement("div");
    indicatorEl.id = "sucord-indicator";
    indicatorEl.innerHTML = `
      <div class="sucord-badge">
        <span class="sucord-dot"></span>
        <span class="sucord-text">Sucord</span>
      </div>
    `;

    const style = document.createElement("style");
    style.textContent = `
      #sucord-indicator {
        position: fixed;
        bottom: 16px;
        right: 16px;
        z-index: 999999;
        font-family: "gg sans", "Noto Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
        pointer-events: none;
        user-select: none;
      }

      .sucord-badge {
        display: flex;
        align-items: center;
        gap: 6px;
        background: rgba(30, 31, 34, 0.92);
        border: 1px solid rgba(255, 255, 255, 0.08);
        color: #dbdee1;
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
        backdrop-filter: blur(8px);
        transition: opacity 0.2s ease;
      }

      .sucord-dot {
        width: 8px;
        height: 8px;
        background: #23a559;
        border-radius: 50%;
        box-shadow: 0 0 6px #23a559;
      }

      .sucord-text {
        letter-spacing: 0.3px;
      }
    `;

    document.documentElement.appendChild(style);
    document.documentElement.appendChild(indicatorEl);
  }

  function removeIndicator() {
    if (indicatorEl) {
      indicatorEl.remove();
      indicatorEl = null;
    }
  }

  // ========== Main Init ==========
  async function init() {
    settings = await loadSettings();

    if (!settings.enabled) {
      console.log("[Sucord] Disabled via settings");
      return;
    }

    console.log(`[Sucord] v${SUCORD_VERSION} loaded`);

    setupTrackingBlocker();

    // Wait for body if needed
    if (document.body) {
      createIndicator();
    } else {
      const observer = new MutationObserver(() => {
        if (document.body) {
          createIndicator();
          observer.disconnect();
        }
      });
      observer.observe(document.documentElement, { childList: true });
    }
  }

  // Listen for settings updates from background
  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "SETTINGS_UPDATED") {
      settings = message.settings;

      if (!settings.enabled) {
        removeIndicator();
        return;
      }

      if (settings.showIndicator) {
        createIndicator();
      } else {
        removeIndicator();
      }
    }
  });

  // Start
  init();
})();
