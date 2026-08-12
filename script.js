// Mobile menu: show or hide navigation links on small screens.
const menuButton = document.querySelector(".menu-button");
const mainNavigation = document.querySelector(".main-nav");

if (menuButton && mainNavigation) {
  menuButton.addEventListener("click", () => {
    const menuIsOpen = mainNavigation.classList.toggle("is-open");

    menuButton.setAttribute("aria-expanded", menuIsOpen);
    menuButton.querySelector(".menu-button-text").textContent = menuIsOpen ? "Close" : "Menu";
  });

  mainNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNavigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.querySelector(".menu-button-text").textContent = "Menu";
    });
  });
}
