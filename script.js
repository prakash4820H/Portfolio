/* ============================================================
   Jaya Prakash Pinninti — portfolio scripts
   Small and dependency free.
   ============================================================ */

(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- sticky nav ---------- */
  var nav = document.getElementById("nav");

  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("is-stuck", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- scroll reveal ---------- */
  var items = document.querySelectorAll(".reveal");

  var showAll = function () {
    for (var i = 0; i < items.length; i++) items[i].classList.add("is-in");
  };

  if (reduce || !("IntersectionObserver" in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;

          // stagger siblings a little for a nicer cascade
          var parent = el.parentElement;
          var sibs = parent ? Array.prototype.filter.call(parent.children, function (c) {
            return c.classList && c.classList.contains("reveal");
          }) : [];
          var idx = sibs.indexOf(el);
          if (idx > 0) el.style.setProperty("--d", Math.min(idx * 70, 350) + "ms");

          el.classList.add("is-in");
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    for (var i = 0; i < items.length; i++) io.observe(items[i]);
  }

})();
