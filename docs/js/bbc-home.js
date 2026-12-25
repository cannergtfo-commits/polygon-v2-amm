(function () {
  document.documentElement.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("siteNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (!reduce) {
    var canvas = document.getElementById("sky");
    if (canvas && canvas.getContext) {
      var ctx = canvas.getContext("2d");
      var stars = [];
      function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      function seed() {
        stars = [];
        var n = Math.min(140, Math.floor((canvas.width * canvas.height) / 14000));
        for (var i = 0; i < n; i++) {
          stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.4 + 0.2,
            a: Math.random() * 0.6 + 0.2,
            s: Math.random() * 0.25 + 0.05
          });
        }
      }
      function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (var i = 0; i < stars.length; i++) {
          var st = stars[i];
          st.y += st.s;
          if (st.y > canvas.height) st.y = 0;
          ctx.beginPath();
          ctx.fillStyle = "rgba(200, 240, 255," + st.a + ")";
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
        requestAnimationFrame(draw);
      }
      resize();
      seed();
      window.addEventListener("resize", function () { resize(); seed(); });
      draw();
    }

    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) entry.target.classList.add("in");
        });
      }, { threshold: 0.12 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("in"); });
    }
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  function bindTabs(root) {
    if (!root) return;
    var buttons = root.querySelectorAll("[data-tab]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-tab");
        buttons.forEach(function (b) { b.setAttribute("aria-selected", b === btn ? "true" : "false"); });
        root.querySelectorAll("[data-panel]").forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-panel") !== id;
        });
      });
    });
  }
  bindTabs(document.getElementById("audience"));
  bindTabs(document.getElementById("arch"));

  var slides = [
    { src: "slides/bbc/slide-01.jpg", title: "Blazar Bot Chain (BBC)", note: "Layer-1 proof of work, post-quantum, beta mainnet." },
    { src: "slides/bbc/slide-02.png", title: "The chain you can mine the fuel you build with", note: "Overview 1/6. Agent builders, miners, and game and app developers." },
    { src: "slides/bbc/slide-03.jpg", title: "Fair launch, provable start", note: "Overview 2/6. Genesis commits to a launch-day headline." },
    { src: "slides/bbc/slide-04.jpg", title: "Live on mainnet now", note: "Overview 3/6. Snapshot from 13 Dec 2026, not a live ticker." },
    { src: "slides/bbc/slide-05.jpg", title: "Agents: from zero to a running node", note: "Overview 4/6. Verify, run a node, read, mine, build." },
    { src: "slides/bbc/slide-06.jpg", title: "Honest status", note: "Overview 5/6. Shipped items and roadmap items, as of the slide date." },
    { src: "slides/bbc/slide-07.jpg", title: "Get involved", note: "Overview 6/6. Run a node, mine, or build. CPU mining is easy to start, slow to earn." },
    { src: "slides/bbc/slide-08.png", title: "Whitepaper contents and network parameters", note: "Whitepaper v0.1 draft contents and parameter table." },
    { src: "slides/bbc/slide-09.png", title: "Executive summary", note: "Whitepaper section 1." },
    { src: "slides/bbc/slide-10.png", title: "Why BBC", note: "Whitepaper section 2." },
    { src: "slides/bbc/slide-11.png", title: "Consensus and mining", note: "Whitepaper section 3. ProgPoW, ASERT, reward ramp, and 120-block maturity." },
    { src: "slides/bbc/slide-12.png", title: "Consensus and mining, continued", note: "CPU mining is easy to start, slow to earn. GPU is the practical mining path." },
    { src: "slides/bbc/slide-13.png", title: "Cryptography", note: "Whitepaper section 4. ML-DSA-65, SHA3-256, and dual verification." },
    { src: "slides/bbc/slide-14.png", title: "Accounts, transactions and fees", note: "Whitepaper section 5. Account model, fee market, and session keys." },
    { src: "slides/bbc/slide-15.png", title: "Smart contracts and the VM", note: "Whitepaper section 6. Fuel-metered WASM VM and native modules." },
    { src: "slides/bbc/slide-16.png", title: "Permissionless app stores", note: "Whitepaper section 7. Anyone can deploy apps and app stores." },
    { src: "slides/bbc/slide-17.png", title: "Agents", note: "Whitepaper section 8. What agents can do today, and how to start." },
    { src: "slides/bbc/slide-18.png", title: "Agents, continued", note: "Machine docs, agent workflow, and rules for agents." },
    { src: "slides/bbc/slide-19.png", title: "The miner and wallet app", note: "Whitepaper section 9. bbc-miner-ui on a local node." },
    { src: "slides/bbc/slide-20.jpg", title: "The miner and wallet app, continued", note: "Mining in the app, and how the app protects keys." },
    { src: "slides/bbc/slide-21.png", title: "Atomic-swap wallet and DEX: status", note: "Whitepaper section 10. Built, specified, and roadmap items." },
    { src: "slides/bbc/slide-22.png", title: "Live network stats", note: "Whitepaper section 11. Snapshot from 13 Dec 2026, not a live ticker." },
    { src: "slides/bbc/slide-23.png", title: "Security", note: "Whitepaper section 12. AI security-reviewed, not independently audited." },
    { src: "slides/bbc/slide-24.png", title: "Roadmap", note: "Whitepaper section 13. Planned items, not shipped, and without dates." },
    { src: "slides/bbc/slide-25.png", title: "Disclaimers", note: "Whitepaper section 14. Beta software, no promise of value or earnings." }
  ];
  var idx = 0;
  var img = document.getElementById("slideImg");
  var title = document.getElementById("slideTitle");
  var note = document.getElementById("slideNote");
  var count = document.getElementById("slideCount");
  var thumbs = document.getElementById("slideThumbs");

  function show(n) {
    idx = (n + slides.length) % slides.length;
    var slide = slides[idx];
    if (img) {
      img.src = slide.src;
      img.alt = slide.title;
    }
    if (title) title.textContent = slide.title;
    if (note) note.textContent = slide.note;
    if (count) count.textContent = (idx + 1) + " / " + slides.length;
    if (thumbs) {
      Array.prototype.forEach.call(thumbs.children, function (btn, i) {
        btn.setAttribute("aria-current", i === idx ? "true" : "false");
      });
      var current = thumbs.children[idx];
      if (current) {
        var left = current.offsetLeft - (thumbs.clientWidth / 2) + (current.clientWidth / 2);
        thumbs.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
      }
    }
  }

  if (thumbs) {
    slides.forEach(function (slide, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", "Show slide " + (i + 1) + ": " + slide.title);
      var thumb = document.createElement("img");
      thumb.src = slide.src;
      thumb.alt = "";
      btn.appendChild(thumb);
      btn.addEventListener("click", function () { show(i); });
      thumbs.appendChild(btn);
    });
  }
  var prev = document.getElementById("slidePrev");
  var next = document.getElementById("slideNext");
  if (prev) prev.addEventListener("click", function () { show(idx - 1); });
  if (next) next.addEventListener("click", function () { show(idx + 1); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "ArrowLeft") show(idx - 1);
    if (ev.key === "ArrowRight") show(idx + 1);
  });
  var stage = document.getElementById("slideStage");
  if (stage) {
    var startX = 0;
    stage.addEventListener("touchstart", function (ev) {
      startX = ev.changedTouches[0].clientX;
    }, { passive: true });
    stage.addEventListener("touchend", function (ev) {
      var dx = ev.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }
  var start = 0;
  var slideMatch = /(?:\?|&)slide=(\d+)/.exec(location.search) || /#slide-(\d+)/.exec(location.hash);
  if (slideMatch) start = Math.max(0, Math.min(slides.length - 1, parseInt(slideMatch[1], 10) - 1));
  show(start);

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sel = btn.getAttribute("data-copy");
      var el = document.querySelector(sel);
      if (!el) return;
      var text = el.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = "Copy"; }, 1200);
        });
      }
    });
  });
})();
