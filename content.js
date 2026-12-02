(function () {
  console.log("[Sucord] Content script chargé");

  function addBadge() {
    if (document.getElementById("sucord-badge")) return;

    const badge = document.createElement("div");
    badge.id = "sucord-badge";
    badge.textContent = "Sucord";
    badge.style.cssText = `
      position: fixed;
      bottom: 16px;
      right: 16px;
      z-index: 999999;
      background: #23a559;
      color: white;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      font-family: system-ui, sans-serif;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      pointer-events: none;
    `;
    document.documentElement.appendChild(badge);
  }

  if (document.body) {
    addBadge();
  } else {
    new MutationObserver((_, obs) => {
      if (document.body) {
        addBadge();
        obs.disconnect();
      }
    }).observe(document.documentElement, { childList: true });
  }
})();
