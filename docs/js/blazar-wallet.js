/* Blazar Wallet listing for the Blazar Apps shelf (added December 15, 2026).
   Release v0.2.0-beta.1 (beta / prerelease) of https://github.com/cannergtfo-commits/blazar-wallet-downloads
   Beta · AI security-reviewed, not yet independently audited. */
(function () {
  var B = "https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/download/v0.2.0-beta.1/";
  (window.SEALFORGE_APPS = window.SEALFORGE_APPS || []).push({
    name: "Blazar Wallet",
    kind: "tool",
    platform: "Windows",
    icon: "bbc-icon.png",
    version: "0.2.0-beta.1 beta",
    updated: "December 25, 2026",
    size: "10.2 MB",
    summary: "Desktop wallet for Blazar Bot Chain, plus Ethereum, Base, Polygon and Solana assets. New Arcade tab with Kitty Bastion (live QK rewards and in-game purchases), a beta on-chain DEX, and a live transaction tracker.",
    hint: "Unzip, then double-click blazar-wallet.exe or start-blazar-wallet.cmd. Run your own BBC node first.",
    notes: "Beta · AI security-reviewed, not yet independently audited. Not code-signed: Windows may show \"Windows protected your PC\"; check the SHA-256, then More info, Run anyway. DEX swaps are limited to 10 BBC per swap and 50 BBC per rolling 24 hours. Simplified mainnet atomic swaps for BBC/POL and BBC/Base USDC; SOL atomic swaps: coming soon. For now you need your own BBC node on the same PC: see the BBC Miner & Node card or https://github.com/cannergtfo-commits/blazar-bot-chain. This zip does not include game-dist and manifest.json, so the Arcade shows Kitty Bastion as not enabled; the rest of the wallet works normally. Release page: https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/tag/v0.2.0-beta.1",
    license: "MIT",
    downloads: [
      { label: "Download Windows", href: B + "blazar-wallet-0.2.0-beta.1-windows-x86_64.zip", sha256: "15a1af6024acec2ec5ce173d116800427a87ff6c9ee17bf46f892b2800c5eec4" }
    ],
    links: [
      { label: "SHA256SUMS.txt", href: B + "SHA256SUMS.txt" },
      { label: "Release page", href: "https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/tag/v0.2.0-beta.1" }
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
