/* Shared shell for the static pages: sidebar, footer, theme, page index.
   The landing page (React) has its own copy of the sidebar and footer in
   src/components/BiasOpsLanding.jsx. Keep the two in step. */
(function () {
  var GITHUB = "https://github.com/sksvineeth/biasops-policy-marketplace";
  var SIGN_IN = "https://app.biasops.ai/sign-in";
  var KEY = "biasops-theme";
  var root = document.documentElement;
  var page = (location.pathname.split("/").pop() || "index.html").replace(".html", "");

  /* ── Pixel wordmark (same 6×5 bitmap as the landing page) ── */
  var GLYPHS = {
    B: ["111110", "110011", "111110", "110011", "111110"],
    I: ["111111", "001100", "001100", "001100", "111111"],
    A: ["011110", "110011", "111111", "110011", "110011"],
    S: ["011111", "110000", "011110", "000011", "111110"],
    O: ["011110", "110011", "110011", "110011", "011110"],
    P: ["111110", "110011", "111110", "110000", "110000"]
  };
  var WORD = "BIASOPS";
  var cells = [];
  WORD.split("").forEach(function (ch, li) {
    GLYPHS[ch].forEach(function (row, y) {
      row.split("").forEach(function (bit, x) {
        if (bit === "1") cells.push([li * 7 + x, y]);
      });
    });
  });
  var W = WORD.length * 7 - 1;

  function solidMark() {
    var r = cells.map(function (c) {
      return '<rect x="' + c[0] + '" y="' + c[1] * 1.5 + '" width="1.03" height="1.53" fill="currentColor"/>';
    }).join("");
    return '<svg class="wordmark" viewBox="0 0 ' + W + ' 7.5" role="img" aria-label="BiasOps" shape-rendering="crispEdges">' + r + "</svg>";
  }

  function dotMark() {
    var r = "";
    cells.forEach(function (c, i) {
      for (var dy = 0; dy < 3; dy++) {
        for (var dx = 0; dx < 2; dx++) {
          var n = ((i * 6 + dy * 2 + dx + 1) * 2654435761) % 4294967296;
          var lit = n % 13 === 0;
          r += '<rect x="' + (c[0] * 2 + dx + 0.12) + '" y="' + (c[1] * 3 + dy + 0.12) + '" width="0.76" height="0.76" class="dot' +
            (lit ? ' dot-lit" style="animation-delay:' + (n % 6000) / 1000 + 's"' : '"') + "/>";
        }
      }
    });
    return '<svg class="dotmark" viewBox="0 0 ' + W * 2 + ' 15" role="img" aria-label="BiasOps">' + r + "</svg>";
  }

  var SCALE = '<g shape-rendering="crispEdges"><rect x="18" y="8" width="4" height="4"/><rect x="8" y="13" width="24" height="3"/><rect x="18" y="16" width="4" height="14"/><rect x="8" y="18" width="3" height="5"/><rect x="29" y="18" width="3" height="5"/><rect x="6" y="23" width="7" height="3"/><rect x="27" y="23" width="7" height="3"/><rect x="13" y="30" width="14" height="3"/></g>';
  var CHEVRON = '<svg class="chev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  var MOON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  var SUN = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  var MENU = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';

  /* ── Theme ── */
  function getTheme() {
    try { return localStorage.getItem(KEY) === "dark" ? "dark" : "light"; } catch (e) { return "light"; }
  }
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem(KEY, t); } catch (e) { /* storage unavailable */ }
    var b = document.getElementById("theme-btn");
    if (b) {
      b.innerHTML = t === "dark" ? SUN : MOON;
      b.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
  }
  root.setAttribute("data-theme", getTheme());

  /* ── Sidebar ── */
  var NAV = [
    ["Product", "/#product"],
    ["Policy packs", "/#packs"],
    ["Fair lending", "/fair-lending.html", "fair-lending"],
    ["LLM observability", "/llm-observability.html", "llm-observability"],
    ["GitHub", GITHUB, null, true],
    ["Sign in", SIGN_IN, null, true]
  ];
  function ext(e) { return e ? ' target="_blank" rel="noopener noreferrer"' : ""; }

  var side = document.createElement("aside");
  side.className = "side";
  side.innerHTML =
    '<div class="side-head">' +
      '<a href="/" class="side-logo" aria-label="BiasOps home">' + solidMark() + "</a>" +
      '<div class="side-tools">' +
        '<button type="button" class="icon-btn" id="theme-btn"></button>' +
        '<button type="button" class="icon-btn menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false">' + MENU + "</button>" +
      "</div>" +
    "</div>" +
    '<nav class="side-nav">' +
      NAV.map(function (l) {
        return '<a href="' + l[1] + '"' + ext(l[3]) + (l[2] === page ? ' aria-current="page"' : "") + ">" + l[0] + "</a>";
      }).join("") +
      '<a class="btn btn-light" href="/contact.html"><span>Book a demo</span>' + CHEVRON + "</a>" +
    "</nav>" +
    '<span class="progress" id="progress" aria-hidden="true"></span>';
  document.body.insertBefore(side, document.body.firstChild);
  setTheme(getTheme());

  document.getElementById("theme-btn").addEventListener("click", function () {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
  document.getElementById("menu-btn").addEventListener("click", function () {
    var open = side.classList.toggle("side-open");
    this.setAttribute("aria-expanded", open);
    this.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  /* ── After the page has parsed ── */
  document.addEventListener("DOMContentLoaded", function () {
    /* Buttons get the trailing chevron */
    document.querySelectorAll(".btn-primary, .btn-ghost, .submit-btn").forEach(function (b) {
      b.innerHTML = "<span>" + b.textContent.replace(/\s*→\s*$/, "").trim() + "</span>" + CHEVRON;
    });

    /* Closing call-to-action gets the scan strip */
    document.querySelectorAll(".cta-section").forEach(function (c) {
      var cellsHtml = "";
      for (var i = 0; i < 28; i++) {
        cellsHtml += '<i' + (i === 17 ? ' class="bad"' : "") + ' style="animation-delay:' + (i * 0.12).toFixed(2) + 's"></i>';
      }
      var inner = document.createElement("div");
      inner.className = "cta-inner";
      while (c.firstChild) inner.appendChild(c.firstChild);
      inner.insertAdjacentHTML("afterbegin", '<div class="scan" aria-hidden="true"><div class="scan-row">' + cellsHtml + '</div><div class="scan-base"></div></div>');
      c.appendChild(inner);
    });

    /* Footer */
    var foot = document.querySelector("footer");
    if (foot) {
      var cols = [
        ["Product", [["Policy Engine", "/#product"], ["Model Compliance", "/#product"], ["LLM Compliance", "/llm-observability.html"], ["Policy packs", "/#packs"]]],
        ["Use cases", [["Fair lending", "/fair-lending.html"], ["LLM observability", "/llm-observability.html"]]],
        ["Resources", [["Blog", "/blogs.html"], ["Why we build", "/why-we-build.html"], ["GitHub", GITHUB, true]]],
        ["Company", [["Contact", "/contact.html"], ["LinkedIn", "https://www.linkedin.com/company/biasops", true], ["Sign in", SIGN_IN, true]]]
      ];
      foot.className = "foot";
      foot.innerHTML =
        '<div class="foot-top">' +
          '<a href="/" aria-label="BiasOps home"><svg class="mark" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="currentColor"/><g class="mark-ink">' + SCALE + "</g></svg></a>" +
          '<div class="foot-cols">' +
            cols.map(function (c) {
              return '<nav aria-label="' + c[0] + '"><p>' + c[0] + "</p>" +
                c[1].map(function (l) { return '<a href="' + l[1] + '"' + ext(l[2]) + ">" + l[0] + "</a>"; }).join("") + "</nav>";
            }).join("") +
          "</div>" +
        "</div>" +
        dotMark() +
        '<div class="foot-base">' +
          '<a href="mailto:team@biasops.ai">team@biasops.ai</a>' +
          '<span><span class="mono" id="clock"></span> UTC</span>' +
          "<span>© 2026 BiasOps · Apache 2.0 Licensed</span>" +
        "</div>";
      var clock = document.getElementById("clock");
      var tick = function () { clock.textContent = new Date().toISOString().slice(11, 19); };
      tick();
      setInterval(tick, 1000);
    }

    /* Page index built from the h2 headings, with the current section marked */
    var content = document.querySelector(".content");
    var heads = content ? [].slice.call(content.querySelectorAll(":scope > h2")) : [];
    if (heads.length > 2) {
      var toc = document.createElement("nav");
      toc.className = "toc";
      toc.setAttribute("aria-label", "On this page");
      var html = "<p>On this page</p>";
      heads.forEach(function (h, i) {
        if (!h.id) h.id = "s" + (i + 1);
        var n = (i < 9 ? "0" : "") + (i + 1);
        h.setAttribute("data-n", n);
        html += '<a href="#' + h.id + '"><span class="mono">' + n + "</span>" + h.textContent + "</a>";
      });
      toc.innerHTML = html;
      document.body.appendChild(toc);
      var links = toc.querySelectorAll("a");
      var mark = function () {
        toc.classList.toggle("show", content.getBoundingClientRect().top < 120);
        var cur = 0;
        heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 160) cur = i; });
        links.forEach(function (a, i) { a.classList.toggle("on", i === cur); });
      };
      window.addEventListener("scroll", mark, { passive: true });
      mark();
    }

    /* Reading progress along the sidebar edge */
    var bar = document.getElementById("progress");
    if (content && bar) {
      var prog = function () {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max) : 0);
      };
      window.addEventListener("scroll", prog, { passive: true });
      window.addEventListener("resize", prog);
      prog();
    }
  });
})();
