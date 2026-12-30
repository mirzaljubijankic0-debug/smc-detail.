document.addEventListener("DOMContentLoaded", () => {
  /* ==============================
     MOBILE NAVIGATION
  ============================== */

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  /* ==============================
     PREISRECHNER
  ============================== */

  const vehicleType = document.getElementById("vehicleType");
  const extraSeats = document.getElementById("extraSeats");
  const calculatedPrice = document.getElementById("calculatedPrice");
  const selectedService = document.getElementById("selectedService");
  const calculatorNote = document.getElementById("calculatorNote");
  const selectionHint = document.getElementById("selectionHint");

  const serviceCheckboxes = document.querySelectorAll(
    'input[name="service"]'
  );

  const prices = {
    small: {
      interior: 99,
      wash: 39,
      polish: 179,
      combo: 129,
      complete: 259
    },
    medium: {
      interior: 119,
      wash: 49,
      polish: 219,
      combo: 159,
      complete: 319
    },
    large: {
      interior: 139,
      wash: 59,
      polish: 269,
      combo: 189,
      complete: 389
    }
  };

  const serviceNames = {
    interior: "Innenraum-Tiefenreinigung",
    wash: "Lackschonende Handwäsche",
    polish: "Glanzpolitur",
    combo: "Innenraum + Handwäsche",
    complete: "Komplettpaket"
  };

  function updateCalculator() {
    if (!vehicleType || !calculatedPrice || !selectedService) return;

    const vehicle = vehicleType.value;
    const selected = Array.from(serviceCheckboxes)
      .filter(checkbox => checkbox.checked)
      .map(checkbox => checkbox.value);

    const hasPackage = selected.includes("combo") ||
                       selected.includes("complete");

    // Pakete können nicht mit anderen Leistungen kombiniert werden.
    if (hasPackage && selected.length > 1) {
      const lastSelected = selected[selected.length - 1];

      serviceCheckboxes.forEach(checkbox => {
        if (checkbox.value !== lastSelected) {
          checkbox.checked = false;
        }
      });
    }

    const currentSelection = Array.from(serviceCheckboxes)
      .filter(checkbox => checkbox.checked)
      .map(checkbox => checkbox.value);

    const hasInterior =
      currentSelection.includes("interior") ||
      currentSelection.includes("combo") ||
      currentSelection.includes("complete");

    if (extraSeats) {
      extraSeats.disabled = !hasInterior;

      if (!hasInterior) {
        extraSeats.value = "0";
      }
    }

    let total = 0;

    currentSelection.forEach(service => {
      total += prices[vehicle][service];
    });

    const seatCount = hasInterior && extraSeats
      ? Number(extraSeats.value)
      : 0;

    total += seatCount * 20;

    const names = currentSelection.map(service => serviceNames[service]);

    if (seatCount > 0) {
      names.push(`${seatCount} zusätzliche Sitzreinigung(en)`);
    }

    if (currentSelection.length === 0) {
      selectedService.textContent = "Noch keine Leistung ausgewählt";
      calculatedPrice.textContent = "0 €";
      calculatorNote.textContent =
        "Wähle mindestens eine Leistung aus.";
      return;
    }

    selectedService.textContent = names.join(" + ");
    calculatedPrice.textContent =
      total.toLocaleString("de-DE") + " €";

    calculatorNote.textContent =
      "Unverbindliche Preisorientierung. Der endgültige Preis kann je nach Fahrzeugzustand abweichen.";
  }

  serviceCheckboxes.forEach(checkbox => {
    checkbox.addEventListener("change", updateCalculator);
  });

  if (vehicleType) {
    vehicleType.addEventListener("change", updateCalculator);
  }

  if (extraSeats) {
    extraSeats.addEventListener("change", updateCalculator);
  }

  updateCalculator();

  /* ==============================
     FERRARI BILDER LADEN
  ============================== */

  async function loadFerrariImages() {
    const dirtyCar = document.querySelector(".dirty-car img");
    const cleanCar = document.querySelector(".clean-car img");

    try {
      const dirtyResponse = await fetch("./ferrari-dirty.txt");
      const cleanResponse = await fetch("./ferrari-clean.txt");

      if (!dirtyResponse.ok || !cleanResponse.ok) {
        throw new Error("Ferrari-Bilder konnten nicht geladen werden.");
      }

      const dirtyText = await dirtyResponse.text();
      const cleanText = await cleanResponse.text();

      const dirtyUrl = dirtyText.trim();
      const cleanUrl = cleanText.trim();

      if (dirtyCar && dirtyUrl.startsWith("http")) {
        dirtyCar.src = dirtyUrl;
      }

      if (cleanCar && cleanUrl.startsWith("http")) {
        cleanCar.src = cleanUrl;
      }
    } catch (error) {
      console.warn("Ferrari-Bilder:", error);
    }
  }

  loadFerrariImages();

  /* ==============================
     SCROLL-WASCHANIMATION
  ============================== */

  const washStage = document.querySelector(".wash-stage");
  const cleanCar = document.querySelector(".clean-car");
  const foamLine = document.querySelector(".foam-line");
  const washNumber = document.querySelector(".wash-number");

  function updateWashAnimation() {
    if (!washStage || !cleanCar) return;

    const rect = washStage.getBoundingClientRect();
    const scrollable = washStage.offsetHeight - window.innerHeight;

    if (scrollable <= 0) return;

    let progress = -rect.top / scrollable;
    progress = Math.max(0, Math.min(1, progress));

    cleanCar.style.clipPath = `inset(0 ${100 - progress * 100}% 0 0)`;

    if (foamLine) {
      foamLine.style.left = `${progress * 100}%`;
    }

    if (washNumber) {
      washNumber.textContent = progress < 0.5 ? "01" : "02";
    }
  }

  let scrollScheduled = false;

  window.addEventListener("scroll", () => {
    if (scrollScheduled) return;

    scrollScheduled = true;

    requestAnimationFrame(() => {
      updateWashAnimation();
      scrollScheduled = false;
    });
  }, { passive: true });

  window.addEventListener("resize", updateWashAnimation);

  updateWashAnimation();

  /* ==============================
     KONTAKT-PLATZHALTER
  ============================== */

  const contactEmail = document.querySelector(
    '.contact-box a[href^="mailto:"]'
  );

  if (contactEmail && contactEmail.getAttribute("href").includes("DEINE-EMAIL")) {
    contactEmail.addEventListener("click", event => {
      event.preventDefault();
      alert("Die E-Mail-Adresse muss noch eingetragen werden.");
    });
  }
});
