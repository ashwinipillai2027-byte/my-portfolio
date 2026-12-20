/* ==========================================================================
   Interaction layer (Dec 20). Four layers, nothing else:
   1. hero dot field      - people settling into order
   2. card reveal         - CSS only, see interactions.css
   3. career spine        - the one scroll moment
   4. picker as a switch  - current track marked, reorder animated, keyboard

   Rules this file keeps:
   - no library, no build step, no network
   - nothing is hidden behind an interaction: every layer is decoration or a
     state of something already on the page
   - prefers-reduced-motion is honoured everywhere; with JS off this file
     never runs and the page is exactly as it was
   ========================================================================== */
(function () {
  "use strict";

  var reduceQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  var fineQ = window.matchMedia("(hover: hover) and (pointer: fine)");
  var reduced = function () {
    return reduceQ.matches;
  };

  /* ---------------------------------------------------------------------
     1. Hero: people settling into order.
     A quiet field of dots at the bottom of the hero. They arrive scattered
     and settle into three ruled rows, then breathe with the pointer.
     Decorative only: aria-hidden, no text, nothing to read or click.
     --------------------------------------------------------------------- */
  (function heroHeadline() {
    var title = document.querySelector(".billboard-title");
    if (!title) return;
    var text = (title.textContent || "").trim().replace(/\s+/g, " ");
    if (!text) return;

    var frag = document.createDocumentFragment();
    var index = 0;
    text.split(" ").forEach(function (word, w) {
      if (w) {
        var gap = document.createElement("span");
        gap.className = "bl-word bl-word--space";
        gap.textContent = " ";
        frag.appendChild(gap);
      }
      var wordEl = document.createElement("span");
      wordEl.className = "bl-word";
      Array.prototype.forEach.call(word, function (ch) {
        var letter = document.createElement("span");
        letter.className = "bl";
        letter.textContent = ch;
        letter.style.setProperty("--i", index++);
        wordEl.appendChild(letter);
      });
      frag.appendChild(wordEl);
    });
    title.textContent = "";
    title.appendChild(frag);

    if (reduced()) return;

    var letters = Array.prototype.slice.call(title.querySelectorAll(".bl"));
    // scattered at first: each letter sits a little out of its line
    var seed = 20261220;
    function rnd() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    letters.forEach(function (letter, i) {
      letter.style.setProperty("--lift", ((rnd() * 2 - 1) * 9).toFixed(1) + "px");
      letter.style.setProperty("--d", Math.round(i * 26) + "ms");
    });

    var settled = false;
    function settle() {
      if (settled) return;
      settled = true;
      title.classList.add("is-settling");
      letters.forEach(function (letter) {
        letter.style.removeProperty("--lift");
      });
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            setTimeout(settle, 260);
            io.disconnect();
          });
        },
        { threshold: 0.4 }
      );
      io.observe(title);
    } else {
      setTimeout(settle, 500);
    }
    // a pointer anywhere in the hero also sets the line
    var hero = document.querySelector(".billboard");
    if (hero) hero.addEventListener("pointerenter", settle, { once: true });
  })();

  /* ---------------------------------------------------------------------
     3. Career spine: the single scroll moment.
     The rail already draws as it enters. This lights each stage as the fill
     reaches it and puts a glowing head on the line.
     --------------------------------------------------------------------- */
  (function spine() {
    var track = document.querySelector(".career-track");
    if (!track) return;
    var labels = Array.prototype.slice.call(track.querySelectorAll(".career-labels span"));
    if (!labels.length) return;

    var lead = document.createElement("span");
    lead.className = "career-lead";
    lead.setAttribute("aria-hidden", "true");
    track.appendChild(lead);

    function progress() {
      var box = track.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      return Math.min(1, Math.max(0, (vh * 0.85 - box.top) / (vh * 0.55)));
    }

    function light(p) {
      labels.forEach(function (el, i) {
        el.classList.toggle("is-lit", p >= i / (labels.length - 1) - 0.08);
      });
    }

    if (reduced()) {
      light(1);
      lead.style.left = "100%";
      return;
    }

    var frame = null;
    function paint() {
      frame = null;
      var p = progress();
      lead.style.left = (p * 100).toFixed(2) + "%";
      lead.classList.toggle("is-active", p > 0.015 && p < 0.985);
      light(p);
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!frame) frame = requestAnimationFrame(paint);
      },
      { passive: true }
    );
    window.addEventListener("resize", paint);
    paint();
  })();

  /* ---------------------------------------------------------------------
     4. Picker as the real switch.
     The gate is not a one-time landing screen any more: it marks the track
     you are on, it can be driven from the keyboard, and switching plays the
     rows into their new order instead of snapping.
     --------------------------------------------------------------------- */
  (function pickerSwitch() {
    var gate = document.getElementById("profileGate");
    if (!gate) return;

    var tiles = Array.prototype.slice.call(gate.querySelectorAll(".gate-profile-btn"));
    var modeTiles = tiles.filter(function (t) {
      return t.hasAttribute("data-select-mode");
    });
    var menuItems = Array.prototype.slice.call(
      document.querySelectorAll(".nf-drop-item[data-select-mode]")
    );
    var heroTitle = document.querySelector(".billboard-title");
    var chosen = false;
    var manualOpen = false;

    function currentMode() {
      var badge = document.getElementById("heroModeBadge");
      var text = badge ? badge.textContent.toLowerCase() : "";
      return text.indexOf("generalist") > -1 ? "generalist" : "hr";
    }

    var lastMode = null;

    // the switch should be felt: the track pill and the nav chips answer it
    function flashSwitch(mode) {
      if (lastMode === null) { lastMode = mode; return; }
      if (lastMode === mode) return;
      lastMode = mode;
      if (reduced()) return;
      var marks = [];
      var badge = document.getElementById("heroModeBadge");
      if (badge) marks.push(badge);
      Array.prototype.forEach.call(document.querySelectorAll(".mode-chip"), function (c) {
        marks.push(c);
      });
      marks.forEach(function (el) {
        el.classList.remove("is-switching");
        void el.offsetWidth;
        el.classList.add("is-switching");
      });
      setTimeout(function () {
        marks.forEach(function (el) { el.classList.remove("is-switching"); });
      }, 640);
    }

    function paintCurrent() {
      var mode = currentMode();
      flashSwitch(mode);
      modeTiles.forEach(function (tile) {
        var on = tile.getAttribute("data-select-mode") === mode;
        tile.classList.toggle("is-current", on);
        tile.setAttribute("aria-pressed", on ? "true" : "false");
      });
      menuItems.forEach(function (item) {
        item.classList.toggle("is-current", item.getAttribute("data-select-mode") === mode);
      });
    }

    function moveFocusToPage() {
      if (!heroTitle) return;
      heroTitle.setAttribute("tabindex", "-1");
      heroTitle.focus({ preventScroll: true });
    }

    // capture phase so the snapshot is taken before app.js reorders the rows
    document.addEventListener(
      "click",
      function (ev) {
        var target = ev.target;
        if (!target || !target.closest) return;
        var trigger = target.closest("[data-select-mode]");
        if (!trigger) return;
        var keyboard = ev.detail === 0;
        setTimeout(function () {
          paintCurrent();
          chosen = true;
          manualOpen = false;
          if (keyboard) moveFocusToPage();
        }, 0);
      },
      true
    );

    // keyboard: arrows move between the three tiles, Escape leaves the gate
    gate.addEventListener("keydown", function (ev) {
      if (gate.classList.contains("is-hidden")) return;
      var at = tiles.indexOf(document.activeElement);
      var next = null;
      if (ev.key === "ArrowRight" || ev.key === "ArrowDown") next = (at + 1) % tiles.length;
      else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") next = (at - 1 + tiles.length) % tiles.length;
      else if (ev.key === "Home") next = 0;
      else if (ev.key === "End") next = tiles.length - 1;
      if (next !== null) {
        ev.preventDefault();
        tiles[next].focus();
        return;
      }
      if (ev.key === "Escape" && (chosen || manualOpen)) {
        ev.preventDefault();
        gate.classList.add("is-hidden");
        manualOpen = false;
        if (chosen) moveFocusToPage();
        else if (switchBtn) {
          switchBtn.focus();
          // the switch button lives in a closed dropdown; if it cannot take focus, use the heading
          if (document.activeElement !== switchBtn) moveFocusToPage();
        } else moveFocusToPage();
      }
    });

    // reopening the gate: mark the current track, and land on it from the keyboard
    var switchBtn = document.getElementById("switchProfileBtn");
    if (switchBtn) {
      switchBtn.addEventListener("click", function (ev) {
        manualOpen = true;
        paintCurrent();
        if (ev.detail === 0) {
          var current = modeTiles.filter(function (t) {
            return t.classList.contains("is-current");
          })[0];
          setTimeout(function () {
            (current || tiles[0]).focus();
          }, 80);
        }
      });
    }

    paintCurrent();
  })();
  /* ---------------------------------------------------------------------
     5. The switch means something in content.
     Her Dec 8 paper wireframe: both tracks carry the same sections in a
     different order. HR reads About, then the roles descending (Goodfellows,
     Younity, Think School), then her rows. Generalist leads with the work
     she has built, then the roles, then the same rows. Nothing is hidden and
     nothing new is added.
     --------------------------------------------------------------------- */
  (function trackOrder() {
    var browse = document.getElementById("browseRows");
    var catalog = document.getElementById("catalogRows");
    var workRow = document.getElementById("rowWorkExp");
    if (!browse || !catalog) return;

    var PLANS = {
      hr: {
        before: ["rowAboutMe", "rowWorkExp", "rowMyList", "lensBar"],
        inside: [
          "rowTop5",
          "rowEducation",
          "rowMoreWork",
          "culture-row",
          "rowQA",
          "rowBeyondWork",
          "rowConnect"
        ]
      },
      generalist: {
        before: ["rowAboutMe", "rowTop5", "rowWorkExp", "rowMyList", "lensBar"],
        inside: [
          "rowEducation",
          "rowMoreWork",
          "culture-row",
          "rowQA",
          "rowBeyondWork",
          "rowConnect"
        ]
      }
    };

    // her descending order, the same in both tracks
    var ROLES = ["work-goodfellows", "work-younity", "work-think-school"];

    var sections = [];
    ["hr", "generalist"].forEach(function (mode) {
      PLANS[mode].before.concat(PLANS[mode].inside).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && sections.indexOf(el) === -1) sections.push(el);
      });
    });

    var cards = [];
    if (workRow) {
      ROLES.forEach(function (key) {
        var card = workRow.querySelector('.nf-card[data-show="' + key + '"]');
        if (card) cards.push(card);
      });
    }

    var tracked = sections.concat(cards);

    function mode() {
      var chip = document.querySelector(".mode-chip[data-select-mode].is-active");
      return chip && chip.getAttribute("data-select-mode") === "generalist" ? "generalist" : "hr";
    }

    function place() {
      var plan = PLANS[mode()] || PLANS.hr;
      plan.before.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) browse.insertBefore(el, catalog);
      });
      plan.inside.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) catalog.appendChild(el);
      });
      var grid = workRow ? workRow.querySelector(".grid-3") : null;
      if (grid) {
        cards.forEach(function (card) {
          grid.appendChild(card);
        });
      }
    }

    function tops() {
      var map = new Map();
      tracked.forEach(function (el) {
        if (!el.getClientRects().length) return;
        map.set(el, el.getBoundingClientRect().top);
      });
      return map;
    }

    // sections slide to their new place instead of snapping
    function play(before) {
      if (!before || reduced()) return;
      var moves = [];
      tracked.forEach(function (el) {
        var was = before.get(el);
        if (was == null || !el.getClientRects().length) return;
        var dy = was - el.getBoundingClientRect().top;
        if (Math.abs(dy) > 2) moves.push([el, dy]);
      });
      if (!moves.length) return;

      moves.forEach(function (pair) {
        pair[0].classList.add("is-flipping");
        pair[0].style.transition = "none";
        pair[0].style.transform = "translateY(" + pair[1].toFixed(1) + "px)";
      });

      requestAnimationFrame(function () {
        moves.forEach(function (pair) {
          pair[0].style.transition = "transform .42s cubic-bezier(.2,.7,.2,1)";
          pair[0].style.transform = "translateY(0)";
        });
        setTimeout(function () {
          moves.forEach(function (pair) {
            pair[0].style.transition = "";
            pair[0].style.transform = "";
            pair[0].classList.remove("is-flipping");
          });
        }, 470);
      });
    }

    // capture phase: read where everything sits before app.js touches the rows
    document.addEventListener(
      "click",
      function (ev) {
        var target = ev.target;
        if (!target || !target.closest) return;
        if (!target.closest("[data-select-mode]")) return;
        var before = tops();
        setTimeout(function () {
          place();
          play(before);
        }, 0);
      },
      true
    );

    // land on her order for whichever track the page opened in
    place();
  })();
})();
