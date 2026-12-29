/* Ashwini Pillai portfolio skeleton
   Small, dependency free behaviour layer:
   1. header turns solid on scroll
   2. HR / Generalist switch reorders the rows in place
   3. row tracks get left and right arrows on desktop
   4. the video opens in a modal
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
    hr: [
      "problems",
      "built",
      "leadership",
      "onstage",
      "beliefs",
      "education",
      "beyond",
      "connect"
    ],
    generalist: [
      "built",
      "leadership",
      "problems",
      "onstage",
      "beliefs",
      "education",
      "beyond",
      "connect"
    ]
  };

  var NOTES = {
    hr: "HR order: the people problems I have solved come first.",
    generalist: "Generalist order: what I have built and the teams I have led come first."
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

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeVideo();
  });
})();
