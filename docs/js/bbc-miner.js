/* BBC Miner & Node listing for the BlazarSwap shelf (added December 13, 2026).
   Release v0.1.0-beta.1 (beta / prerelease) of https://github.com/cannergtfo-commits/blazar-bot-chain
   The card buttons download starter packs (node + miner app + miner, with a mainnet node.toml
   and launchers). A bare bbc-node with no config runs regtest, so the packs are the easy path.
   Linux GPU packs include the Linux CPU (musl) node, which is the node for Linux GPU users.
   Individual file SHA-256 values are from the release's SHA256SUMS; pack hashes are in
   downloads/bbc/0.1.0-beta.1/STARTER-SHA256SUMS. */
(function () {
  var B = "https://github.com/cannergtfo-commits/blazar-bot-chain/releases/download/v0.1.0-beta.1/";
  var P = "downloads/bbc/0.1.0-beta.1/";
  var WIN_NODE = "72bd567d3e4391b5ab3c68583cc054b081bf6526bb76fc6682c19aff039b93c0";
  var LIN_NODE = "9c5ca363e330ef0540b13454c76c8a3fe9705f67341b153ccbdd4910a9c5d792";
  (window.SEALFORGE_APPS = window.SEALFORGE_APPS || []).push({
    name: "BBC Miner & Node (Blazar Bot Chain)",
    kind: "tool",
    platform: "Windows / Linux",
    icon: "bbc-icon.png",
    version: "0.1.0-beta.1 beta",
    updated: "December 13, 2026",
    summary: "Run your own Blazar Bot Chain node and mine BBC on Windows or Linux. Fair launch, post-quantum signatures, built-in wallet.",
    hint: "Unzip, run setup, then open BBC Node and BBC Miner from your desktop.",
    notes: "Each starter pack has the node, the miner app, the command-line miner, a mainnet node.toml, launchers, a setup script for desktop shortcuts and a README. Beta (prerelease), not code-signed: check the pack against its SHA-256 below, and check that your node's genesis id matches the mainnet genesis id below. Linux GPU users: the GPU pack includes the Linux CPU node. Back up your wallet file and password; there is no recovery. Quick start and source: https://github.com/cannergtfo-commits/blazar-bot-chain. Techno's wallet app: coming soon.",
    license: "MIT",
    genesis: "738bb68601a098ef8b43da612ea0ffd414ddccbb2d5372c822780c050f2991bd",
    packs: [
      { label: "Windows · Node + App", href: P + "BBC-Miner-Node-Windows-0.1.0-beta.1.zip", sha256: "b50e4b0341b035919c58901c621901a3560dd06c662ff8b4c8f69cc8738dfdaf" },
      { label: "Linux · Node + App", href: P + "BBC-Miner-Node-Linux-CPU-0.1.0-beta.1.tar.gz", sha256: "d5e4f00cac4bad0522a73736f8581dce1390b58279e31e40295a9956ea661d5c" },
      { label: "Linux GPU · Node + App", href: P + "BBC-Miner-Node-Linux-GPU-0.1.0-beta.1.tar.gz", sha256: "9ad87804d028b69fc22cc66579259e1bac64bdaab0ed3b5fb50c128a1ef758ab" }
    ],
    advancedLabel: "Individual files (advanced)",
    advancedNote: "A bare bbc-node with no config runs regtest, not mainnet. Use the starter pack, or run bbc-node --config node.toml (network = \"mainnet\") or bbc-node --network mainnet.",
    downloads: [
      { group: "Windows", label: "1. Node", href: B + "bbc-node-windows-x86_64.exe", sha256: WIN_NODE },
      { group: "Windows", label: "2. Miner app", href: B + "bbc-miner-ui-windows-x86_64.exe", sha256: "80fee61bc392cfd238bcd5dde3cfb3b828599e654adfb0c57e65f2fc3f817e48" },
      { group: "Windows", label: "3. Miner (command line)", href: B + "bbc-miner-windows-x86_64.exe", sha256: "3d6b019716da156f2e10d757a6373ca25ac501e13963e372fa43db39c4965ddf" },
      { group: "Linux", label: "1. Node", href: B + "bbc-node-linux-x86_64-musl-cpu", sha256: LIN_NODE },
      { group: "Linux", label: "2. Miner app", href: B + "bbc-miner-ui-linux-x86_64-musl-cpu", sha256: "fecbfb1c5a79bf360a2ea2de32ee36d882d4a0e69c0e2b7b67785b41411a5b7c" },
      { group: "Linux", label: "3. Miner (command line)", href: B + "bbc-miner-linux-x86_64-musl-cpu", sha256: "4bd715ccc2a0e7c68c89da7a9e0d2156903391e410339c1828c35a5f0a6a3ff9" },
      { group: "Linux GPU", label: "1. Node (CPU build)", href: B + "bbc-node-linux-x86_64-musl-cpu", sha256: LIN_NODE },
      { group: "Linux GPU", label: "2. Miner app", href: B + "bbc-miner-ui-linux-x86_64-gnu-gpu", sha256: "360bc9c940f35fa13761d5c79ee17ffff997dd2776df56e6e011dd13b4921ba4" },
      { group: "Linux GPU", label: "3. Miner (command line)", href: B + "bbc-miner-linux-x86_64-gnu-gpu", sha256: "f68eb4f79b6f4712a272cc9e4ba7fa0a46e6360a586fb3e99ec50f010005f5c1" }
    ],
    links: [
      { label: "SHA256SUMS", href: B + "SHA256SUMS" },
      { label: "Starter pack hashes", href: P + "STARTER-SHA256SUMS" },
      { label: "Release page", href: "https://github.com/cannergtfo-commits/blazar-bot-chain/releases/tag/v0.1.0-beta.1" }
    ]
  });
  // Show the BBC card first on the shelf for now (owner request, December 13, 2026).
  window.SEALFORGE_APPS.unshift(window.SEALFORGE_APPS.pop());
})();
