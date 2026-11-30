// Forms on the site (reply box on blog posts, signup on the home page).
// Sends the form to Web3Forms without leaving the page.
// If this file fails to load, the form still posts to Web3Forms the normal way.
(function () {
  if (!window.fetch || !window.FormData) return;
  Array.prototype.forEach.call(document.querySelectorAll(".reply-form"), function (f) {
    var status = f.querySelector(".reply-status");
    var button = f.querySelector("button");
    var thanks = f.getAttribute("data-thanks") || "Got it. Thank you. I read every reply.";
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (f.elements.botcheck && f.elements.botcheck.checked) return;
      button.disabled = true;
      status.textContent = "Sending.";
      fetch(f.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d || !d.success) throw new Error("not sent");
          f.reset();
          status.textContent = thanks;
          button.disabled = false;
        })
        .catch(function () {
          status.textContent = "That did not go through. Please email nutfreefairfax@gmail.com instead.";
          button.disabled = false;
        });
    });
  });
})();
