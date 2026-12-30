/* Motion layer, 30 December. One curve, one duration scale, five behaviours.
   Everything here collapses under prefers-reduced-motion. */

(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("motion");

  // 5. section heads arrive once, one direction
  var heads = document.querySelectorAll(".row-head");
  if (reduce || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(heads, function (h) { h.classList.add("in-view"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    Array.prototype.forEach.call(heads, function (h) { io.observe(h); });
  }

  if (reduce) return;

  // 10. stat tiles count once, and the exact figure is put back at the end
  var figures = document.querySelectorAll(".hero-stat b, .stat b");
  var simple = /^\d+(\.\d+)?[+%]?$/;
  Array.prototype.forEach.call(figures, function (el) {
    var final = el.textContent.trim();
    if (!simple.test(final)) return;
    var digits = final.match(/[\d.]+/)[0];
    var suffix = final.slice(digits.length);
    var decimals = digits.indexOf(".") > -1 ? digits.split(".")[1].length : 0;
    var target = parseFloat(digits);
    var started = false;
    var run = function () {
      if (started) return;
      started = true;
      var t0 = performance.now();
      var step = function (now) {
        var p = Math.min(1, (now - t0) / 900);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = final;
      };
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { run(); io2.disconnect(); } });
      }, { threshold: 0.4 });
      io2.observe(el);
    } else { run(); }
  });

  // 6. one cursor ring, on Selected work only, and only where there is a pointer
  var selected = document.getElementById("selected");
  if (selected && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var ring = document.createElement("div");
    ring.className = "ring-cursor";
    ring.setAttribute("aria-hidden", "true");
    document.body.appendChild(ring);
    var rx = 0, ry = 0, tx = 0, ty = 0, live = false;
    selected.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!live) { rx = tx; ry = ty; live = true; ring.classList.add("on"); }
    });
    selected.addEventListener("pointerleave", function () {
      live = false; ring.classList.remove("on");
    });
    var loop = function () {
      if (live) {
        rx += (tx - rx) * 0.16;
        ry += (ty - ry) * 0.16;
        ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // 7. a circle clip when opening a company page
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (!/^(company-|case\.html)/.test(href)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    var wipe = document.createElement("div");
    wipe.className = "page-wipe";
    wipe.style.setProperty("--wx", e.clientX + "px");
    wipe.style.setProperty("--wy", e.clientY + "px");
    document.body.appendChild(wipe);
    requestAnimationFrame(function () { wipe.classList.add("go"); });
    window.setTimeout(function () { window.location.href = href; }, 620);
  });
})();
