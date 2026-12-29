/* =====================================
   SMC DETAIL – FERRARI WASCHANIMATION
===================================== */

const stage = document.querySelector(".wash-stage");
const cleanCar = document.querySelector(".clean-car");
const dirtyCar = document.querySelector(".dirty-car");
const foamLine = document.querySelector(".foam-line");
const scrollHint = document.querySelector(".wash-scroll");

async function loadFerrariImages() {
  try {
    if (!dirtyCar || !cleanCar) return;

    const [dirtyResponse, cleanResponse] = await Promise.all([
      fetch("./ferrari-dirty.txt"),
      fetch("./ferrari-clean.txt")
    ]);

    if (!dirtyResponse.ok || !cleanResponse.ok) {
      throw new Error("Ferrari-Dateien nicht gefunden");
    }

    const dirtyImage = (await dirtyResponse.text()).trim();
    const cleanImage = (await cleanResponse.text()).trim();

    dirtyCar.querySelector("img").src = dirtyImage;
    cleanCar.querySelector("img").src = cleanImage;

    console.log("Ferrari-Bilder geladen!");
  } catch (error) {
    console.error("Fehler beim Laden der Ferrari-Bilder:", error);
  }
}

loadFerrariImages();


/* =====================================
   SCROLL-WASCHANIMATION
===================================== */

let ticking = false;

function updateWashAnimation() {
  if (!stage || !cleanCar || !foamLine) return;

  const rect = stage.getBoundingClientRect();
  const distance = stage.offsetHeight - window.innerHeight;

  const progress = distance > 0
    ? Math.max(0, Math.min(1, -rect.top / distance))
    : 0;

  cleanCar.style.clipPath =
    `inset(0 ${100 - progress * 100}% 0 0)`;

  foamLine.style.left = `${progress * 100}%`;

  foamLine.style.opacity =
    progress > 0.01 && progress < 0.99 ? "1" : "0";

  if (scrollHint) {
    scrollHint.style.opacity = progress > 0.03 ? "0" : "1";
  }

  ticking = false;
}

function requestWashUpdate() {
  if (!ticking) {
    requestAnimationFrame(updateWashAnimation);
    ticking = true;
  }
}

window.addEventListener("scroll", requestWashUpdate, { passive: true });
window.addEventListener("resize", requestWashUpdate);

updateWashAnimation();


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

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


/* =====================================
   SMC DETAIL – PREISRECHNER
===================================== */

const serviceType = document.getElementById("serviceType");
const vehicleType = document.getElementById("vehicleType");
const extraSeats = document.getElementById("extraSeats");

const calculatedPrice = document.getElementById("calculatedPrice");
const selectedService = document.getElementById("selectedService");
const calculatorNote = document.getElementById("calculatorNote");

const prices = {
  interior: {
    small: 99,
    medium: 119,
    large: 139
  },

  wash: {
    small: 39,
    medium: 49,
    large: 59
  },

  polish: {
    small: 179,
    medium: 219,
    large: 269
  },

  combo: {
    small: 129,
    medium: 159,
    large: 189
  },

  complete: {
    small: 259,
    medium: 319,
    large: 389
  }
};

const serviceNames = {
  interior: "Innenraum-Tiefenreinigung",
  wash: "Lackschonende Handwäsche",
  polish: "Glanzpolitur",
  combo: "Kombi Innenraum + Handwäsche",
  complete: "Komplettpaket"
};

function calculatePrice() {
  if (
    !serviceType ||
    !vehicleType ||
    !extraSeats ||
    !calculatedPrice
  ) return;

  const selectedServiceType = serviceType.value;
  const selectedVehicle = vehicleType.value;

  let total = prices[selectedServiceType][selectedVehicle];

  const seats = Number(extraSeats.value);

  // Sitzreinigung nur zusätzlich bei Leistungen
  // ohne enthaltene Innenraum-Tiefenreinigung.
  const extraAllowed =
    selectedServiceType === "wash" ||
    selectedServiceType === "polish";

  if (extraAllowed) {
    total += seats * 20;
    extraSeats.disabled = false;

    calculatorNote.textContent =
      "Unverbindliche Preisorientierung. Zusätzliche Sitzreinigung: 20 € pro Sitz. Der endgültige Preis kann je nach Fahrzeugzustand und Aufwand abweichen.";
  } else {
    extraSeats.disabled = true;

    calculatorNote.textContent =
      "Bei diesem Paket ist die Innenraumreinigung bereits enthalten. Zusätzliche Sitzreinigung wird deshalb nicht extra berechnet. Der endgültige Preis kann je nach Fahrzeugzustand und Aufwand abweichen.";
  }

  calculatedPrice.textContent = `${total} €`;

  if (selectedService) {
    selectedService.textContent = serviceNames[selectedServiceType];
  }
}

if (serviceType && vehicleType && extraSeats) {
  serviceType.addEventListener("change", calculatePrice);
  vehicleType.addEventListener("change", calculatePrice);
  extraSeats.addEventListener("change", calculatePrice);

  calculatePrice();
}


/* =====================================
   WEBSITE BEIM ÖFFNEN OBEN STARTEN
===================================== */

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("pageshow", () => {
  setTimeout(() => {
    window.scrollTo(0, 0);
    updateWashAnimation();
  }, 100);
});
