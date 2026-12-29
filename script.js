
// ==============================
// SMC DETAIL - JAVASCRIPT
// ==============================

// MOBILE MENU

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  menuToggle.textContent = navLinks.classList.contains("active")
    ? "✕"
    : "☰";
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});


// ==============================
// GSAP ANIMATIONS
// ==============================

if (typeof gsap !== "undefined") {

  // ScrollTrigger aktivieren

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero animation

  gsap.from(".eyebrow", {
    opacity: 0,
    y: 25,
    duration: 1,
    delay: 1.5
  });

  gsap.from(".hero h1", {
    opacity: 0,
    y: 60,
    duration: 1.3,
    delay: 1.7,
    ease: "power3.out"
  });

  gsap.from(".hero-description", {
    opacity: 0,
    y: 25,
    duration: 1,
    delay: 2
  });

  gsap.from(".hero-actions", {
    opacity: 0,
    y: 25,
    duration: 1,
    delay: 2.2
  });

  // Navbar animation

  gsap.from(".navbar", {
    opacity: 0,
    y: -30,
    duration: 1,
    ease: "power3.out"
  });

  // Scroll animations

  if (typeof ScrollTrigger !== "undefined") {

    // Intro section

    gsap.from(".intro h2", {
      scrollTrigger: {
        trigger: ".intro",
        start: "top 75%"
      },
      opacity: 0,
      y: 70,
      duration: 1.2,
      ease: "power3.out"
    });

    gsap.from(".intro-text", {
      scrollTrigger: {
        trigger: ".intro",
        start: "top 65%"
      },
      opacity: 0,
      y: 30,
      duration: 1
    });

    // Services heading

    gsap.from(".section-heading", {
      scrollTrigger: {
        trigger: ".services",
        start: "top 75%"
      },
      opacity: 0,
      y: 50,
      duration: 1
    });

    // Service cards

    gsap.from(".service-card", {
      scrollTrigger: {
        trigger: ".service-grid",
        start: "top 80%"
      },
      opacity: 0,
      y: 70,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out"
    });

    // About section

    gsap.from(".about-image", {
      scrollTrigger: {
        trigger: ".about",
        start: "top 75%"
      },
      opacity: 0,
      x: -80,
      duration: 1.2
    });

    gsap.from(".about-content", {
      scrollTrigger: {
        trigger: ".about",
        start: "top 75%"
      },
      opacity: 0,
      x: 80,
      duration: 1.2
    });

    // Contact section

    gsap.from(".contact h2", {
      scrollTrigger: {
        trigger: ".contact",
        start: "top 75%"
      },
      opacity: 0,
      y: 60,
      duration: 1.2
    });

    gsap.from(".contact .primary-button", {
      scrollTrigger: {
        trigger: ".contact",
        start: "top 70%"
      },
      opacity: 0,
      y: 30,
      duration: 1,
      delay: 0.3
    });

  }

}


// ==============================
// NAVBAR SCROLL EFFECT
// ==============================

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0,0,0,0.92)";
  } else {
    navbar.style.background = "rgba(0,0,0,0.25)";
  }

});


// ==============================
// FOOTER YEAR
// ==============================

const year = document.querySelector("footer p:last-child");

if (year) {
  year.textContent = `© ${new Date().getFullYear()} SMC DETAIL. ALL RIGHTS RESERVED.`;
}

console.log("SMC DETAIL WEBSITE LOADED");

