// Portfolio behaviour: footer year + project language filter.
// Everything works without JavaScript — all projects are visible by default.
(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var buttons = Array.prototype.slice.call(
    document.querySelectorAll(".filter-button")
  );
  var cards = Array.prototype.slice.call(
    document.querySelectorAll(".project-card")
  );
  var status = document.getElementById("filter-status");
  if (!buttons.length || !cards.length) return;

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");

      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === button));
      });

      var visible = 0;
      cards.forEach(function (card) {
        var show =
          filter === "all" || card.getAttribute("data-language") === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (status) {
        status.textContent =
          filter === "all"
            ? "Showing all " + cards.length + " projects."
            : "Showing " + visible + " of " + cards.length + " projects.";
      }
    });
  });
})();
