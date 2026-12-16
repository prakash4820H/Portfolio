/* ============================================================
   Jaya Prakash Pinninti — portfolio scripts
   Small and dependency free.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- header state on scroll ---------- */
  var head = document.getElementById("nav");

  if (head) {
    var onScroll = function () {
      head.classList.toggle("is-stuck", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- highlight the current section in the nav ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = {};

  links.forEach(function (a) {
    var id = (a.getAttribute("href") || "").replace("#", "");
    var el = document.getElementById(id);
    if (el) sections[id] = a;
  });

  var setActive = function (id) {
    links.forEach(function (a) {
      a.classList.remove("is-active");
      a.removeAttribute("aria-current");
    });
    var link = sections[id];
    if (link) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "true");
    }
  };

  if ("IntersectionObserver" in window && Object.keys(sections).length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    Object.keys(sections).forEach(function (id) {
      io.observe(document.getElementById(id));
    });
  }

  /* ---------- copy email ---------- */
  var copyBtns = document.querySelectorAll("[data-copy]");

  Array.prototype.forEach.call(copyBtns, function (btn) {
    var timer;

    var done = function () {
      btn.textContent = "Copied";
      btn.classList.add("is-copied");
      clearTimeout(timer);
      timer = setTimeout(function () {
        btn.textContent = btn.getAttribute("data-label") || "Copy email";
        btn.classList.remove("is-copied");
      }, 2000);
    };

    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy") || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
        return;
      }
      var box = document.createElement("textarea");
      box.value = text;
      box.setAttribute("readonly", "");
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      try {
        document.execCommand("copy");
        done();
      } catch (e) {}
      document.body.removeChild(box);
    });
  });
})();
