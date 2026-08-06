/*
 * TOPEC AI POWERTECH — public-page CMS loader.
 *
 * Fetches the merged content (defaults + admin edits) from
 * /.netlify/functions/content-get and overlays it onto elements tagged
 * with data-cms attributes. The static HTML already contains the correct
 * default copy, so this script is a progressive enhancement: if the fetch
 * fails or Blobs isn't configured, the page still looks correct as-is.
 *
 * Attribute contract:
 *   data-cms="a.b.c"          -> element.textContent = value at path
 *   data-cms-nl2br="a.b.c"    -> element.innerHTML = escaped value with \n -> <br>
 *   data-cms-src="a.b.c"      -> <img> src = value at path
 *   data-cms-list="a.b" data-cms-tpl="name" (on a container) -> container's
 *                                  children are regenerated from the array
 *                                  at path using the named template.
 *   data-cms-stats="a.b"      -> special-cased 4-slot stat strip renderer.
 */
(function () {
  "use strict";

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o && typeof o === "object" ? o[k] : undefined;
    }, obj);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function nl2br(str) {
    return esc(str).replace(/\n/g, "<br>");
  }

  // ---- list item templates -------------------------------------------

  var templates = {
    // { icon, title, desc } -> home "왜 AI ESS 토탈케어" 카드 / 협력 체계 카드 / ESG 카드
    iconCard: function (item) {
      return (
        '<div class="card"><div class="icon-badge">' +
        esc(item.icon) +
        "</div><h3>" +
        esc(item.title) +
        "</h3><p>" +
        esc(item.desc) +
        "</p></div>"
      );
    },
    // { tag, desc } -> 사업목적 카드
    tagCard: function (item) {
      return '<div class="card"><div class="tag">' + esc(item.tag) + "</div><p>" + esc(item.desc) + "</p></div>";
    },
    // { tag, title, desc } -> business.html 시장 지표 카드
    statCard: function (item) {
      return (
        '<div class="card"><div class="tag">' +
        esc(item.tag) +
        "</div><h3>" +
        esc(item.title) +
        "</h3><p>" +
        esc(item.desc) +
        "</p></div>"
      );
    },
    // { tag, title } -> business.html 특허 카드
    patentCard: function (item) {
      return '<div class="card"><div class="tag">' + esc(item.tag) + "</div><h3>" + esc(item.title) + "</h3></div>";
    },
    // { stepNo, title, bmName, desc, bullets } -> business.html 3대 BM STEP
    bmStep: function (item) {
      var bullets = (item.bullets || [])
        .map(function (b) {
          return "<li>" + esc(b) + "</li>";
        })
        .join("");
      return (
        '<div class="bm-step"><div class="step-no">' +
        esc(item.stepNo) +
        "</div><h3>" +
        esc(item.title) +
        '</h3><div class="bm-name">' +
        esc(item.bmName) +
        '</div><p style="margin-top:14px; font-size:14px; color:var(--gray-600);">' +
        esc(item.desc) +
        "</p><ul>" +
        bullets +
        "</ul></div>"
      );
    },
    // { role, bullets } -> about.html 조직 구성 하위 경영진 카드 (얼굴 사진·이름 비노출)
    orgCardBio: function (item) {
      var bullets = (item.bullets || [])
        .map(function (b) {
          return "<li>" + esc(b) + "</li>";
        })
        .join("");
      return (
        '<div class="org-card"><div class="org-role">' +
        esc(item.role) +
        "</div><ul>" +
        bullets +
        "</ul></div>"
      );
    },
    // plain string -> <li>
    li: function (item) {
      return "<li>" + esc(item) + "</li>";
    },
  };

  function renderList(container, arr, tplName) {
    var tpl = templates[tplName];
    if (!tpl || !Array.isArray(arr)) return;
    container.innerHTML = arr.map(tpl).join("");
    // Any .reveal scroll-in elements we just introduced won't be picked up
    // by main.js's IntersectionObserver (which already ran). Make sure
    // regenerated content is always visible rather than stuck at opacity:0.
    container.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("in");
    });
  }

  function applyStats(container, stats) {
    if (!Array.isArray(stats)) return;
    var items = container.querySelectorAll(".stat-item");
    stats.forEach(function (s, i) {
      var item = items[i];
      if (!item) return;
      var span = item.querySelector("[data-count]");
      var label = item.querySelector(".label");
      if (span) {
        span.setAttribute("data-count", s.value);
        span.setAttribute("data-suffix", s.suffix || "");
        if (s.decimals !== undefined && s.decimals !== null && s.decimals !== "") {
          span.setAttribute("data-decimals", s.decimals);
        }
        var decimals = span.getAttribute("data-decimals") ? parseInt(span.getAttribute("data-decimals"), 10) : 0;
        span.textContent = Number(s.value).toFixed(decimals) + (s.suffix || "");
      }
      if (label) label.textContent = s.label;
    });
  }

  function apply(content) {
    document.querySelectorAll("[data-cms]").forEach(function (el) {
      var v = get(content, el.getAttribute("data-cms"));
      if (v !== undefined && v !== null) el.textContent = v;
    });
    document.querySelectorAll("[data-cms-nl2br]").forEach(function (el) {
      var v = get(content, el.getAttribute("data-cms-nl2br"));
      if (v !== undefined && v !== null) el.innerHTML = nl2br(v);
    });
    document.querySelectorAll("[data-cms-src]").forEach(function (el) {
      var v = get(content, el.getAttribute("data-cms-src"));
      if (v) el.setAttribute("src", v);
    });
    document.querySelectorAll("[data-cms-stats]").forEach(function (el) {
      applyStats(el, get(content, el.getAttribute("data-cms-stats")));
    });
    document.querySelectorAll("[data-cms-list]").forEach(function (el) {
      var arr = get(content, el.getAttribute("data-cms-list"));
      var tpl = el.getAttribute("data-cms-tpl");
      if (arr) renderList(el, arr, tpl);
    });
  }

  function init() {
    fetch("/.netlify/functions/content-get", { credentials: "same-origin" })
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        if (data && data.ok && data.content) apply(data.content);
      })
      .catch(function () {
        // Fetch failed (e.g. offline, or CMS not deployed yet) — the static
        // HTML defaults already shown to the visitor remain correct.
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
