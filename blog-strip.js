// Home page: shows the newest blog posts, read from blog/index.html so nothing has to be updated by hand.
// If anything fails, the plain HTML already in the homepage stays as it is.
(function () {
  var box = document.getElementById("from-blog");
  var list = document.getElementById("blogStrip");
  if (!box || !list || !window.fetch || !window.DOMParser) return;
  fetch("blog/index.html", { credentials: "same-origin" })
    .then(function (r) { if (!r.ok) throw new Error("no blog"); return r.text(); })
    .then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var items = doc.querySelectorAll(".post-list li");
      if (!items.length) return;
      var fresh = [];
      Array.prototype.slice.call(items, 0, 3).forEach(function (li) {
        var n = document.importNode(li, true);
        Array.prototype.forEach.call(n.querySelectorAll("a[href]"), function (a) {
          var h = a.getAttribute("href");
          if (!/^(https?:|mailto:|#|\/)/.test(h)) a.setAttribute("href", "blog/" + h);
        });
        Array.prototype.forEach.call(n.querySelectorAll("img[src]"), function (img) {
          var s = img.getAttribute("src");
          if (s.indexOf("../") === 0) img.setAttribute("src", s.slice(3));
        });
        Array.prototype.forEach.call(n.querySelectorAll("h2"), function (h) {
          var h3 = document.createElement("h3");
          while (h.firstChild) h3.appendChild(h.firstChild);
          h.parentNode.replaceChild(h3, h);
        });
        fresh.push(n);
      });
      // The homepage already has these posts in plain HTML. Replace them with the latest from the blog page, so nothing shows twice.
      while (list.firstChild) list.removeChild(list.firstChild);
      fresh.forEach(function (n) { list.appendChild(n); });
      box.hidden = false;
    })
    .catch(function () {});
})();
