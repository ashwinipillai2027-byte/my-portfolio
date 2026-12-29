/* Ashwini Pillai portfolio
   Small, dependency free behaviour layer:
   1. header turns solid on scroll
   2. HR / Generalist switch reorders the rows in place
   3. row tracks get left and right arrows on desktop
   4. the video and the case studies open in modals
*/

(function () {
  "use strict";

  // 1. header
  var head = document.getElementById("siteHead");
  if (head) {
    var onScroll = function () {
      if (window.scrollY > 24) head.classList.add("is-solid");
      else head.classList.remove("is-solid");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 2. reading order switch
  var ORDERS = {
    hr: ["selected", "functions", "worked", "education", "leadership", "how", "beyond", "connect"],
    generalist: ["selected", "worked", "functions", "education", "leadership", "how", "beyond", "connect"]
  };

  var NOTES = {
    hr: "HR order: selected work first, then the functions I have run, then the companies.",
    generalist: "Generalist order: selected work, then the company pages, then the functions behind them."
  };

  var rowList = document.getElementById("rowList");
  var note = document.getElementById("switchNote");
  var modeButtons = document.querySelectorAll("[data-mode-btn]");

  function applyMode(mode) {
    if (!ORDERS[mode]) mode = "hr";
    document.body.setAttribute("data-mode", mode);

    if (rowList) {
      var rows = {};
      Array.prototype.forEach.call(rowList.querySelectorAll("[data-row]"), function (row) {
        rows[row.getAttribute("data-row")] = row;
      });
      ORDERS[mode].forEach(function (key) {
        if (rows[key]) rowList.appendChild(rows[key]);
      });
    }

    if (note) note.textContent = NOTES[mode];

    Array.prototype.forEach.call(modeButtons, function (btn) {
      var active = btn.getAttribute("data-mode-btn") === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      window.localStorage.setItem("ashwini-reading-order", mode);
    } catch (e) {
      /* storage can be blocked, the page still works */
    }
  }

  Array.prototype.forEach.call(modeButtons, function (btn) {
    btn.addEventListener("click", function () {
      applyMode(btn.getAttribute("data-mode-btn"));
    });
  });

  if (rowList) {
    var saved = "hr";
    var fromUrl = "";
    try {
      fromUrl = new URLSearchParams(window.location.search).get("view") || "";
    } catch (e) {
      fromUrl = "";
    }
    try {
      saved = window.localStorage.getItem("ashwini-reading-order") || "hr";
    } catch (e) {
      saved = "hr";
    }
    applyMode(fromUrl || saved);
  }

  // 3. track arrows
  Array.prototype.forEach.call(document.querySelectorAll(".track"), function (track) {
    var wrap = track.parentElement;
    if (!wrap || wrap.querySelector(".track-btn")) return;

    var prev = document.createElement("button");
    prev.className = "track-btn prev";
    prev.type = "button";
    prev.setAttribute("aria-label", "Scroll left");
    prev.innerHTML = "&#8249;";

    var next = document.createElement("button");
    next.className = "track-btn next";
    next.type = "button";
    next.setAttribute("aria-label", "Scroll right");
    next.innerHTML = "&#8250;";

    var step = function () {
      return Math.max(track.clientWidth * 0.8, 260);
    };

    prev.addEventListener("click", function () {
      track.scrollBy({ left: -step(), behavior: "smooth" });
    });
    next.addEventListener("click", function () {
      track.scrollBy({ left: step(), behavior: "smooth" });
    });

    wrap.appendChild(prev);
    wrap.appendChild(next);
  });

  // 4. video modal
  var modal = document.getElementById("videoModal");
  var video = document.getElementById("introVideo");
  var closeBtn = document.getElementById("closeVideo");

  function openVideo() {
    if (!modal) return;
    modal.classList.add("is-open");
    if (video) {
      video.currentTime = 0;
      var play = video.play();
      if (play && play.catch) play.catch(function () {});
    }
    document.body.style.overflow = "hidden";
  }

  function closeVideo() {
    if (!modal) return;
    modal.classList.remove("is-open");
    if (video) video.pause();
    document.body.style.overflow = "";
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-open-video]"), function (btn) {
    btn.addEventListener("click", openVideo);
  });

  if (closeBtn) closeBtn.addEventListener("click", closeVideo);

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeVideo();
    });
  }

  // 5. case studies
  var CASES = window.CASES || {};

  var caseModal = document.getElementById("caseModal");
  var closeCase = document.getElementById("closeCase");

  function openCase(key) {
    var data = CASES[key];
    if (!caseModal || !data) return;

    document.getElementById("caseOrg").textContent = data.org;
    document.getElementById("caseTitle").textContent = data.title;
    document.getElementById("caseMeta").textContent = data.meta;
    document.getElementById("caseSituation").textContent = data.situation;
    document.getElementById("caseDid").textContent = data.did;
    document.getElementById("caseResult").textContent = data.result;
    document.getElementById("caseRole").textContent = data.role;

    var links = document.getElementById("caseLinks");
    links.innerHTML = "";
    data.links.forEach(function (item) {
      var a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      if (item.href.indexOf("http") === 0) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      links.appendChild(a);
    });

    caseModal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    caseModal.querySelector(".case-body").scrollTop = 0;
  }

  function closeCaseModal() {
    if (!caseModal) return;
    caseModal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-case]"), function (btn) {
    btn.addEventListener("click", function () {
      openCase(btn.getAttribute("data-case"));
    });
  });

  if (closeCase) closeCase.addEventListener("click", closeCaseModal);

  if (caseModal) {
    caseModal.addEventListener("click", function (event) {
      if (event.target === caseModal) closeCaseModal();
    });
  }

  try {
    var caseParam = new URLSearchParams(window.location.search).get("case");
    if (caseParam) openCase(caseParam);
  } catch (e) {
    /* no query string support, nothing to open */
  }

  // 6. a link made for one company: ?for=Zepto greets that company by name
  try {
    var forParam = new URLSearchParams(window.location.search).get("for");
    var forLine = document.getElementById("forLine");
    if (forParam && forLine) {
      var company = forParam.replace(/[<>]/g, "").trim().slice(0, 40);
      if (company) {
        forLine.textContent = "Prepared for " + company + ".";
        forLine.hidden = false;
        document.title = "Ashwini Pillai for " + company;
      }
    }
  } catch (e) {
    /* no query string support, nothing to greet */
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeVideo();
      closeCaseModal();
    }
  });
})();
