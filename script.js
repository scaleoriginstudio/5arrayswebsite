document.addEventListener("DOMContentLoaded", () => {

  const navbar = document.querySelector(".navbar");
  const nav = navbar.querySelector("nav");

  let lastScroll = 0;

  /* =====================
     SCROLL BEHAVIOR
  ===================== */

  window.addEventListener("scroll", () => {

    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
      navbar.classList.remove("hide");
      navbar.classList.remove("scrolled");
      return;
    }

    if (currentScroll > lastScroll) {
      navbar.classList.add("hide");     // scrolling down
    } else {
      navbar.classList.remove("hide");  // scrolling up
    }

    if (currentScroll > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScroll = currentScroll;

  });


  /* =====================
     CREATE HAMBURGER
  ===================== */

  const toggle = document.createElement("button");
  toggle.classList.add("menu-toggle");
  toggle.setAttribute("aria-label", "Toggle Menu");
  toggle.innerHTML = "☰";

  navbar.prepend(toggle);


  /* =====================
     MOBILE MENU
  ===================== */

  toggle.addEventListener("click", () => {

    nav.classList.toggle("active");

    /* change icon */
    if (nav.classList.contains("active")) {
      toggle.innerHTML = "✕";
      document.body.style.overflow = "hidden";
    } else {
      toggle.innerHTML = "☰";
      document.body.style.overflow = "";
    }

  });

});