/* BBC Miner 2 listing for the Blazar Apps shelf (prepared December 29, 2026).
   Mines to the existing pool at pool.blazarforce.net, same as the BBC Mining Pool card.
   The card is moved to the top of the shelf (owner request, December 29, 2026). */
(function () {
  var B = "https://github.com/cannergtfo-commits/bbc-miner-pool/releases/download/v0.2.1/";
  var WIN_SHA = "7409475e002a05ff3af6fde79a484829fcf53a8d8a374208dd766ad0b445ab95";
  var LIN_SHA = "cced00d7bad4c40b82e918c373ac9ef1dc6c12c75003e14e076c6c76cb0e9105";
  var apps = (window.SEALFORGE_APPS = window.SEALFORGE_APPS || []);
  apps.push({
    name: "BBC Miner 2",
    kind: "tool",
    platform: "Windows / Linux",
    icon: "bbc-miner-2-icon.png",
    version: "0.2.1 beta",
    updated: "January 1, 2027",
    summary: "The new BBC pool miner with a GPU usage slider, gold and classic themes, and a built-in wallet with live send and receive. Mines on Windows or Linux. Pool picker: Pool #1 0% / Pool #2 0.1%.",
    hint: "Unzip, run start-pool-miner, paste your BBC payout address or create a wallet in the Wallet panel, then click Start.",
    notes: "Beta, not code-signed: check the download against the SHA-256 below and against SHA256SUMS.txt on the release page before running it. GPU usage slider: choose how much of your GPU or CPU the miner uses, with presets for 10%, 25%, 50%, 80% and 100%, and pause mining without closing the app. Themes: gold by default, or switch to the classic purple look with the Gold / Classic toggle; your choice is remembered. Built-in wallet: create a new wallet or import an existing encrypted key file (same format as the solo miner and the Blazar Wallet extension), see your receive address with a QR code, and watch your balance and recent activity update live. Send BBC from the Wallet panel: every send is simulated first and shown on a confirm screen before it goes out, through the public node https://rpc.blazarforce.net/rpc, so you do not need to run your own node. Back up your wallet file and password; there is no recovery. Mines to pool.blazarforce.net like the BBC Mining Pool app. Leave the console or terminal window open while you mine. Live stats and payouts: https://pool.blazarforce.net/.",
    license: "MIT",
    genesis: "738bb68601a098ef8b43da612ea0ffd414ddccbb2d5372c822780c050f2991bd",
    shots: [
      "bbc-miner-2/gold-theme.jpg",
      "bbc-miner-2/wallet-gold.jpg",
      "bbc-miner-2/classic-theme.jpg"
    ],
    downloads: [
      { label: "Download Windows", href: B + "bbc-pool-miner-windows-x86_64.zip", sha256: WIN_SHA },
      { label: "Download Linux", href: B + "bbc-pool-miner-linux-x86_64.tar.gz", sha256: LIN_SHA }
    ],
    links: [
      { label: "Pool dashboard", href: "https://pool.blazarforce.net/" },
      { label: "SHA256SUMS.txt", href: B + "SHA256SUMS.txt" },
      { label: "Release page", href: "https://github.com/cannergtfo-commits/bbc-miner-pool/releases/tag/v0.2.1" }
    ]
  });

  // Show BBC Miner 2 first on the shelf (owner request, December 29, 2026).
  // Only this card moves; every other card keeps its relative order.
  var me = apps.length - 1;
  if (me > 0 && apps[me] && apps[me].name === "BBC Miner 2") {
    apps.unshift(apps.pop());
  }
})();
