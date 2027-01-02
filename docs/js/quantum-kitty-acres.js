/* Quantum Kitty Acres listing for the Blazar Apps shelf (January 1, 2027). */
(function () {
  var REPO = "https://github.com/cannergtfo-commits/quantum-kitty-acres";
  var B = REPO + "/releases/download/v1.3.2/";
  var apps = (window.SEALFORGE_APPS = window.SEALFORGE_APPS || []);
  apps.push({
    name: "Quantum Kitty Acres",
    kind: "game",
    platform: "Windows",
    icon: "quantum-kitty-acres-icon.svg",
    version: "1.3.2 beta",
    updated: "January 1, 2027",
    summary: "An idle farming game: help your space kitties grow crops, expand the garden and deliver orders. Optional BBC mining through pool 2 is off until you start it.",
    hint: "Extract the whole zip and run QuantumKittyAcres.exe. The game opens in your browser.",
    notes: "Beta · AI security-reviewed, not yet independently audited. Mining is easy to start and slow to earn; pool 2 pays mined BBC to the bbc1 address you enter. 25% is the default and recommended setting, and you can choose up to 95%. Higher settings run hotter. Kitty points and QK are in-game rewards. QK payouts are live, capped and in beta. The QK shop offers specialty kitties and sci-fi crops; shop payments go to the QKA treasury, which funds player rewards. This build is unsigned, and Windows SmartScreen may warn you.",
    downloads: [
      { label: "Download for Windows", href: B + "QuantumKittyAcres-v1.3.2-public.zip", sha256: "5d1629d42fc77ebbdead55325e843ea9beae191b898b3b7f9501a4409e2d23bb" }
    ],
    links: [
      { label: "GitHub", href: REPO },
      { label: "SHA256SUMS", href: B + "SHA256SUMS" },
      { label: "Release page", href: REPO + "/releases/tag/v1.3.2" }
    ]
  });

  // Add the repository link to the shelf card itself.
  window.addEventListener("DOMContentLoaded", function () {
    var grid = document.getElementById("appGrid");
    if (!grid) return;
    function addLink() {
      grid.querySelectorAll(".app-card").forEach(function (card) {
        var name = card.querySelector(".app-copy > b");
        var actions = card.querySelector(".app-actions");
        if (!name || !actions || name.textContent !== "Quantum Kitty Acres" || actions.querySelector('[data-qka-repo]')) return;
        var a = document.createElement("a");
        a.className = "ghost";
        a.href = REPO;
        a.textContent = "GitHub";
        a.setAttribute("data-qka-repo", "");
        actions.insertBefore(a, actions.querySelector("button"));
      });
    }
    addLink();
    new MutationObserver(addLink).observe(grid, { childList: true });
  });
})();
