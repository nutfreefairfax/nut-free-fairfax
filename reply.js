// Reply box on blog posts. Sends the form to Web3Forms without leaving the page.
// If this file fails to load, the form still posts to Web3Forms the normal way.
(function () {
  var f = document.querySelector(".reply-form");
  if (!f || !window.fetch || !window.FormData) return;
  var status = f.querySelector(".reply-status");
  var button = f.querySelector("button");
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
        status.textContent = "Got it. Thank you. I read every reply.";
        button.disabled = false;
      })
      .catch(function () {
        status.textContent = "That did not go through. Please email nutfreefairfax@gmail.com instead.";
        button.disabled = false;
      });
  });
})();
