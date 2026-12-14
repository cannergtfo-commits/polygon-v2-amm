(function () {
  var inApp = navigator.userAgent.indexOf("BlazarSwapApp") !== -1;
  // Optional per-platform downloads: downloads: [{ label, href, sha256, group }].
  // Entries without that array (every Android title) render exactly as before.
  // Draft entries (draft: true) stay hidden unless the page is opened with ?draft=1.
  var showDrafts = /[?&]draft=1(?:&|$)/.test(location.search);
  var APPS = (window.SEALFORGE_APPS || []).filter(function (app) {
    if (app.draft && !showDrafts) return false;
    if (!inApp) return true;
    return app.file !== "BlazarForce.apk" && app.name !== "Blazar Force";
  });
  var state = { q: "", kind: "all" };
  var grid = document.getElementById("appGrid");
  var empty = document.getElementById("emptyHall");
  var count = document.getElementById("appCount");
  var sheet = document.getElementById("sheet");
  var q = document.getElementById("storeSearch");

  function kindLabel(kind) {
    if (kind === "game") return "Game";
    if (kind === "tool") return "Tool";
    return "App";
  }
  function matches(app) {
    if (state.kind !== "all" && app.kind !== state.kind) return false;
    var needle = state.q.trim().toLowerCase();
    if (!needle) return true;
    return (app.name + " " + (app.summary || "") + " " + kindLabel(app.kind)).toLowerCase().indexOf(needle) !== -1;
  }
  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return "&#" + c.charCodeAt(0) + ";";
    });
  }
  function hrefFor(app) {
    return app.href || ("apks/" + app.file);
  }
  function builds(app) {
    return Array.isArray(app.downloads) && app.downloads.length ? app.downloads : null;
  }
  // Optional starter packs: packs: [{ label, href, sha256 }]. Card buttons use the packs
  // when present; the individual downloads then appear in Details only.
  function packs(app) {
    return Array.isArray(app.packs) && app.packs.length ? app.packs : null;
  }
  // Card buttons: items marked card: true (labelled "Group · Label"), else one per group
  // (first item of each group), or one per download.
  function cardBuilds(list) {
    var picked = list.filter(function (d) { return d.card; });
    if (picked.length) {
      return picked.map(function (d) {
        return { label: (d.group ? d.group + " · " : "") + (d.cardLabel || d.label || "Download"), href: d.href };
      });
    }
    var seen = {};
    return list.filter(function (d) {
      if (!d.group) return true;
      if (seen[d.group]) return false;
      seen[d.group] = true;
      return true;
    }).map(function (d) { return { label: d.group || d.label, href: d.href }; });
  }
  function pulls(app) {
    if (typeof app.downloads !== "number") return "";
    var n = app.downloads.toLocaleString();
    return app.downloads === 1 ? "1 download" : n + " downloads";
  }
  function metaLine(app, withDate) {
    var bits = [app.platform || "", kindLabel(app.kind), app.version ? "v" + app.version : "", app.size || ""];
    if (withDate && app.updated) bits.push(app.updated);
    var got = pulls(app);
    if (got) bits.push(got);
    return bits.filter(Boolean).join(" · ");
  }
  function card(app) {
    var wrap = document.createElement("article");
    wrap.className = "app-card";
    var art = document.createElement("button");
    art.type = "button";
    art.className = "app-art";
    art.innerHTML = '<img src="' + esc(app.icon) + '" alt="" />';
    art.addEventListener("click", function () { openSheet(app); });
    var body = document.createElement("div");
    body.className = "app-body";
    var actions = '<div class="app-actions">';
    if (app.play) actions += '<a class="connect" href="' + esc(app.play) + '">Play in browser</a>';
    var list = packs(app) || builds(app);
    if (list) {
      (packs(app) ? list.map(function (d) { return { label: d.label, href: d.href }; }) : cardBuilds(list)).forEach(function (d) {
        actions += '<a class="' + (app.play ? 'ghost' : 'connect') + '" href="' + esc(d.href || "#") + '">' + esc(d.label || "Download") + "</a>";
      });
    } else if (app.href || app.file) actions += '<a class="' + (app.play ? 'ghost' : 'connect') + '" href="' + esc(hrefFor(app)) + '">Download APK</a>';
    actions += '<button class="ghost" type="button">Details</button></div>';
    body.innerHTML =
      '<div class="app-copy"><b>' + esc(app.name) + "</b><small>" + esc(metaLine(app, false)) + "</small><em>" + esc(app.summary) + "</em>" +
      (app.hint ? '<em class="app-hint">' + esc(app.hint) + "</em>" : "") + "</div>" +
      actions;
    body.querySelector("button").addEventListener("click", function () { openSheet(app); });
    wrap.appendChild(art);
    wrap.appendChild(body);
    return wrap;
  }
  function render() {
    var list = APPS.filter(matches);
    grid.innerHTML = "";
    list.forEach(function (app) { grid.appendChild(card(app)); });
    empty.hidden = list.length !== 0;
    count.textContent = list.length === 1 ? "1 title" : list.length + " titles";
  }
  function openSheet(app) {
    document.getElementById("sheetArt").src = app.icon || "";
    document.getElementById("sheetName").textContent = app.name;
    document.getElementById("sheetMeta").textContent = metaLine(app, true);
    document.getElementById("sheetSummary").textContent = app.summary || "";
    var hint = document.getElementById("sheetHint");
    if (hint) {
      hint.textContent = app.hint || "";
      hint.hidden = !app.hint;
    }
    document.getElementById("sheetNotes").textContent = app.notes || "";
    document.getElementById("sheetKind").textContent = kindLabel(app.kind);
    var shots = document.getElementById("sheetShots");
    if (shots) {
      shots.innerHTML = "";
      (app.shots || []).forEach(function (src) {
        var img = document.createElement("img");
        img.src = src;
        img.alt = app.name + " screenshot";
        img.loading = "lazy";
        shots.appendChild(img);
      });
      shots.hidden = !(app.shots && app.shots.length);
    }
    var hash = document.getElementById("sheetHash");
    var list = builds(app);
    var extra = document.getElementById("sheetDownloads");
    if (extra) {
      extra.innerHTML = "";
      extra.hidden = true;
    }
    var pk = packs(app);
    if (list) {
      var lines = [];
      if (pk) {
        pk.forEach(function (d) { lines.push((d.label || "Download") + "  ·  SHA-256  " + (d.sha256 || "")); });
        lines.push("");
        if (app.advancedLabel) lines.push(app.advancedLabel);
      }
      list.forEach(function (d) {
        lines.push((d.group ? d.group + " · " : "") + (d.label || "Download") + "  ·  SHA-256  " + (d.sha256 || ""));
      });
      if (app.genesis) lines.push("Mainnet genesis id  " + app.genesis);
      hash.hidden = false;
      hash.textContent = lines.join("\n");
      hash.style.whiteSpace = "pre-line";
    } else if (app.sha256) {
      hash.hidden = false;
      hash.textContent = "SHA-256  " + app.sha256;
      hash.style.whiteSpace = "";
    } else hash.hidden = true;
    var dl = document.getElementById("sheetDownload");
    if (list) {
      dl.hidden = true;
      dl.removeAttribute("href");
      if (extra) {
        function heading(text, cls) {
          var h = document.createElement("p");
          h.className = cls;
          h.textContent = text;
          extra.appendChild(h);
        }
        if (pk) {
          pk.forEach(function (d) {
            var a = document.createElement("a");
            a.className = "connect";
            a.href = d.href || "#";
            a.textContent = d.label || "Download";
            extra.appendChild(a);
          });
          if (app.advancedLabel) heading(app.advancedLabel, "sheet-sub");
          if (app.advancedNote) heading(app.advancedNote, "sheet-warn");
        }
        list.forEach(function (d) {
          var a = document.createElement("a");
          a.className = pk ? "ghost" : "connect";
          a.href = d.href || "#";
          a.textContent = (d.group ? d.group + " " : "") + (d.label || "Download");
          extra.appendChild(a);
        });
        (app.links || []).forEach(function (l) {
          var a = document.createElement("a");
          a.className = "ghost";
          a.href = l.href;
          a.textContent = l.label;
          extra.appendChild(a);
        });
        extra.hidden = false;
      }
    } else if (app.href || app.file) {
      dl.hidden = false;
      dl.href = hrefFor(app);
      dl.removeAttribute("download");
    } else {
      dl.hidden = true;
      dl.removeAttribute("href");
    }
    var play = document.getElementById("sheetPlay");
    if (app.play) {
      play.hidden = false;
      play.href = app.play;
    } else {
      play.hidden = true;
      play.removeAttribute("href");
    }
    sheet.showModal();
  }
  document.getElementById("sheetClose").addEventListener("click", function () { sheet.close(); });
  sheet.addEventListener("click", function (ev) { if (ev.target === sheet) sheet.close(); });
  q.addEventListener("input", function () { state.q = q.value; render(); });
  document.getElementById("kindRow").addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-kind]");
    if (!btn) return;
    state.kind = btn.getAttribute("data-kind");
    document.querySelectorAll("[data-kind]").forEach(function (el) { el.classList.toggle("on", el === btn); });
    render();
  });
  function loadCounts() {
    fetch("https://api.github.com/repos/cannergtfo-commits/polygon-v2-amm/releases?per_page=100", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(function (res) { return res.ok ? res.json() : []; })
      .then(function (rels) {
        if (!Array.isArray(rels)) return;
        APPS.forEach(function (app) {
          if (!app.match || builds(app)) return;
          var total = 0;
          var seen = false;
          rels.forEach(function (rel) {
            (rel.assets || []).forEach(function (asset) {
              if (String(asset.name || "").indexOf(app.match) === 0) {
                total += asset.download_count || 0;
                seen = true;
              }
            });
          });
          if (seen) app.downloads = total;
        });
        render();
        if (sheet.open) {
          var name = document.getElementById("sheetName").textContent;
          var open = null;
          for (var i = 0; i < APPS.length; i++) if (APPS[i].name === name) open = APPS[i];
          if (open) document.getElementById("sheetMeta").textContent = metaLine(open, true);
        }
      })
      .catch(function () {});
  }
  function slugOf(name) {
    return String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  var HASH_ALIASES = { folio: "blazar-reader" };
  function openFromHash() {
    var want = decodeURIComponent((location.hash || "").slice(1)).toLowerCase();
    if (!want) return;
    if (HASH_ALIASES[want]) want = HASH_ALIASES[want];
    for (var i = 0; i < APPS.length; i++) if (slugOf(APPS[i].name) === want) { openSheet(APPS[i]); return; }
  }
  // Hero kicker: stays "Android" unless a visible entry names another platform.
  (function () {
    var kicker = document.getElementById("storeKicker");
    if (!kicker) return;
    var names = ["Android"];
    APPS.forEach(function (app) {
      String(app.platform || "").split(/\s*\/\s*|\s*·\s*/).forEach(function (n) {
        if (n && names.indexOf(n) === -1) names.push(n);
      });
    });
    kicker.textContent = names.join(" · ");
  })();
  render();
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
  loadCounts();
})();
