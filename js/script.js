/* Ahmad Kholil Ahya Ainul Yaqin: personal website. Vanilla JS. */
(function () {
  "use strict";
  var header = document.querySelector(".site-header"), nav = document.getElementById("site-nav"), toggle = document.querySelector(".menu-toggle"), lastY = scrollY;
  function onScroll() { var y = scrollY; header.classList.toggle("is-solid", y > 24); if (!nav.classList.contains("is-open")) header.classList.toggle("is-hidden", y > lastY && y > 240); lastY = y; }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function setMenu(o) { nav.classList.toggle("is-open", o); header.classList.toggle("menu-open", o); toggle.setAttribute("aria-expanded", String(o)); toggle.textContent = o ? "Tutup" : "Menu"; document.body.style.overflow = o ? "hidden" : ""; }
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  matchMedia("(min-width: 900px)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });
  var links = [].slice.call(nav.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) links.forEach(function (a) { a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id); }); }); }, { rootMargin: "-45% 0px -50% 0px" });
    ["about", "prestasi", "pengalaman", "keahlian", "kontak"].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }
})();
