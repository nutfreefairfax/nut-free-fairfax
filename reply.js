// Forms on the site (reply box on blog posts, signup on the home page).
// Sends the form to Web3Forms without leaving the page.
// If this file fails to load, the form still posts to Web3Forms the normal way.
(function () {
  if (!window.fetch || !window.FormData) return;
  Array.prototype.forEach.call(document.querySelectorAll(".reply-form"), function (f) {
    var status = f.querySelector(".reply-status");
    var button = f.querySelector("button");
    var thanks = f.getAttribute("data-thanks") || "Got it. Thank you. I read every reply.";
    var how = f.elements.how_did_you_find_us, wrap = f.querySelector(".how-typed");
    if (how && wrap) {
      var sync = function () { wrap.hidden = how.value.indexOf("AI tool") === -1; };
      how.addEventListener("change", sync);
      f.addEventListener("reset", function () { setTimeout(sync, 0); });
    }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (f.elements.botcheck && f.elements.botcheck.checked) return;
      button.disabled = true;
      status.textContent = "Sending.";
      var fd = new FormData(f);
      // Blank optional fields are not sent. An empty email can make the form service reject the message.
      ["name", "email", "how_did_you_find_us", "what_they_typed"].forEach(function (k) { if (fd.has(k) && String(fd.get(k)).trim() === "") fd.delete(k); });
      fetch(f.action, { method: "POST", headers: { Accept: "application/json" }, body: fd })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d || !d.success) { var err = new Error("not sent"); err.detail = d && d.message; throw err; }
          f.reset();
          status.textContent = thanks;
          button.disabled = false;
        })
        .catch(function (err) {
          var why = err && err.detail ? " (" + String(err.detail).slice(0, 120) + ")" : "";
          status.textContent = "That did not go through" + why + ". Please email nutfreefairfax@gmail.com instead.";
          button.disabled = false;
        });
    });
  });
})();
