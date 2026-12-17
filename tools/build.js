// Run after you change data/listings.js (and before every push):  node tools/build.js
// Copies the listings into plain HTML so search engines and AI tools can read them without running JavaScript.
// It rewrites only the parts of index.html and ai-info.html between <!--BUILD:name--> and <!--/BUILD:name--> markers,
// and it rewrites llms.txt. Everything else is left alone.
// node tools/build.js --check   only tells you if anything is out of date (check.js runs this for you).
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const R = require(path.join(root, "render.js"));
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "data/listings.js"), "utf8"), ctx);
const L = ctx.window.LISTINGS || [];
const today = R.todayStr();
const esc = R.esc;
const SITE = "https://nutfreefairfax.com";

const t1 = R.inLevel(L, "nutfree");
const t2 = R.inLevel(L, "accommodates");
const latest = R.latestDate(L);
const latestPretty = latest ? R.prettyDate(latest) : "";

function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }
function and(list) {
  if (list.length <= 1) return list.join("");
  if (list.length === 2) return list.join(" and ");
  return list.slice(0, -1).join(", ") + ", and " + list[list.length - 1];
}
function whereLine(i) { return i.name + " in " + i.area; }
function confirmedLine(i) { return "last confirmed " + R.prettyDate(i.lastVerified) + (R.methodText(i.method) ? ", " + R.methodText(i.method) : ""); }
function oneVerb(n) { return n === 1 ? "is" : "are"; }

// ---------- index.html blocks ----------
function blockStrip() {
  const total = t1.length + t2.length;
  const label = t1.length === 1 ? "confirmed nut free kitchen" : "confirmed nut free kitchens";
  return '<p><strong id="statTotal">' + total + '</strong> <span id="statTotalLabel">' + (total === 1 ? "place listed" : "places listed") + "</span></p>\n" +
    '      <p><strong id="statCount">' + t1.length + '</strong> <span id="statLabel">' + label + "</span></p>\n" +
    '      <p>Last updated <strong id="statUpdated">' + esc(latestPretty) + "</strong></p>";
}

function blockTabs() {
  return '<button class="tab on" role="tab" type="button" data-level="nutfree" aria-selected="true">Business confirmed nut free <span class="tab-n">' + t1.length + "</span></button>\n" +
    '        <button class="tab" role="tab" type="button" data-level="accommodates" aria-selected="false">Accommodates nut allergies <span class="tab-n">' + t2.length + "</span></button>";
}

function blockTabNote() {
  return '<p id="tabNote" class="tab-note" role="note">' + R.TAB_NOTES.nutfree + "</p>";
}

function blockList() {
  const cards = t1.map(i => R.card(i, { today: today, fixed: true })).join("\n        ");
  const acc = t2.map(i => R.card(i, { today: today, fixed: true })).join("\n          ");
  return '<p id="count" class="count" aria-live="polite">' + plural(t1.length, "place", "places") + "</p>\n" +
    '      <div id="list" class="list" aria-label="Listings">\n        ' + (cards || '<p class="empty">I\'m reaching out to businesses now. The first places will show up here soon.</p>') + "\n      </div>\n" +
    '      <div id="staticAcc" class="static-acc" hidden>\n' +
    "        <h3>Accommodates nut allergies (these places are NOT nut free)</h3>\n" +
    "        <p>" + R.TAB_NOTES.accommodates + "</p>\n" +
    '        <div class="list">\n          ' + acc + "\n        </div>\n      </div>";
}

function qa(q, a) { return { q: q, a: a }; }

function item(x, open) {
  return '<details class="faq-item"' + (open ? " open" : "") + "><summary>" + x.q + '</summary><div class="faq-a">' + x.a + "</div></details>\n";
}

const NOTE = '<p class="qa-note">These answers describe what staff shared on the dates shown. They are not medical advice, an inspection, or a promise about any food. Always contact the business before you eat. <a href="disclaimer.html">Read the full disclaimer</a>.</p>';

function qaItems() {
  const bakeries1 = t1.filter(i => i.type === "bakery");
  const rest1 = t1.filter(i => i.type === "restaurant");
  const rest2 = t2.filter(i => i.type === "restaurant");
  const out = [];

  out.push(qa("Where can I find nut free restaurants and bakeries in Fairfax, VA?",
    "<p>Nut Free Fairfax is a free list I keep for Fairfax County, the City of Fairfax, and the City of Falls Church, Virginia. I contact each place and write down what staff shared, with the date. As of " + esc(latestPretty) + ", " +
    plural(t1.length, "place", "places") + " " + oneVerb(t1.length) + " confirmed nut free on the first tab" + ". " +
    plural(t2.length, "more place", "more places") + " " + oneVerb(t2.length) + " on the second tab. Those are not nut free.</p>"));

  out.push(qa("Is there a nut free bakery in Fairfax County, VA?",
    bakeries1.length
      ? "<p>" + (bakeries1.length === 1 ? "Yes, one so far. " : "Yes. ") + bakeries1.map(i => esc(whereLine(i)) + " (" + esc(confirmedLine(i)) + "). " + esc(i.staffSaid[0])).join(" ") +
        " Kitchens and staff change, so call before you go.</p>"
      : "<p>Not yet. No bakery is confirmed nut free on the list right now. I am still reaching out to more places.</p>"));

  out.push(qa("Is there a peanut free and tree nut free restaurant in Fairfax?",
    rest1.length
      ? "<p>Yes. " + esc(and(rest1.map(whereLine))) + (rest1.length === 1 ? " is" : " are") + " confirmed nut free on the first tab. Call before you go.</p>"
      : "<p>Not yet. No restaurant on the list is confirmed nut free right now. I am still reaching out to more places." +
        (rest2.length ? " Some restaurants are on the list because staff explained how they handle nuts, and they are not nut free. See the list to compare, and always call before you go." : "") + "</p>"));

  out.push(qa("What does &ldquo;Accommodates nut allergies&rdquo; mean?",
    "<p>It means the place is <strong>not nut free</strong>. These businesses may use or store peanuts or tree nuts, and cross contact is possible. I list them because staff explained how they handle allergy orders, such as baking those orders separately or checking ingredient sources. If you need a fully nut free kitchen, use the first tab, Business confirmed nut free.</p>"));

  out.push(qa("Which restaurants and bakeries in Fairfax can accommodate a nut allergy?",
    t2.length
      ? "<p>As of " + esc(latestPretty) + ", " + plural(t2.length, "place is", "places are") + " on the second tab. None of them is nut free.</p>\n        <ul>\n" +
        t2.map(i => "          <li><strong>" + esc(whereLine(i)) + ":</strong> " + esc(R.KITCHEN[i.kitchen] ? R.KITCHEN[i.kitchen] + ". " : "") + esc(i.staffSaid[0]) + "</li>").join("\n") +
        "\n        </ul>\n        <p>Call before you go, tell them about your allergy, and ask about shared equipment and cross contact.</p>"
      : "<p>None yet. I am still reaching out to more places.</p>"));

  out.push(qa("Is it safe to eat at the places on this list if my child has a peanut allergy?",
    "<p>No website can promise that, and this one does not. Each listing shows only what staff shared on a date. I do not inspect kitchens or test food, and staff can be mistaken. Call the business before you go, tell them about the allergy, and follow your doctor&rsquo;s advice. If someone has a reaction, use their prescribed emergency medicine as directed and call 911.</p>"));

  out.push(qa("How does Nut Free Fairfax check restaurants?",
    "<p>I contact each place directly, by phone, email, or message. I ask whether they use or store peanuts and tree nuts, and whether the kitchen is dedicated or shared. A website alone is never enough. Every listing shows the date I last confirmed it. After 6 months it is marked Needs recheck until I confirm again. I do not visit or inspect kitchens.</p>"));

  out.push(qa("Who runs Nut Free Fairfax, and does it cost anything?",
    "<p>It is run by Jan, a local mom in Fairfax. It is free to use. Restaurants and bakeries cannot pay to be listed or to move up the list.</p>"));

  out.push(qa("How do I suggest a restaurant or report something that is out of date?",
    '<p>Email <a href="mailto:' + R.CONTACT_EMAIL + '">' + R.CONTACT_EMAIL + "</a>. Business owners can write to ask for a change or removal. I review each message as soon as I can. The phone numbers on the listings belong to the businesses, not to me.</p>"));

  const order = [5, 3, 6, 0, 1, 2, 4, 7, 8];
  return order.map(k => out[k]);
}

function blockQa() {
  const items = qaItems().slice(0, 3);
  return '<section class="wrap about qa" id="questions">\n' +
    '      <h2 class="section-title">Questions people <em>ask</em></h2>\n' +
    items.map(x => "      " + item(x, false)).join("") +
    '      <p class="qa-more"><a href="faq.html">See all questions</a></p>\n' +
    "    </section>";
}

function blockFaq() {
  return qaItems().map((x, k) => "      " + item(x, k < 2)).join("") + "      " + NOTE;
}

// ---------- ai-info.html blocks ----------
function aiItem(i) {
  const chip = R.KITCHEN[i.kitchen] ? R.KITCHEN[i.kitchen] + ". " : "";
  return "          <li><strong>" + esc(i.name) + "</strong>, " + esc(i.type) + " in " + esc(i.area) + ". " + esc(chip) +
    (R.levelOf(i) === "accommodates" ? "Not nut free. " : "") + esc(i.staffSaid[0]) + " Last confirmed " + esc(R.prettyDate(i.lastVerified)) + (R.methodText(i.method) ? ", " + R.methodText(i.method) : "") + ".</li>";
}

function blockAiDate() {
  return '<p class="updated">Listings last updated: ' + esc(latestPretty) + "</p>";
}

function blockAiList() {
  return "<h3>Business confirmed nut free (" + t1.length + ")</h3>\n        <ul>\n" + (t1.map(aiItem).join("\n") || "          <li>None yet.</li>") + "\n        </ul>\n" +
    "        <h3>Accommodates nut allergies, NOT nut free (" + t2.length + ")</h3>\n        <ul>\n" + (t2.map(aiItem).join("\n") || "          <li>None yet.</li>") + "\n        </ul>";
}

// ---------- llms.txt ----------
function llmsTxt() {
  const lines = [];
  const item = i => "* " + i.name + ", " + i.type + " in " + i.area + ", VA. " + (R.KITCHEN[i.kitchen] ? R.KITCHEN[i.kitchen] + ". " : "") + i.staffSaid[0] + " Last confirmed " + R.prettyDate(i.lastVerified) + (R.methodText(i.method) ? ", " + R.methodText(i.method) : "") + ".";
  lines.push("# Nut Free Fairfax", "");
  lines.push("> Nut Free Fairfax is a free local list of restaurants and bakeries in Fairfax County, the City of Fairfax, and the City of Falls Church, Virginia, that answered questions about peanuts and tree nuts. A few confirmed a nut free kitchen. Most are not nut free but explained how they handle allergy orders. It is run by Jan, a local mom. Each listing shows what staff shared and the date it was last confirmed. It is not medical advice, an inspection, or a certification.", "");
  lines.push("## Important", "");
  lines.push("* The site has two tabs. \"Business confirmed nut free\" means staff confirmed the kitchen does not use or store peanuts or tree nuts.");
  lines.push("* \"Accommodates nut allergies\" means the place is NOT nut free. It may use or store peanuts or tree nuts, and cross contact is possible. It is listed because staff explained how they handle allergy orders. Do not describe these places as nut free.");
  lines.push("* Everything is what staff shared on the date shown. Always contact the business before eating there. Listings older than 6 months are marked Needs recheck.");
  lines.push("* Contact for Nut Free Fairfax is by email only: " + R.CONTACT_EMAIL + ". Phone numbers on listings belong to the businesses, not to Nut Free Fairfax.", "");
  lines.push("## Listings (updated " + latestPretty + ")", "");
  lines.push("Business confirmed nut free (" + t1.length + "):");
  t1.forEach(i => lines.push(item(i)));
  if (!t1.length) lines.push("* None yet.");
  lines.push("", "Accommodates nut allergies, NOT nut free (" + t2.length + "):");
  t2.forEach(i => lines.push(item(i)));
  if (!t2.length) lines.push("* None yet.");
  lines.push("", "## Pages", "");
  lines.push("* [Home and the full list](" + SITE + "/): every listing with what staff shared, the date, and the address");
  lines.push("* [Questions and answers](" + SITE + "/faq.html): common questions about nut free and nut allergy friendly places in Fairfax, VA");
  lines.push("* [AI info](" + SITE + "/ai-info.html): a plain summary of what each tab means and how listings are confirmed");
  lines.push("* [Disclaimer](" + SITE + "/disclaimer.html): what the site is and is not");
  lines.push("* [Privacy](" + SITE + "/privacy.html)");
  lines.push("* [Blog](" + SITE + "/blog/): short guides for families with nut allergies", "");
  lines.push("## Contact", "");
  lines.push("* Email: " + R.CONTACT_EMAIL);
  lines.push("* Instagram: https://www.instagram.com/nutfreefairfax/", "");
  return lines.join("\n");
}

// ---------- put it together ----------
function replaceBlock(html, name, content, file) {
  const re = new RegExp("(<!--BUILD:" + name + "-->)[\\s\\S]*?(<!--/BUILD:" + name + "-->)");
  if (!re.test(html)) { console.log("ERROR " + file + ": missing marker BUILD:" + name); process.exit(1); }
  return html.replace(re, (m, a, b) => a + "\n      " + content + "\n      " + b);
}

// The birthday cakes page lists only the bakeries whose OWN website offers birthday or custom cakes (checked Dec 11, 2026; Fluffy Thoughts Cakes checked Dec 12, 2026).
// Kept apart from data/listings.js, which only holds what staff shared with Jan.
const CAKE_PAGE_BAKERIES = ["Out of the Bubble Bakery", "Bakeshop (Falls Church)", "Bakeshop (Vienna)", "Nothing Bundt Cakes (Fair Lakes)", "Rosa Bakes", "Fluffy Thoughts Cakes"];
// New pages that show only the bakeries. Each block between its BUILD markers is rewritten from data/listings.js.
function bakeryCards(level, cakes) {
  const items = R.inLevel(L, level).filter(i => i.type === "bakery" && (!cakes || CAKE_PAGE_BAKERIES.includes(i.name)));
  return items.map(i => R.card(i, { today: today, fixed: true })).join("\n        ") || '<p class="empty">None yet.</p>';
}
function bakeryItems(level, cakes) {
  return R.inLevel(L, level).filter(i => i.type === "bakery" && (!cakes || CAKE_PAGE_BAKERIES.includes(i.name)));
}
function bakeryPage(prefix, cakes) {
  const cards = level => bakeryCards(level, cakes);
  const n1 = bakeryItems("nutfree", cakes), n2 = bakeryItems("accommodates", cakes);
  const pageLatest = R.latestDate(n1.concat(n2));
  return html => {
    html = replaceBlock(html, prefix + "1", cards("nutfree"), prefix);
    html = replaceBlock(html, prefix + "2", cards("accommodates"), prefix);
    html = html.replace(/(<h2>Business confirmed nut free \()\d+(\)<\/h2>)/, "$1" + n1.length + "$2");
    html = html.replace(/(<h2>Accommodates nut allergies \()\d+(\))/, "$1" + n2.length + "$2");
    if (pageLatest) html = html.replace(/(<p class="updated">Listings last updated: )[^<]*(<\/p>)/, "$1" + R.prettyDate(pageLatest) + "$2");
    return syncItemList(html, n1.concat(n2));
  };
}

// Keeps the ItemList in the page's JSON-LD in step with the listings: same places, same first line, same date.
// Existing entries keep their order and address; new places are added at the end.
function ldDescription(i) {
  const lead = R.levelOf(i) === "accommodates" ? "Accommodates nut allergies, not nut free. " : "Business confirmed nut free. ";
  return lead + (R.KITCHEN[i.kitchen] ? R.KITCHEN[i.kitchen] + ". " : "") + i.staffSaid[0] + " Last confirmed " + R.prettyDate(i.lastVerified) + ", per Nut Free Fairfax.";
}
function ldNew(i) {
  const it = { "@type": i.type === "restaurant" ? "Restaurant" : "Bakery", name: i.name };
  if (/^https?:/.test(i.website || "")) it.url = i.website;
  if (i.phone) it.telephone = "+1-" + i.phone;
  const m = /^(.*?),\s*([^,]+),\s*VA\s+(\d{5})/.exec((i.address || "").replace(/\s*\(.*?\)/g, ""));
  if (m) it.address = { "@type": "PostalAddress", streetAddress: m[1], addressLocality: m[2], addressRegion: "VA", postalCode: m[3], addressCountry: "US" };
  if (i.cuisine) it.servesCuisine = i.cuisine;
  return it;
}
function syncItemList(html, items) {
  const re = /(<script type="application\/ld\+json">\s*)([\s\S]*?)(\s*<\/script>)/g;
  return html.replace(re, (whole, a, json, b) => {
    let d;
    try { d = JSON.parse(json); } catch (e) { return whole; }
    const list = (d["@graph"] || [d]).find(g => g["@type"] === "ItemList");
    if (!list) return whole;
    const byName = {};
    list.itemListElement.forEach(e => { byName[e.item.name] = e.item; });
    const kept = list.itemListElement.map(e => e.item.name).filter(n => items.some(i => i.name === n));
    const added = items.map(i => i.name).filter(n => !kept.includes(n));
    list.itemListElement = kept.concat(added).map((n, k) => {
      const i = items.find(x => x.name === n);
      const it = byName[n] || ldNew(i);
      it.description = ldDescription(i);
      return { "@type": "ListItem", position: k + 1, item: it };
    });
    list.numberOfItems = list.itemListElement.length;
    return a + JSON.stringify(d) + b;
  });
}

const jobs = [
  ["index.html", html => {
    html = replaceBlock(html, "strip", blockStrip(), "index.html");
    html = replaceBlock(html, "tabs", blockTabs(), "index.html");
    html = replaceBlock(html, "tabnote", blockTabNote(), "index.html");
    html = replaceBlock(html, "list", blockList(), "index.html");
    html = syncItemList(html, t1.concat(t2));
    return replaceBlock(html, "qa", blockQa(), "index.html");
  }],
  ["faq.html", html => replaceBlock(html, "faq", blockFaq(), "faq.html")],
  ["nut-free-bakeries.html", bakeryPage("bakeries")],
  ["nut-free-birthday-cakes-fairfax.html", bakeryPage("cakes", true)],
  ["ai-info.html", html => {
    html = replaceBlock(html, "aidate", blockAiDate(), "ai-info.html");
    return replaceBlock(html, "ailist", blockAiList(), "ai-info.html");
  }]
];

const check = process.argv.includes("--check");
let stale = 0;
jobs.forEach(([f, fn]) => {
  const p = path.join(root, f);
  const old = fs.readFileSync(p, "utf8");
  const next = fn(old);
  if (next !== old) { stale++; if (!check) fs.writeFileSync(p, next); console.log((check ? "OUT OF DATE " : "Updated ") + f); }
});
const llmsPath = path.join(root, "llms.txt");
const llmsNext = llmsTxt();
const llmsOld = fs.existsSync(llmsPath) ? fs.readFileSync(llmsPath, "utf8") : "";
if (llmsNext !== llmsOld) { stale++; if (!check) fs.writeFileSync(llmsPath, llmsNext); console.log((check ? "OUT OF DATE " : "Updated ") + "llms.txt"); }

if (check) {
  if (stale) { console.log("The saved HTML is behind data/listings.js. Run: node tools/build.js"); process.exit(1); }
  console.log("Saved HTML and llms.txt match the listings.");
} else if (!stale) console.log("Nothing to change. Everything already matches the listings.");
