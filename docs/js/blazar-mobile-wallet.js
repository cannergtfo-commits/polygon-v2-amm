/* Blazar Wallet — Android (APK) listing for the Blazar Apps shelf (added December 25, 2026).
   Release mobile-v0.2.0-beta.1 (beta / prerelease) of https://github.com/cannergtfo-commits/blazar-wallet-downloads
   Beta · AI security-reviewed, not yet independently audited. */
(function () {
  var B = "https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/download/mobile-v0.2.0-beta.1/";
  var apps = (window.SEALFORGE_APPS = window.SEALFORGE_APPS || []);
  apps.push({
    name: "Blazar Wallet — Android (APK)",
    kind: "tool",
    platform: "Android",
    icon: "bbc-icon.png",
    version: "0.2.0-beta.1 beta",
    updated: "December 25, 2026",
    size: "101.4 MB",
    summary: "Android wallet for Blazar Bot Chain, plus Ethereum, Base, Polygon and Solana assets. Simplified mainnet atomic swaps for BBC/POL and BBC/Base USDC; BBC/SOL coming soon. arm64-v8a, Android 9 or newer.",
    hint: "Sideload: download the APK, open it on your phone, and allow installs from your browser or Files app if Android asks.",
    notes: "Beta · AI security-reviewed, not yet independently audited. Release-signed APK for arm64-v8a phones on Android 9+. Sideload: download the APK and check the SHA-256, open it from your browser downloads or the Files app, allow installs from that app if Android asks, then tap Install. If you installed an earlier debug build of the mobile wallet, uninstall it first. Simplified mainnet atomic swaps for BBC/POL and BBC/Base USDC use pinned BBC, Polygon and Base mainnet swap contracts; BBC/SOL atomic swaps: coming soon. Signing certificate SHA-256 fingerprint (CN=BlazarForce): 9a61c78e29f9ec2e0893b54aef9e0b7a4919702214e6b7be92e4ee9e1745e020. Release page: https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/tag/mobile-v0.2.0-beta.1",
    downloads: [
      { label: "Download Android APK", href: B + "blazar-wallet-mobile-0.2.0-beta.1-arm64.apk", sha256: "f7a94560006781365d8e6b5bddcd32cefb14db898903905938ccb0206cae9410" }
    ],
    links: [
      { label: "SHA-256 file", href: B + "blazar-wallet-mobile-0.2.0-beta.1-arm64.apk.sha256" },
      { label: "Release page", href: "https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/tag/mobile-v0.2.0-beta.1" }
    ]
  });
  // Place this card right after the Blazar Wallet Chrome Extension card.
  var anchor = -1;
  for (var i = 0; i < apps.length - 1; i++) {
    if (apps[i] && apps[i].name === "Blazar Wallet — Chrome Extension") anchor = i;
  }
  if (anchor < 0) {
    for (var j = 0; j < apps.length - 1; j++) {
      if (apps[j] && apps[j].name === "Blazar Wallet") anchor = j;
    }
  }
  if (anchor >= 0 && anchor + 1 !== apps.length - 1) {
    var card = apps.pop();
    apps.splice(anchor + 1, 0, card);
  }
})();
