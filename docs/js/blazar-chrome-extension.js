/* Blazar Wallet Chrome Extension listing for the Blazar Apps shelf (added December 25, 2026).
   Release extension-v0.1.3-beta (beta / prerelease) of https://github.com/cannergtfo-commits/blazar-wallet-downloads
   Beta · AI security-reviewed, not yet independently audited. */
(function () {
  var B = "https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/download/extension-v0.1.3-beta/";
  var apps = (window.SEALFORGE_APPS = window.SEALFORGE_APPS || []);
  apps.push({
    name: "Blazar Wallet — Chrome Extension",
    kind: "tool",
    platform: "Chrome",
    icon: "bbc-icon.png",
    version: "0.1.3-beta",
    updated: "December 30, 2026",
    size: "365 KB",
    summary: "Chrome extension wallet for Blazar Bot Chain mainnet. Adds the window.blazar provider so Blazar Bazaar and other BBC dapps can ask you to connect and to sign transactions, including dapp-initiated NFT transfer signing (nftTransfer). Standalone encrypted vault and a post-quantum ML-DSA-65 WASM signer.",
    hint: "Install from the Chrome Web Store, or unzip the download and use Load unpacked in chrome://extensions.",
    notes: "Beta · AI security-reviewed, not yet independently audited. New in 0.1.3: the wallet uses the public BBC RPC by default, with a Local Node option; staking support for staking.blazarforce.net; multi-account support is kept; provider events and error codes for dapp builders; security fixes. Tested with Kitty Bastion sign-in, Blazar Bazaar and Blazar Swap. Also available from the Chrome Web Store. Load unpacked: download the zip and check the SHA-256, unzip it (manifest.json is at the top of the folder), open chrome://extensions, turn on Developer mode, click Load unpacked, and select that folder. Default RPC is the public BBC RPC at https://rpc.blazarforce.net/rpc. Local Node uses http://127.0.0.1:8645/rpc. The zip manifest version is 0.1.3. Privacy policy: https://blazarforce.net/blazar-extension-privacy.html. Release page: https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/tag/extension-v0.1.3-beta",
    downloads: [
      { label: "Download Chrome extension", href: B + "blazar-wallet-extension-0.1.3-beta.zip", sha256: "dadf9da90188509878a4d4f00af0d7d6ef4588491cad086465feca922d2b2995" }
    ],
    links: [
      { label: "SHA256SUMS.txt", href: B + "SHA256SUMS.txt" },
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/odmedleojamhcpddlkibobjdjcfpgagc" },
      { label: "Release page", href: "https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/tag/extension-v0.1.3-beta" },
      { label: "Developer guide", href: "https://github.com/cannergtfo-commits/blazar-wallet-downloads/blob/main/extension-docs/DEVELOPERS.md" },
      { label: "Privacy policy", href: "blazar-extension-privacy.html" }
    ]
  });
  // Keep Blazar Wallet 3rd and BBC Mining Pool 4th. Place this card right after the pool.
  var anchor = -1;
  for (var i = 0; i < apps.length - 1; i++) {
    if (apps[i] && apps[i].name === "BBC Mining Pool") anchor = i;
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
