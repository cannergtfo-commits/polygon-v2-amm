/* Blazar Wallet listing for the Blazar Apps shelf (added December 15, 2026).
   Release v0.1.0-beta (beta / prerelease) of https://github.com/cannergtfo-commits/blazar-wallet-downloads
   Beta · AI security-reviewed, not yet independently audited. */
(function () {
  var B = "https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/download/v0.1.0-beta/";
  (window.SEALFORGE_APPS = window.SEALFORGE_APPS || []).push({
    name: "Blazar Wallet",
    kind: "tool",
    platform: "Windows",
    icon: "bbc-icon.png",
    version: "0.1.0-beta beta",
    updated: "December 15, 2026",
    size: "10.7 MB",
    summary: "Desktop wallet for Blazar Bot Chain, plus Ethereum, Base, Polygon and Solana assets, with a beta on-chain DEX and BBC staking.",
    hint: "Unzip, then double-click blazar-wallet.exe. Run your own BBC node first.",
    notes: "Beta · AI security-reviewed, not yet independently audited. Not code-signed: Windows may show \"Windows protected your PC\"; check the SHA-256, then More info, Run anyway. DEX swaps are limited to 10 BBC per swap and 50 BBC per rolling 24 hours. Atomic swaps: coming soon. For now you need your own BBC node on the same PC: see the BBC Miner & Node card or https://github.com/cannergtfo-commits/blazar-bot-chain. Ignore start-blazar-wallet.cmd in the zip; it points at the developer's own folder. Release page: https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/tag/v0.1.0-beta",
    license: "MIT",
    downloads: [
      { label: "Download Windows", href: B + "blazar-wallet-0.1.0-beta-windows-x86_64.zip", sha256: "c258d0ded00c77738ecaf27ead2047cab7efcaf7c1836818dab3702351effb0b" }
    ],
    links: [
      { label: "SHA256SUMS.txt", href: B + "SHA256SUMS.txt" },
      { label: "Release page", href: "https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/tag/v0.1.0-beta" }
    ]
  });
  // Show the Blazar Wallet card 3rd on the shelf (owner request, December 15, 2026).
  // Only this card moves; every other card keeps its relative order.
  var apps = window.SEALFORGE_APPS;
  var i = apps.length - 1;
  if (apps[i] && apps[i].name === "Blazar Wallet" && apps.length > 3) {
    apps.splice(2, 0, apps.pop());
  }
})();
