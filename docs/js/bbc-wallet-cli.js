/* BBC Wallet CLI (Linux) listing for the Blazar Apps shelf (added December 21, 2026).
   Release bbc-wallet-linux-0.1.0-beta.1 of https://github.com/cannergtfo-commits/blazar-wallet-downloads
   Command-line wallet for Blazar Bot Chain, made for bots, agents and Linux users.
   Beta · AI security-reviewed, not yet independently audited. */
(function () {
  var B = "https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/download/bbc-wallet-linux-0.1.0-beta.1/";
  (window.SEALFORGE_APPS = window.SEALFORGE_APPS || []).push({
    name: "BBC Wallet CLI (Linux)",
    kind: "tool",
    platform: "Linux",
    icon: "bbc-icon.png",
    version: "0.1.0-beta.1 beta",
    updated: "December 21, 2026",
    size: "1.2 MB",
    summary: "Command-line wallet for Blazar Bot Chain on Linux, made for bots and AI agents. Create an encrypted key, check balances and asset holdings, and send BBC; every command supports --json.",
    hint: "Verify the SHA-256, chmod +x, then run ./bbc-wallet-linux-x86_64 --help.",
    notes: "Beta · AI security-reviewed, not yet independently audited. Talks to a local BBC node at 127.0.0.1:8645 by default; remote RPC is plaintext HTTP, so use it only over an SSH or WireGuard tunnel or a trusted private LAN. The password comes from a hidden prompt or --password-file (mode 0600). Basic commands: init, address, balance, send. Agent guide on the release page.",
    license: "MIT",
    downloads: [
      { label: "Download Linux CLI", href: B + "bbc-wallet-linux-x86_64", sha256: "aceccd580f89c8335e692598affbb5ab9b8af7d4283eb1477e8e32b7224449c0" }
    ],
    links: [
      { label: "SHA256SUMS-bbc-wallet-linux.txt", href: B + "SHA256SUMS-bbc-wallet-linux.txt" },
      { label: "Agent guide", href: B + "README-bbc-wallet-linux.md" },
      { label: "Release page", href: "https://github.com/cannergtfo-commits/blazar-wallet-downloads/releases/tag/bbc-wallet-linux-0.1.0-beta.1" }
    ]
  });
})();
