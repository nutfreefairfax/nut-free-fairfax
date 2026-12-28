// Shared by the browser (app.js) and the build script (tools/build.js).
// One place that turns a listing into HTML, so the page crawlers see matches the page people see.
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.NFFRender = factory();
})(typeof self !== "undefined" ? self : this, function () {
  var RECHECK_DAYS = 183; // about 6 months
  var CONTACT_EMAIL = "nutfreefairfax@gmail.com";
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  var TAB_NOTES = {
    nutfree:
      "Businesses that confirmed their kitchens are peanut and tree nut free. This information comes from the business and was not independently inspected.",
    accommodates:
      "These places are not nut free, and nuts may be used in their kitchens or pose a risk of cross-contact. " +
      "They’ve shared how they handle food allergy requests, which I’ve included to help you make informed choices. " +
      "Please remember that practices can vary, and no allergen-free meal is guaranteed. " +
      "Always call ahead, discuss your specific allergy with the staff, and decide if you’re comfortable dining there."
  };

  var KITCHEN = {
    dedicated: "Business reported dedicated nut free kitchen",
    shared: "No nuts on menu, shared kitchen",
    nuts: "Uses nuts in the kitchen",
    stored: "Nuts stored on site"
  };

  function levelOf(i) { return i.level === "accommodates" ? "accommodates" : "nutfree"; }

  function todayStr(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }

  function dayNum(s) {
    var p = s.split("-");
    return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
  }

  // Whole days between a YYYY-MM-DD date and today (or the "today" you pass in).
  function daysSince(dateStr, today) {
    return dayNum(today || todayStr()) - dayNum(dateStr);
  }

  function esc(s) {
    return (s == null ? "" : String(s))
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function prettyDate(dateStr) {
    var p = dateStr.split("-");
    return MONTHS[+p[1] - 1] + " " + (+p[2]) + ", " + p[0];
  }

  function safeUrl(u) { return /^https?:\/\//i.test(u || "") ? u : ""; }

  function kitchenChip(k) {
    return KITCHEN[k] ? '<p class="chips"><span class="chip">' + KITCHEN[k] + "</span></p>" : "";
  }

  function saidList(v) {
    var lines = Array.isArray(v) ? v : (v ? [v] : []);
    return lines.length
      ? '<ul class="said">' + lines.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>"
      : "";
  }

  // The standard Important line. The same wording on both tabs. Only the optional notCovered sentence changes per place.
  function importantText(item) {
    var noun = item.type === "restaurant" ? "restaurant" : "bakery";
    var contact = "Contact the " + noun + " directly to confirm its current practices.";
    return "This is what staff shared, not an inspection. " + (item.notCovered ? item.notCovered + " " : "") + contact;
  }

  // One line for summary pages (FAQ, AI page, llms.txt): the first staff line, plus what the business's own website says, if anything.
  function summaryText(item) {
    var web = item.websiteSays && item.websiteSays.length ? " " + item.websiteSays.join(" ") : "";
    return item.staffSaid[0] + web;
  }

  function methodText(m) {
    return ({ phone: "by phone", email: "by email", message: "by message" })[m] || "";
  }

  function methodLabel(m) {
    return ({ phone: "Phone", email: "Email", message: "Message" })[m] || "";
  }

  // opts.today: a YYYY-MM-DD date (build script). opts.fixed: leave out the "N days ago" part, so the saved HTML stays the same all day.
  function card(item, opts) {
    opts = opts || {};
    var age = daysSince(item.lastVerified, opts.today);
    var old = age > RECHECK_DAYS;
    var acc = levelOf(item) === "accommodates";
    var badge = old
      ? '<span class="badge old">Needs recheck</span>'
      : acc
        ? '<span class="badge acc">Accommodates, not nut free</span>'
        : '<span class="badge ok">Confirmed with the business</span>';
    var tel = (item.phone || "").replace(/[^0-9+]/g, "");
    var site = safeUrl(item.website);
    return (
      '<article class="card' + (old ? " is-old" : "") + (acc ? " is-acc" : "") + '">' +
        '<div class="card-top"><h3>' + esc(item.cardTitle || item.name) + "</h3>" + badge + "</div>" +
        '<p class="meta">' + esc([item.type, item.cuisine, item.area].filter(Boolean).join(" · ")) + "</p>" +
        kitchenChip(item.kitchen) +
        (acc ? '<p class="warn-line">This is not a nut free kitchen. Call before you go and tell them about your allergy.</p>' : "") +
        '<p class="said-label">What the staff shared</p>' +
        saidList(item.staffSaid) +
        (item.websiteSays && item.websiteSays.length ? '<p class="said-label">What their website says</p>' + saidList(item.websiteSays) : "") +
        '<p class="important"><strong>Important:</strong> ' + esc(importantText(item)) + "</p>" +
        '<p class="verified"><strong>Last confirmed:</strong> ' + esc(prettyDate(item.lastVerified)) +
          (methodLabel(item.method) ? '<span class="method">Confirmation method: ' + methodLabel(item.method) + "</span>" : "") + "</p>" +
        '<div class="links" data-nosnippet>' +
          (tel ? '<a href="tel:' + esc(tel) + '">Call ' + esc(item.phone) + "</a>" : "") +
          (site ? ' <a href="' + esc(site) + '" rel="noopener noreferrer nofollow">Website</a>' : "") +
        "</div>" +
        '<div class="addr" data-nosnippet>' + esc(item.address) + "</div>" +
        '<p class="report"><a href="mailto:' + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Correction: " + item.name) + '">See something out of date? Tell me.</a></p>' +
      "</article>"
    );
  }

  function sortName(i) { return i.name.replace(/^the\s+/i, "").toLowerCase(); }
  function sorted(items) { return items.slice().sort(function (a, b) { return sortName(a).localeCompare(sortName(b)); }); }
  function inLevel(all, level) { return sorted(all.filter(function (i) { return levelOf(i) === level; })); }
  function latestDate(all) { return all.map(function (i) { return i.lastVerified; }).sort().pop() || ""; }

  return {
    RECHECK_DAYS: RECHECK_DAYS, CONTACT_EMAIL: CONTACT_EMAIL, TAB_NOTES: TAB_NOTES, KITCHEN: KITCHEN,
    levelOf: levelOf, todayStr: todayStr, daysSince: daysSince, esc: esc, prettyDate: prettyDate,
    card: card, importantText: importantText, summaryText: summaryText, methodText: methodText,
    sorted: sorted, inLevel: inLevel, latestDate: latestDate
  };
});
