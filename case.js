/* Renders one case study on case.html from the shared content in cases.js. */
(function () {
  var CASES = window.CASES || {};
  var params = new URLSearchParams(window.location.search);
  var key = params.get("p") || "assessment";
  var data = CASES[key];
  if (!data) {
    key = Object.keys(CASES)[0];
    data = CASES[key];
  }
  if (!data) return;

  document.title = data.title + " | Ashwini Pillai";
  document.getElementById("caseOrg").textContent = data.org;
  document.getElementById("caseTitle").textContent = data.title;
  document.getElementById("caseMeta").textContent = data.meta;
  document.getElementById("caseSituation").textContent = data.situation;
  document.getElementById("caseDid").textContent = data.did;
  document.getElementById("caseResult").textContent = data.result;
  document.getElementById("caseRole").textContent = data.role;

  var links = document.getElementById("caseLinks");
  (data.links || []).forEach(function (item) {
    var a = document.createElement("a");
    a.className = "btn btn-secondary";
    a.href = item.href;
    a.textContent = item.label;
    if (/^https?:/.test(item.href)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    links.appendChild(a);
  });

  // Point the "next case" list at the two other cases, in a fixed rotation.
  var order = ["assessment", "wellbeing", "scorecards"];
  var others = order.filter(function (k) {
    return k !== key && CASES[k];
  });
  var nextLinks = document.querySelectorAll("[data-next]");
  Array.prototype.forEach.call(nextLinks, function (a, i) {
    var target = others[i % others.length];
    if (!target) return;
    a.href = "case.html?p=" + target;
    a.querySelector("span").textContent = "Next case";
    a.lastChild.textContent = " " + CASES[target].title;
  });
})();
