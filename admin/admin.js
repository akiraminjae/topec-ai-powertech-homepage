/* TOPEC AI POWERTECH admin panel — schema-driven content editor. */
(function () {
  "use strict";

  var API = "/.netlify/functions/";
  var state = { content: null, activeTab: "site" };

  // ---- path helpers ----------------------------------------------------
  function getP(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o && typeof o === "object" ? o[k] : undefined;
    }, obj);
  }
  function setP(obj, path, val) {
    var keys = path.split(".");
    var last = keys.pop();
    var target = keys.reduce(function (o, k) {
      if (o[k] === undefined) o[k] = {};
      return o[k];
    }, obj);
    target[last] = val;
  }
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---- new-item templates for addable lists -----------------------------
  var newItemTpl = {
    iconCard: { icon: "", title: "", desc: "" },
    tagCard: { tag: "", desc: "" },
    statCard: { tag: "", title: "", desc: "" },
    patentCard: { tag: "", title: "" },
    bmStep: { stepNo: "", title: "", bmName: "", desc: "", bullets: [] },
    orgCardBio: { role: "", bullets: [] },
  };

  // ---- tab schema ---------------------------------------------------------
  var tabs = [
    { id: "site", label: "사이트 공통" },
    { id: "home", label: "홈" },
    { id: "about", label: "회사소개" },
    { id: "business", label: "사업분야" },
  ];

  var schema = {
    site: [
      { section: "회사 공통 정보", desc: "여러 페이지에서 함께 쓰이는 정보입니다. 한 곳만 수정하면 모든 페이지에 반영됩니다.", fields: [
        { type: "text", path: "site.ceoName", label: "대표이사 이름" },
        { type: "text", path: "site.email", label: "대표 이메일" },
        { type: "text", path: "site.phone", label: "대표 전화번호", hint: "번호가 아직 없다면 안내 문구를 그대로 두어도 됩니다" },
        { type: "text", path: "site.addressLine1", label: "주소 (1줄)" },
        { type: "text", path: "site.addressLine2", label: "주소 (2줄, 상세)" },
      ]},
    ],
    home: [
      { section: "히어로 영역", fields: [
        { type: "text", path: "home.heroBadge", label: "상단 배지 문구" },
        { type: "text", path: "home.heroTitleLine1", label: "제목 첫 줄" },
        { type: "text", path: "home.heroTitleEm", label: "제목 강조 줄" },
        { type: "textarea", path: "home.heroLead", label: "리드 문구" },
      ]},
      { section: "통계 지표", desc: "4개 항목이 고정되어 있으며 값만 수정할 수 있습니다.", fields: [
        { type: "fixedList", path: "home.stats", label: "통계", itemFields: [
          { key: "value", label: "수치", type: "text" },
          { key: "decimals", label: "소수점 자리수", type: "text" },
          { key: "suffix", label: "단위", type: "text" },
          { key: "label", label: "설명", type: "text" },
        ]},
      ]},
      { section: "회사 소개 섹션 (건축·에너지·IT가 융합된 ESS 전문기업)", fields: [
        { type: "textarea", path: "home.aboutBody", label: "본문" },
        { type: "stringList", path: "home.aboutBullets", label: "핵심 포인트" },
      ]},
      { section: "Why AI ESS Total Care", fields: [
        { type: "text", path: "home.whyTitle", label: "소제목" },
        { type: "textarea", path: "home.whyDesc", label: "설명 문구" },
        { type: "objectList", path: "home.whyCards", label: "카드 (ProAudit AI / Insight AI / CarbonSuite)", template: "iconCard", addLabel: "카드 추가", itemFields: [
          { key: "icon", label: "아이콘(이모지)", type: "text" },
          { key: "title", label: "제목", type: "text" },
          { key: "desc", label: "설명", type: "textarea" },
        ]},
      ]},
      { section: "대표이사 메시지", fields: [
        { type: "textarea", path: "home.ceoQuote", label: "인용구 (줄바꿈 가능)" },
        { type: "textarea", path: "home.ceoDesc", label: "설명 문구" },
      ]},
    ],
    about: [
      { section: "회사개요", fields: [
        { type: "textarea", path: "about.overviewP1", label: "개요 문단 1" },
        { type: "textarea", path: "about.overviewP2", label: "개요 문단 2" },
      ]},
      { section: "대표이사 소개", fields: [
        { type: "textarea", path: "about.ceo.quote", label: "인용구 (줄바꿈 가능)" },
        { type: "textarea", path: "about.ceo.bioParagraph", label: "인사말" },
        { type: "stringList", path: "about.ceo.bullets", label: "약력 요약" },
        { type: "text", path: "about.ceo.photo", label: "사진 경로", hint: "assets/img/ 폴더의 파일 경로 (사진 업로드는 개발 담당자에게 요청)" },
      ]},
      { section: "조직 구성 소개", fields: [
        { type: "textarea", path: "about.orgIntro", label: "조직 소개 문구" },
      ]},
      { section: "대표(조직도 상단) 카드", desc: "얼굴 사진과 이름은 이 카드에 표시되지 않습니다(직책·약력만 노출).", fields: [
        { type: "text", path: "about.orgLead.role", label: "직책" },
        { type: "stringList", path: "about.orgLead.bullets", label: "약력 요약" },
      ]},
      { section: "경영진 약력 카드", desc: "기술총괄·기술개발·SW개발 등 경영진 카드입니다. 얼굴 사진과 이름은 표시되지 않습니다(직책·약력만 노출). 추가/삭제할 수 있습니다.", fields: [
        { type: "objectList", path: "about.execBios", label: "경영진 약력", template: "orgCardBio", addLabel: "경영진 추가", itemFields: [
          { key: "role", label: "직책", type: "text" },
          { key: "bullets", label: "약력 목록", type: "stringList" },
        ]},
      ]},
      { section: "사업목적 카드", desc: "정관 제2조 사업목적 카드입니다.", fields: [
        { type: "objectList", path: "about.purposeCards", label: "사업목적", template: "tagCard", addLabel: "항목 추가", itemFields: [
          { key: "tag", label: "분류명", type: "text" },
          { key: "desc", label: "설명", type: "textarea" },
        ]},
      ]},
      { section: "협력 체계 카드", fields: [
        { type: "objectList", path: "about.partnerCards", label: "협력사", template: "iconCard", addLabel: "협력사 추가", itemFields: [
          { key: "icon", label: "아이콘(이모지)", type: "text" },
          { key: "title", label: "회사명", type: "text" },
          { key: "desc", label: "설명", type: "textarea" },
        ]},
      ]},
    ],
    business: [
      { section: "시장 지표 카드", fields: [
        { type: "objectList", path: "business.marketCards", label: "시장 지표", template: "statCard", addLabel: "항목 추가", itemFields: [
          { key: "tag", label: "분류명", type: "text" },
          { key: "title", label: "핵심 수치", type: "text" },
          { key: "desc", label: "설명", type: "textarea" },
        ]},
      ]},
      { section: "Problem / Solution", fields: [
        { type: "stringList", path: "business.problemBullets", label: "문제점 목록" },
        { type: "stringList", path: "business.solutionBullets", label: "해법 목록" },
      ]},
      { section: "핵심 특허기술", fields: [
        { type: "objectList", path: "business.patentCards", label: "특허", template: "patentCard", addLabel: "특허 추가", itemFields: [
          { key: "tag", label: "출원번호", type: "text" },
          { key: "title", label: "기술명", type: "textarea" },
        ]},
      ]},
      { section: "3대 비즈니스 모델 (STEP)", fields: [
        { type: "objectList", path: "business.bmSteps", label: "BM 단계", template: "bmStep", addLabel: "단계 추가", itemFields: [
          { key: "stepNo", label: "단계 표시", type: "text" },
          { key: "title", label: "서비스명", type: "text" },
          { key: "bmName", label: "부제", type: "text" },
          { key: "desc", label: "설명", type: "textarea" },
          { key: "bullets", label: "특징 목록", type: "stringList" },
        ]},
      ]},
      { section: "지속가능경영(ESG) 카드", fields: [
        { type: "objectList", path: "business.esgCards", label: "ESG 카드", template: "iconCard", addLabel: "항목 추가", itemFields: [
          { key: "icon", label: "아이콘(이모지)", type: "text" },
          { key: "title", label: "제목", type: "text" },
          { key: "desc", label: "설명", type: "textarea" },
        ]},
      ]},
    ],
  };

  // ---- rendering ----------------------------------------------------------
  function renderField(f) {
    var v = getP(state.content, f.path);
    var hint = f.hint ? '<span class="hint">' + esc(f.hint) + "</span>" : "";
    if (f.type === "text") {
      return (
        '<div class="admin-field"><label>' + esc(f.label) + hint + '</label>' +
        '<input type="text" data-path="' + f.path + '" value="' + esc(v) + '"></div>'
      );
    }
    if (f.type === "textarea") {
      return (
        '<div class="admin-field"><label>' + esc(f.label) + hint + '</label>' +
        '<textarea data-path="' + f.path + '" rows="3">' + esc(v) + "</textarea></div>"
      );
    }
    if (f.type === "stringList") {
      var joined = Array.isArray(v) ? v.join("\n") : "";
      return (
        '<div class="admin-field"><label>' + esc(f.label) + '<span class="hint">한 줄에 하나씩 입력</span></label>' +
        '<textarea data-path="' + f.path + '" data-stringlist="true" rows="4">' + esc(joined) + "</textarea></div>"
      );
    }
    if (f.type === "fixedList") {
      var arr = Array.isArray(v) ? v : [];
      var rows = arr.map(function (item, i) {
        var inputs = f.itemFields.map(function (itf) {
          return itemFieldHtml(f.path, i, itf, item[itf.key]);
        }).join("");
        return '<div class="admin-item-card"><div class="admin-item-row">' + inputs + "</div></div>";
      }).join("");
      return (
        '<div class="admin-field"><label>' + esc(f.label) + "</label>" +
        '<p class="admin-fixed-note">항목 수는 고정되어 있으며 값만 수정할 수 있습니다.</p>' +
        rows +
        "</div>"
      );
    }
    if (f.type === "objectList") {
      var arr2 = Array.isArray(v) ? v : [];
      var cards = arr2.map(function (item, i) {
        var inputs = f.itemFields.map(function (itf) {
          return itemFieldHtml(f.path, i, itf, item[itf.key]);
        }).join("");
        return (
          '<div class="admin-item-card">' +
          '<button type="button" class="admin-item-remove" data-action="remove-item" data-path="' + f.path + '" data-index="' + i + '">삭제 ✕</button>' +
          '<div class="admin-item-row">' + inputs + "</div>" +
          "</div>"
        );
      }).join("");
      return (
        '<div class="admin-field"><label>' + esc(f.label) + "</label>" +
        cards +
        '<button type="button" class="admin-add-btn" data-action="add-item" data-path="' + f.path + '" data-template="' + f.template + '">+ ' + esc(f.addLabel || "항목 추가") + "</button>" +
        "</div>"
      );
    }
    return "";
  }

  function itemFieldHtml(basePath, index, itf, val) {
    if (itf.type === "stringList") {
      var joined = Array.isArray(val) ? val.join("\n") : "";
      return (
        '<div class="admin-field admin-item-row-full"><label>' + esc(itf.label) + '<span class="hint">한 줄에 하나씩</span></label>' +
        '<textarea data-path="' + basePath + '" data-index="' + index + '" data-key="' + itf.key + '" data-stringlist="true" rows="3">' + esc(joined) + "</textarea></div>"
      );
    }
    if (itf.type === "textarea") {
      return (
        '<div class="admin-field"><label>' + esc(itf.label) + "</label>" +
        '<textarea data-path="' + basePath + '" data-index="' + index + '" data-key="' + itf.key + '" rows="2">' + esc(val) + "</textarea></div>"
      );
    }
    return (
      '<div class="admin-field"><label>' + esc(itf.label) + "</label>" +
      '<input type="text" data-path="' + basePath + '" data-index="' + index + '" data-key="' + itf.key + '" value="' + esc(val) + '"></div>'
    );
  }

  function renderTab(tabId) {
    var sections = schema[tabId] || [];
    var html = sections.map(function (sec) {
      var desc = sec.desc ? '<p class="admin-section-desc">' + esc(sec.desc) + "</p>" : "";
      var fieldsHtml = sec.fields.map(renderField).join("");
      return '<div class="admin-section"><h2>' + esc(sec.section) + "</h2>" + desc + fieldsHtml + "</div>";
    }).join("");
    document.getElementById("admin-content").innerHTML = html;
  }

  function renderTabsNav() {
    var nav = document.getElementById("admin-tabs");
    nav.innerHTML = tabs.map(function (t) {
      return '<button type="button" data-tab="' + t.id + '" class="' + (t.id === state.activeTab ? "active" : "") + '">' + esc(t.label) + "</button>";
    }).join("");
  }

  // ---- structural mutation (add / remove list items) ----------------------
  function addItem(path, template) {
    var arr = getP(state.content, path);
    if (!Array.isArray(arr)) return;
    var tpl = newItemTpl[template] || {};
    arr.push(JSON.parse(JSON.stringify(tpl)));
    renderTab(state.activeTab);
  }
  function removeItem(path, index) {
    var arr = getP(state.content, path);
    if (!Array.isArray(arr)) return;
    arr.splice(index, 1);
    renderTab(state.activeTab);
  }

  // ---- event delegation -----------------------------------------------------
  function wireEvents() {
    var content = document.getElementById("admin-content");

    content.addEventListener("input", function (e) {
      var el = e.target;
      var path = el.getAttribute("data-path");
      if (!path) return;
      var isStringList = el.getAttribute("data-stringlist") === "true";
      var index = el.getAttribute("data-index");
      var key = el.getAttribute("data-key");

      var value = el.value;
      if (isStringList) {
        value = value.split("\n").map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
      }

      if (index !== null && key) {
        var arr = getP(state.content, path);
        if (Array.isArray(arr) && arr[Number(index)]) {
          arr[Number(index)][key] = value;
        }
      } else {
        setP(state.content, path, value);
      }
      markDirty();
    });

    content.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-action]");
      if (!btn) return;
      var action = btn.getAttribute("data-action");
      var path = btn.getAttribute("data-path");
      if (action === "add-item") addItem(path, btn.getAttribute("data-template"));
      if (action === "remove-item") removeItem(path, Number(btn.getAttribute("data-index")));
      markDirty();
    });

    document.getElementById("admin-tabs").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-tab]");
      if (!btn) return;
      state.activeTab = btn.getAttribute("data-tab");
      renderTabsNav();
      renderTab(state.activeTab);
    });

    document.getElementById("save-btn").addEventListener("click", save);
    document.getElementById("logout-btn").addEventListener("click", logout);
  }

  function markDirty() {
    var s = document.getElementById("save-status");
    s.textContent = "저장되지 않은 변경사항";
    s.className = "admin-save-status";
  }

  // ---- API calls -------------------------------------------------------------
  function save() {
    var s = document.getElementById("save-status");
    s.textContent = "저장 중...";
    s.className = "admin-save-status";
    fetch(API + "content-save", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state.content),
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.ok) {
          state.content = data.content;
          s.textContent = "저장 완료 ✓";
          s.className = "admin-save-status ok";
        } else {
          s.textContent = "저장 실패: " + (data.error || "오류");
          s.className = "admin-save-status err";
        }
      })
      .catch(function () {
        s.textContent = "저장 실패: 네트워크 오류";
        s.className = "admin-save-status err";
      });
  }

  function logout() {
    fetch(API + "auth-logout", { method: "POST", credentials: "same-origin" }).then(function () {
      location.reload();
    });
  }

  function loadContentAndShowApp() {
    fetch(API + "content-get", { credentials: "same-origin" })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        state.content = data.content;
        document.getElementById("login-screen").hidden = true;
        document.getElementById("app").hidden = false;
        renderTabsNav();
        renderTab(state.activeTab);
        wireEvents();
      });
  }

  var loginInFlight = false;

  function tryLogin(e) {
    e.preventDefault();
    e.stopPropagation();
    if (loginInFlight) return false;
    loginInFlight = true;

    var username = document.getElementById("login-username").value;
    var password = document.getElementById("login-password").value;
    var errEl = document.getElementById("login-error");
    var submitBtn = document.querySelector("#login-form button[type=submit]");
    errEl.hidden = true;
    if (submitBtn) submitBtn.disabled = true;

    fetch(API + "auth-login", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: username, password: password }),
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.ok) {
          // Force a real navigation (rather than an in-place DOM swap) after
          // login. Some browser extensions (password managers, autofill
          // helpers) watch login forms and, if the page never visibly
          // navigates after a submit, will keep re-submitting the form —
          // causing a runaway loop of auth-login calls. A hard reload gives
          // them a clear "submission completed" signal and is also just a
          // simple, robust way to re-enter the app in its logged-in state
          // (init() re-runs, auth-check finds the new session cookie, and
          // loadContentAndShowApp() takes over from there).
          window.location.reload();
        } else {
          loginInFlight = false;
          if (submitBtn) submitBtn.disabled = false;
          errEl.textContent = data.error || "로그인에 실패했습니다.";
          errEl.hidden = false;
        }
      })
      .catch(function () {
        loginInFlight = false;
        if (submitBtn) submitBtn.disabled = false;
        errEl.textContent = "네트워크 오류가 발생했습니다.";
        errEl.hidden = false;
      });
    return false;
  }

  function init() {
    var form = document.getElementById("login-form");
    form.addEventListener("submit", tryLogin);
    fetch(API + "auth-check", { credentials: "same-origin" })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.ok && data.loggedIn) loadContentAndShowApp();
      });
  }

  init();
})();
