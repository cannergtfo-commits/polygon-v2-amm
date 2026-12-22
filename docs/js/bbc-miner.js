/* BBC Miner & Node listing for the BlazarSwap shelf (added December 13, 2026).
   Release v0.1.0-beta.2 (beta / prerelease) of https://github.com/cannergtfo-commits/blazar-bot-chain
   The card buttons download starter packs (node + miner app + miner, with a mainnet node.toml
   and launchers). v0.1.0-beta.2 improves seed reconnect, fork rejoin and sync; no hard fork.
   The pack node.toml lists both public seeds (64.23.185.55:18645 and 146.190.24.206:18645). A bare bbc-node with no config runs regtest, so the packs are the easy path.
   Linux GPU packs include the Linux CPU (musl) node, which is the node for Linux GPU users.
   Individual file SHA-256 values are from the release's SHA256SUMS; pack hashes are in
   downloads/bbc/0.1.0-beta.2/STARTER-SHA256SUMS. */
(function () {
  var B = "https://github.com/cannergtfo-commits/blazar-bot-chain/releases/download/v0.1.0-beta.2/";
  var P = "downloads/bbc/0.1.0-beta.2/";
  var WIN_NODE = "05d8fb95c58d0e3c697db206a7f8b2a5af2d08b33c0ad8f066a454c28f876e95";
  var LIN_NODE = "a6dc26f0dcd806d970e1dd922ce6807b664cbc56253a46e1f919d861858e1d3a";
  (window.SEALFORGE_APPS = window.SEALFORGE_APPS || []).push({
    name: "BBC Miner & Node (Blazar Bot Chain)",
    kind: "tool",
    platform: "Windows / Linux",
    icon: "bbc-icon.png",
    version: "0.1.0-beta.2 beta",
    updated: "December 21, 2026",
    summary: "Run your own Blazar Bot Chain node and mine BBC on Windows or Linux. Fair launch, post-quantum signatures, built-in wallet.",
    hint: "Unzip, run setup, then open BBC Node and BBC Miner from your desktop.",
    notes: "Each starter pack has the node, the miner app, the command-line miner, a mainnet node.toml, launchers, a setup script for desktop shortcuts and a README. Beta (prerelease), not code-signed, AI security-reviewed, not independently audited: check the pack against its SHA-256 below, and check that your node's genesis id matches the mainnet genesis id below. Linux GPU users: the GPU pack includes the Linux CPU node. Back up your wallet file and password; there is no recovery. Quick start and source: https://github.com/cannergtfo-commits/blazar-bot-chain. CPU mining is easy to start but slow to earn.",
    license: "MIT",
    genesis: "738bb68601a098ef8b43da612ea0ffd414ddccbb2d5372c822780c050f2991bd",
    packs: [
      { label: "Windows · Node + App", href: P + "BBC-Miner-Node-Windows-0.1.0-beta.2.zip", sha256: "dada3803a1b1011929fb8d6cab9f8e4b4514854d80826803bc342818e7245441" },
      { label: "Linux · Node + App", href: P + "BBC-Miner-Node-Linux-CPU-0.1.0-beta.2.tar.gz", sha256: "367e871649f540991548268bf99e7b0ad21963edd49a8ae0e9ab614dc9e42474" },
      { label: "Linux GPU · Node + App", href: P + "BBC-Miner-Node-Linux-GPU-0.1.0-beta.2.tar.gz", sha256: "00eac9adb14a10d1f4599636bbcce0a95c5c8c9ec711c4505a3294272e341a22" }
    ],
    advancedLabel: "Individual files (advanced)",
    advancedNote: "A bare bbc-node with no config runs regtest, not mainnet. Use the starter pack, or run bbc-node --config node.toml (network = \"mainnet\") or bbc-node --network mainnet.",
    downloads: [
      { group: "Windows", label: "1. Node", href: B + "bbc-node-windows-x86_64.exe", sha256: WIN_NODE },
      { group: "Windows", label: "2. Miner app", href: B + "bbc-miner-ui-windows-x86_64.exe", sha256: "f83a56991afb08550f72cfc4494bf09314ec41a1fa9b7bfaa91bdfb6a3f49631" },
      { group: "Windows", label: "3. Miner (command line)", href: B + "bbc-miner-windows-x86_64.exe", sha256: "c09e1ff4b01777fb8175482287ca708b983d88a8f2f5c25ff60708e2e88ce22b" },
      { group: "Linux", label: "1. Node", href: B + "bbc-node-linux-x86_64-musl-cpu", sha256: LIN_NODE },
      { group: "Linux", label: "2. Miner app", href: B + "bbc-miner-ui-linux-x86_64-musl-cpu", sha256: "b0ae2e657331fbe7ccc91ee03cfbcc42dd94161f36459fe42bf06f0ff21dd323" },
      { group: "Linux", label: "3. Miner (command line)", href: B + "bbc-miner-linux-x86_64-musl-cpu", sha256: "576d2ce0984ce791f1b106134d4f6b4b0e8103e25ccbb0bc5e8586f6c25f78f2" },
      { group: "Linux GPU", label: "1. Node (CPU build)", href: B + "bbc-node-linux-x86_64-musl-cpu", sha256: LIN_NODE },
      { group: "Linux GPU", label: "2. Miner app", href: B + "bbc-miner-ui-linux-x86_64-gnu-gpu", sha256: "999899bcfc50d0acd8e30ab3ae135bc75920c7528da4f8736e5b7249b85cccf2" },
      { group: "Linux GPU", label: "3. Miner (command line)", href: B + "bbc-miner-linux-x86_64-gnu-gpu", sha256: "ba4c3b8af3053102359c931fe43942ffffa6f29094b3801d3a68d90667d36e7d" }
    ],
    links: [
      { label: "SHA256SUMS", href: B + "SHA256SUMS" },
      { label: "Starter pack hashes", href: P + "STARTER-SHA256SUMS" },
      { label: "Release page", href: "https://github.com/cannergtfo-commits/blazar-bot-chain/releases/tag/v0.1.0-beta.2" }
    ]
  });
  // Show the BBC card first on the shelf for now (owner request, December 13, 2026).
  window.SEALFORGE_APPS.unshift(window.SEALFORGE_APPS.pop());
})();
