// Мобильное меню (бургер) — общее для обеих страниц
(function () {
  var header = document.querySelector(".header");
  var burger = document.querySelector(".header__burger");
  if (!header || !burger) return;

  function setOpen(open) {
    header.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  }

  burger.addEventListener("click", function () {
    setOpen(!header.classList.contains("is-open"));
  });

  // закрываем после выбора пункта, по Esc и при клике вне меню
  header.querySelectorAll(".nav__link").forEach(function (link) {
    link.addEventListener("click", function () { setOpen(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
  document.addEventListener("click", function (e) {
    if (!header.contains(e.target)) setOpen(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 820) setOpen(false);
  });
})();
