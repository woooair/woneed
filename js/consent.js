/* ============================================================
   Woneed.com — Self-hosted Cookie Consent (GDPR / CCPA)
   - Stores choice in localStorage
   - AdSense / analytics scripts load ONLY after "Accept all"
   - No third-party consent platform, no external scripts
   ============================================================ */

(function () {
  "use strict";

  var CONSENT_KEY = "woneed_consent_v1";
  var banner = document.getElementById("cookieBanner");
  var acceptBtn = document.getElementById("acceptCookies");
  var rejectBtn = document.getElementById("rejectCookies");

  /* ---- Paste your AdSense client ID here (format: ca-pub-XXXXXXXXXXXXXXXX) ---- */
  var ADSENSE_CLIENT_ID = "ca-pub-6037804085960306";

  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }

  function setConsent(choice) {
    try { localStorage.setItem(CONSENT_KEY, choice); } catch (e) {}
  }

  /* Load AdSense only when the user has accepted non-essential cookies. */
  function loadAdSense() {
    if (window.__adsenseLoaded) return;
    if (!ADSENSE_CLIENT_ID || ADSENSE_CLIENT_ID.indexOf("XXXX") !== -1) return;

    var s = document.createElement("script");
    s.async = true;
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADSENSE_CLIENT_ID;
    s.crossOrigin = "anonymous";
    document.head.appendChild(s);
    window.__adsenseLoaded = true;

    // Push any pre-declared ad units after the library arrives.
    if (window.adsbygoogle && window.adsbygoogle.length) {
      window.adsbygoogle.push({});
    }
  }

  function showBanner() {
    if (banner) banner.classList.add("show");
  }

  function hideBanner() {
    if (banner) banner.classList.remove("show");
  }

  function accept() {
    setConsent("accept");
    hideBanner();
    loadAdSense();
  }

  function reject() {
    setConsent("reject");
    hideBanner();
    // Non-essential cookies are NOT loaded. AdSense script stays blocked.
  }

  if (acceptBtn) acceptBtn.addEventListener("click", accept);
  if (rejectBtn) rejectBtn.addEventListener("click", reject);

  var saved = getConsent();
  if (!saved) {
    showBanner();
  } else if (saved === "accept") {
    loadAdSense();
  }
})();
