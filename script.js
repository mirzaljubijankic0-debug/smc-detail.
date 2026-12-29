
document.addEventListener("DOMContentLoaded", () => {

  // FERRARI AUS TXT LADEN
  const heroImage = document.querySelector(".hero-image");

  if (heroImage) {
    fetch("ferrari.txt")
      .then(response => {
        if (!response.ok) {
          throw new Error("ferrari.txt konnte nicht geladen werden");
        }
        return response.text();
      })
      .then(imageData => {
        const imageUrl = imageData.trim();

        if (!imageUrl.startsWith("data:image/webp;base64,")) {
          throw new Error("Das Bildformat in ferrari.txt stimmt nicht");
        }

        heroImage.style.backgroundImage = `url("${imageUrl}")`;
        console.log("Ferrari erfolgreich geladen!");
      })
      .catch(error => {
        console.error("Ferrari-Fehler:", error);
      });
  }

  // NAVBAR
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    }
  });

  // MOBILE MENU
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuButton.classList.toggle("active");
    });
  }

  // GSAP ANIMATIONS
  if (typeof gsap !== "undefined") {
    gsap.from(".hero-content", {
      opacity: 0,
      y: 40,
      duration: 1.2,
      ease: "power3.out"
    });

    gsap.from(".hero-image", {
      opacity: 0,
      scale: 1.2,
      duration: 2,
      ease: "power2.out"
    });

    gsap.utils.toArray("section").forEach(section => {
      if (!section.classList.contains("hero")) {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: "top 85%"
          },
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power2.out"
        });
      }
    });
  }

  // FOOTER JAHR
  const year = document.querySelector("#year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

});
