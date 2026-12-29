
/* =====================================
   SMC DETAIL — CINEMATIC JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navbar = document.querySelector(".navbar");

  // ================================
  // FERRARI BASE64 IMAGE
  // ================================

  fetch("ferrari.txt")
    .then(response => {
      if (!response.ok) {
        throw new Error("Ferrari-Datei nicht gefunden");
      }
      return response.text();
    })
    .then(imageData => {
      const heroImage = document.querySelector(".hero-image");

      if (heroImage) {
        heroImage.style.backgroundImage =
          `url("${imageData.trim()}")`;

        console.log("Ferrari erfolgreich geladen!");
      }
    })
    .catch(error => {
      console.error("Ferrari konnte nicht geladen werden:", error);
    });

  // ================================
  // MOBILE MENU
  // ================================

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");

      menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
      });
    });

  }

  // ================================
  // NAVBAR SCROLL EFFECT
  // ================================

  function updateNavbar() {
    if (!navbar) return;

    if (window.scrollY > 50) {
      navbar.style.background = "rgba(0,0,0,0.92)";
    } else {
      navbar.style.background = "rgba(0,0,0,0.25)";
    }
  }

  window.addEventListener("scroll", updateNavbar);
  updateNavbar();

  // ================================
  // LOADING SCREEN
  // ================================

  const loader = document.querySelector(".loader");

  window.addEventListener("load", () => {
    if (loader) {
      setTimeout(() => {
        loader.classList.add("finished");
      }, 1800);
    }
  });

  // ================================
  // GSAP ANIMATIONS
  // ================================

  if (typeof gsap !== "undefined") {

    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.set(".navbar", {
      opacity: 0,
      y: -25
    });

    gsap.set([
      ".eyebrow",
      ".hero h1",
      ".hero-description",
      ".hero-actions"
    ], {
      opacity: 0,
      y: 45
    });

    const intro = gsap.timeline({
      delay: 1.4,
      defaults: {
        ease: "power3.out"
      }
    });

    intro
      .to(".navbar", {
        opacity: 1,
        y: 0,
        duration: 1
      })
      .to(".eyebrow", {
        opacity: 1,
        y: 0,
        duration: .8
      }, "-=.4")
      .to(".hero h1", {
        opacity: 1,
        y: 0,
        duration: 1.2
      }, "-=.3")
      .to(".hero-description", {
        opacity: 1,
        y: 0,
        duration: .9
      }, "-=.6")
      .to(".hero-actions", {
        opacity: 1,
        y: 0,
        duration: .8
      }, "-=.5");

    // ================================
    // SCROLL ANIMATIONS
    // ================================

    if (typeof ScrollTrigger !== "undefined") {

      gsap.from(".intro h2", {
        scrollTrigger: {
          trigger: ".intro",
          start: "top 80%"
        },
        opacity: 0,
        y: 70,
        duration: 1.2,
        ease: "power3.out"
      });

      gsap.from(".intro-text", {
        scrollTrigger: {
          trigger: ".intro",
          start: "top 70%"
        },
        opacity: 0,
        y: 30,
        duration: 1
      });

      gsap.from(".section-heading", {
        scrollTrigger: {
          trigger: ".services",
          start: "top 80%"
        },
        opacity: 0,
        y: 50,
        duration: 1
      });

      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: ".service-grid",
          start: "top 85%"
        },
        opacity: 0,
        y: 70,
        duration: 1,
        stagger: .2,
        ease: "power3.out"
      });

      gsap.from(".about-image", {
        scrollTrigger: {
          trigger: ".about",
          start: "top 80%"
        },
        opacity: 0,
        x: -80,
        duration: 1.2
      });

      gsap.from(".about-content", {
        scrollTrigger: {
          trigger: ".about",
          start: "top 80%"
        },
        opacity: 0,
        x: 80,
        duration: 1.2
      });

      gsap.from(".contact h2", {
        scrollTrigger: {
          trigger: ".contact",
          start: "top 80%"
        },
        opacity: 0,
        y: 60,
        duration: 1.2
      });

      gsap.from(".contact .primary-button", {
        scrollTrigger: {
          trigger: ".contact",
          start: "top 75%"
        },
        opacity: 0,
        y: 30,
        duration: 1
      });

    }

  } else {
    console.warn("GSAP wurde nicht geladen.");
  }

  // ================================
  // FOOTER YEAR
  // ================================

  const footerText = document.querySelector("footer p:last-child");

  if (footerText) {
    footerText.textContent =
      `© ${new Date().getFullYear()} SMC DETAIL. ALL RIGHTS RESERVED.`;
  }

  console.log("SMC DETAIL — CINEMATIC WEBSITE READY");

});
