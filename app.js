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
    hr: ["selected", "worked", "journey", "record", "beyond", "connect"],
    generalist: ["selected", "record", "worked", "journey", "beyond", "connect"]
  };

  var NOTES = {
    hr: "HR order: selected work first, then the employee journey stage by stage.",
    generalist: "Generalist order: selected work, then the roles and leadership on the record, before the company pages."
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
  var CASES = {
    funnel: {
      org: "Goodfellows India, 2025",
      title: "Hiring with no stage visibility",
      meta: "People analytics, talent acquisition",
      situation:
        "Hiring at Goodfellows generated information at every step, but nobody could say where candidates were being lost or why. Interview notes lived in different places, and decisions rested on memory.",
      did:
        "Mapped the hiring funnel from application to offer, tracked conversion by stage, and weighted every rejection reason. Built three recruitment dashboards, the first in my second week, and kept them current through 25 interviews a week while the team grew.",
      result:
        "Hiring decisions moved from memory to a stage view leadership could read. Over the same period the team grew 67% across nine departments, from 45 to 75+ people, with 15 to 30 people onboarded a month.",
      role:
        "HR Executive at Goodfellows India, owner of the funnel tracking and the dashboards, working with the Head of HR and the hiring managers.",
      links: [
        { label: "Goodfellows page", href: "company-goodfellows.html" },
        { label: "Goodfellows website", href: "https://www.thegoodfellows.in/" }
      ]
    },
    retention: {
      org: "Goodfellows India, 2025",
      title: "Interns leaving at six months",
      meta: "Employee relations, retention",
      situation:
        "Every internship had a fixed six month end. Most interns left when it ran out, and the reasons were assumed rather than known.",
      did:
        "With the Head of HR, started an intern reflection journal so people could write their journey down, and ran regular one on ones to find the real pain points. Headed employee relations for the intern group and fixed what came back.",
      result:
        "In the next year's dashboard, 40% of the interns who were due to leave had extended. That is what the 40% tenure figure on my resume means.",
      role:
        "HR Executive at Goodfellows India, working alongside the Head of HR, with employee relations for the intern group.",
      links: [
        { label: "Goodfellows page", href: "company-goodfellows.html" },
        { label: "The 75 person study", href: "Ashwini_Pillai_75_Respondent_Study.pdf" }
      ]
    },
    org: {
      org: "Think School, 2026",
      title: "Fifteen people, no structure",
      meta: "Organisation design, hiring",
      situation:
        "In a fast moving fifteen person startup, roles evolved weekly across product, marketing, and operations. Ownership blurred, and hiring was ad hoc.",
      did:
        "Designed reporting structures and competency frameworks with the founders, wrote the core HR policies and a performance system, and rebuilt hiring around skill based tests with structured reviews. Also worked with the founders on workforce planning and team design.",
      result:
        "250+ profiles screened across six or more business functions, 50+ interviews, and 25 finalists shortlisted in four months. Reporting lines the team could point to, and a hiring process that could be repeated.",
      role:
        "Founder's Office and Talent Acquisition Intern at Think School, working directly with the founders.",
      links: [
        { label: "Think School page", href: "company-think-school.html" },
        { label: "Think School website", href: "https://thethinkschool.com/" }
      ]
    }
  };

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

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeVideo();
      closeCaseModal();
    }
  });
})();
