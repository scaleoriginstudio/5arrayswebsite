document.addEventListener("DOMContentLoaded", () => {

  const navbar = document.querySelector(".navbar");

  let lastScroll = 0;

  /* SCROLL BEHAVIOR */

  window.addEventListener("scroll", () => {

    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
      navbar.classList.remove("hide");
      navbar.classList.remove("scrolled");
      return;
    }

    if (currentScroll > lastScroll) {
      navbar.classList.add("hide");
    } else {
      navbar.classList.remove("hide");
    }

    if (currentScroll > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScroll = currentScroll;

  });


  /* CREATE HAMBURGER */

  const toggle = document.createElement("button");
  toggle.classList.add("menu-toggle");
  toggle.setAttribute("aria-label", "Toggle Menu");
  toggle.innerHTML = "☰";

  document.body.appendChild(toggle);


  /* MOBILE MENU */

  const overlay = navbar.querySelector(".mobile-menu-overlay");

  toggle.addEventListener("click", () => {

    overlay.classList.toggle("active");

    if (navbar.classList.contains("menu-open")) {
      toggle.innerHTML = "☰";
      navbar.classList.remove("menu-open");
      document.body.style.overflow = "";
    } else {
      toggle.innerHTML = "✕";
      navbar.classList.add("menu-open");
      document.body.style.overflow = "hidden";
    }

  });

});