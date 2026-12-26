/* BBC section for the Blazar Apps shelf (added December 21, 2026, owner request).
   Adds a "BBC" chip next to All / Games / Tools that shows only the Blazar Bot Chain apps.
   Every BBC app stays in All in its current shelf order.
   Loaded after sealforge.js. It does not change sealforge.js, sealforge-catalog.js or
   blazar-wallet.js: it drives the existing chips and hides non-BBC cards after each render.
   Link straight to the section with blazar-apps.html#bbc. */
(function () {
  var row = document.getElementById("kindRow");
  var grid = document.getElementById("appGrid");
  var empty = document.getElementById("emptyHall");
  var count = document.getElementById("appCount");
  if (!row || !grid) return;

  // BBC apps by exact shelf name, plus any future title whose name starts with "BBC".
  var BBC_NAMES = ["BBC Miner & Node (Blazar Bot Chain)", "Blazar Wallet", "BBC Mining Pool", "Blazar Wallet — Chrome Extension", "Blazar Wallet — Android (APK)"];
  function isBbc(name) {
    name = String(name || "").trim();
    return BBC_NAMES.indexOf(name) !== -1 || /^BBC\b/.test(name);
  }

  var chip = document.createElement("button");
  chip.type = "button";
  chip.setAttribute("data-bbc", "1");
  chip.setAttribute("aria-pressed", "false");
  chip.textContent = "BBC";
  row.appendChild(chip);

  var active = false;
  var syncing = false;

  function apply() {
    if (!active) return;
    var shown = 0;
    Array.prototype.forEach.call(grid.querySelectorAll(".app-card"), function (card) {
      var title = card.querySelector(".app-copy b");
      var keep = isBbc(title ? title.textContent : "");
      card.hidden = !keep;
      if (keep) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
    if (count) count.textContent = shown === 1 ? "1 title" : shown + " titles";
    chip.classList.add("on");
    chip.setAttribute("aria-pressed", "true");
    row.querySelectorAll("[data-kind]").forEach(function (el) { el.classList.remove("on"); });
  }

  function showAllThenApply() {
    // Let the shelf's own logic render the full list (search text still applies),
    // then keep only the BBC cards.
    var all = row.querySelector('[data-kind="all"]');
    syncing = true;
    if (all) all.click();
    syncing = false;
    active = true;
    apply();
  }

  function setHash(on) {
    var h = (location.hash || "").toLowerCase();
    try {
      if (on && h !== "#bbc") history.replaceState(null, "", location.pathname + location.search + "#bbc");
      else if (!on && h === "#bbc") history.replaceState(null, "", location.pathname + location.search);
    } catch (e) {}
  }

  chip.addEventListener("click", function () {
    showAllThenApply();
    setHash(true);
  });

  // Any existing chip (All / Games / Tools) leaves the BBC section.
  row.addEventListener("click", function (ev) {
    if (syncing || !active) return;
    var btn = ev.target.closest("[data-kind]");
    if (!btn) return;
    active = false;
    chip.classList.remove("on");
    chip.setAttribute("aria-pressed", "false");
    setHash(false);
    // The observer may already have hidden non-BBC cards during this chip's render;
    // render the chosen chip again now that the BBC section is off.
    syncing = true;
    btn.click();
    syncing = false;
  });

  // Re-apply after the shelf re-renders (search typing, download counts arriving).
  new MutationObserver(function () { apply(); }).observe(grid, { childList: true });

  function fromHash() {
    if ((location.hash || "").toLowerCase() === "#bbc") {
      showAllThenApply();
    } else if (active) {
      active = false;
      chip.classList.remove("on");
      chip.setAttribute("aria-pressed", "false");
      var all = row.querySelector('[data-kind="all"]');
      syncing = true;
      if (all) all.click();
      syncing = false;
    }
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
