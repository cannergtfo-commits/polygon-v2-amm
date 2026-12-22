/* BBC Mining Pool listing for the Blazar Apps shelf (added December 21, 2026).
   Release v0.1.2 of https://github.com/cannergtfo-commits/bbc-miner-pool
   Pool miner for pool.blazarforce.net (Stratum pool.blazarforce.net:3333, 0% pool fee).
   SHA-256 values are from the release's SHA256SUMS.txt.
   Loaded after blazar-wallet.js so Blazar Wallet keeps its 3rd place on the shelf.
   This card is then moved to 4th on the shelf (owner request, December 21, 2026). */
(function () {
  var B = "https://github.com/cannergtfo-commits/bbc-miner-pool/releases/download/v0.1.2/";
  (window.SEALFORGE_APPS = window.SEALFORGE_APPS || []).push({
    name: "BBC Mining Pool",
    kind: "tool",
    platform: "Windows / Linux",
    icon: "bbc-icon.png",
    version: "0.1.2 beta",
    updated: "December 21, 2026",
    summary: "Mine BBC with the BBC mining pool at pool.blazarforce.net on Windows or Linux, using an OpenCL GPU or your CPU.",
    hint: "Unzip, run start-pool-miner, paste your BBC payout address, then click Start.",
    notes: "Beta · AI security-reviewed, not independently audited. Unsigned prerelease: check the download against the SHA-256 below and against SHA256SUMS.txt on the release page before running it. Each download has the pool miner app, the command-line pool miner, a launcher and a README. The app connects to pool.blazarforce.net:3333 with one-click defaults (pool fee 0%): paste your bbc1q... payout address and click Start. You do not need to run your own node to mine on the pool. Leave the console or terminal window open while you mine; closing it stops the miner. CPU mining is easy to start but slow to earn. Live stats and payouts: https://pool.blazarforce.net/. Mainnet genesis id below; compare it with your chain's genesis if you run a node.",
    license: "MIT",
    genesis: "738bb68601a098ef8b43da612ea0ffd414ddccbb2d5372c822780c050f2991bd",
    downloads: [
      { label: "Download Windows", href: B + "bbc-pool-miner-windows-x86_64.zip", sha256: "0439c129e718bd59185ef62b735dbc46d34a71540ba1c8b07e8d621a65ec20e8" },
      { label: "Download Linux", href: B + "bbc-pool-miner-linux-x86_64.tar.gz", sha256: "54be3234fd0504d1edb647bb9779dbb68d6913874041b272d4eeb5330e788feb" }
    ],
    links: [
      { label: "Pool dashboard", href: "https://pool.blazarforce.net/" },
      { label: "SHA256SUMS.txt", href: B + "SHA256SUMS.txt" },
      { label: "Release page", href: "https://github.com/cannergtfo-commits/bbc-miner-pool/releases/tag/v0.1.2" }
    ]
  });

  // Show the BBC Mining Pool card 4th on the shelf, right after Blazar Wallet
  // (owner request, December 21, 2026). Only this card moves; every other card keeps its relative order.
  var apps = window.SEALFORGE_APPS;
  var i = apps.length - 1;
  if (apps[i] && apps[i].name === "BBC Mining Pool" && apps.length > 4) {
    apps.splice(3, 0, apps.pop());
  }
})();
