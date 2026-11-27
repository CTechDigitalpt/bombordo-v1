document.addEventListener("DOMContentLoaded", () => {
  // Desktop language switcher
  const desktopToggle = document.getElementById("languageToggle");
  const desktopMenu = document.getElementById("languageMenu");

  // Mobile language switcher
  const mobileToggle = document.getElementById("mobileLanguageToggle");
  const mobileMenu = document.getElementById("mobileLanguageMenu");

  // Detect current page language
  const isEnglish = window.location.pathname.includes("-en");
  const langText = isEnglish ? "EN ▾" : "PT ▾";

  if (desktopToggle) desktopToggle.innerHTML = langText;
  if (mobileToggle) mobileToggle.innerHTML = langText;

  // Desktop toggle
  if (desktopToggle && desktopMenu) {
    desktopToggle.addEventListener("click", () => {
      desktopMenu.classList.toggle("show");
    });
  }

  // Mobile toggle
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("show");
    });
  }

  // Close menus on outside click
  document.addEventListener("click", (e) => {
    if (desktopToggle && desktopMenu && !desktopToggle.contains(e.target) && !desktopMenu.contains(e.target)) {
      desktopMenu.classList.remove("show");
    }
    if (mobileToggle && mobileMenu && !mobileToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove("show");
    }
  });
});