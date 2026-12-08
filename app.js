(function () {
  var R = window.NFFRender;
  var listEl = document.getElementById("list");
  var countEl = document.getElementById("count");
  var areaEl = document.getElementById("area");
  var typeEl = document.getElementById("type");
  var hideOldEl = document.getElementById("hideOld");
  var tabBtns = document.querySelectorAll(".tab");
  var tabNoteEl = document.getElementById("tabNote");
  var currentLevel = "nutfree"; // "nutfree" or "accommodates"
  var LISTINGS = window.LISTINGS || [];

  // The saved page already holds a plain copy of every place, for search engines and AI tools. The live list below replaces it.
  var staticAcc = document.getElementById("staticAcc");
  if (staticAcc && staticAcc.parentNode) staticAcc.parentNode.removeChild(staticAcc);

  function render() {
    var area = areaEl.value;
    var type = typeEl.value;
    var hideOld = hideOldEl.checked;
    var items = LISTINGS.filter(function (i) {
      if (R.levelOf(i) !== currentLevel) return false;
      if (type !== "all" && i.type !== type) return false;
      if (hideOld && R.daysSince(i.lastVerified) > R.RECHECK_DAYS) return false;
      if (area !== "all" && i.area !== area) return false;
      return true;
    });
    items = R.sorted(items); // alphabetical, ignores a leading "The "
    var noneInTab = !LISTINGS.some(function (i) { return R.levelOf(i) === currentLevel; });
    listEl.innerHTML = items.map(function (i) { return R.card(i); }).join("") ||
      '<p class="empty">' + (noneInTab
        ? "I'm reaching out to businesses now. The first places will show up here soon."
        : "Nothing here yet. Try a different area or type.") + "</p>";
    // On the first tab, point to the second tab so visitors do not think the list is only one place.
    var accN = countFor("accommodates");
    if (currentLevel === "nutfree" && accN > 0) {
      var only = countFor("nutfree") === 1;
      listEl.innerHTML += '<div class="more-tab"><p>' +
        (only ? "It\u2019s the only fully nut-free kitchen currently listed." : "Looking for more options?") +
        '</p><button type="button" class="btn ghost" data-go="accommodates">See ' + accN +
        (accN === 1 ? " place that accommodates" : " places that accommodate") + " nut allergies</button></div>";
    }
    countEl.textContent = items.length + (items.length === 1 ? " place" : " places");
    tabNoteEl.innerHTML = R.TAB_NOTES[currentLevel];
    tabNoteEl.hidden = !R.TAB_NOTES[currentLevel];
  }

  // Fill the Area dropdown from the listings in the open tab, so you never edit it by hand.
  function buildAreas() {
    var seen = {};
    LISTINGS.forEach(function (i) {
      if (R.levelOf(i) === currentLevel && i.area) seen[i.area] = true;
    });
    areaEl.innerHTML = '<option value="all">All areas</option>';
    Object.keys(seen).sort().forEach(function (name) {
      var o = document.createElement("option");
      o.value = name; o.textContent = name;
      areaEl.appendChild(o);
    });
  }

  function countFor(level) {
    return LISTINGS.filter(function (i) { return R.levelOf(i) === level; }).length;
  }

  function setTab(level) {
    currentLevel = level;
    Array.prototype.forEach.call(tabBtns, function (b) {
      var on = b.getAttribute("data-level") === level;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.classList.toggle("on", on);
      b.querySelector(".tab-n").textContent = countFor(b.getAttribute("data-level"));
    });
    buildAreas();
    render();
  }

  Array.prototype.forEach.call(tabBtns, function (b) {
    b.addEventListener("click", function () { setTab(b.getAttribute("data-level")); });
  });

  listEl.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-go]") : null;
    if (!b) return;
    setTab(b.getAttribute("data-go"));
    var tabs = document.querySelector(".tabs");
    if (tabs && tabs.scrollIntoView) tabs.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  [areaEl, typeEl, hideOldEl].forEach(function (el) {
    el.addEventListener("input", render);
  });

  // Stats strip
  document.getElementById("statTotal").textContent = LISTINGS.length;
  document.getElementById("statTotalLabel").textContent = LISTINGS.length === 1 ? "place listed" : "places listed";
  document.getElementById("statCount").textContent = countFor("nutfree");
  document.getElementById("statLabel").textContent = countFor("nutfree") === 1 ? "confirmed nut free kitchen" : "confirmed nut free kitchens";
  if (LISTINGS.length) {
    document.getElementById("statUpdated").textContent = R.prettyDate(R.latestDate(LISTINGS));
  }
  setTab("nutfree");
})();
