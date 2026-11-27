document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".mobile-menu-toggle");
  const menu = document.querySelector(".mobile-menu");
  const links = document.querySelectorAll(".mobile-menu a");
  const orderBtn = document.querySelector(".mobile-menu .btn-primary");

  function closeMenu() {
    btn.classList.remove("active");
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }

  function openMenu() {
    btn.classList.add("active");
    menu.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
  }

  btn.addEventListener("click", () => {
    menu.classList.contains("open") ? closeMenu() : openMenu();
  });

  links.forEach(link => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  if (orderBtn) {
    orderBtn.addEventListener("click", () => {
      closeMenu();
    });
  }
});