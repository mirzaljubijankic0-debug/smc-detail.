// =================================
// SMC DETAIL – SCROLL WASH ANIMATION
// =================================

const stage = document.querySelector(".wash-stage");
const cleanCar = document.querySelector(".clean-car");
const dirtyCar = document.querySelector(".dirty-car");
const foamLine = document.querySelector(".foam-line");
const scrollHint = document.querySelector(".wash-scroll");

// Ferrari-Bilder laden
async function loadFerrariImages() {
  try {
    const dirtyResponse = await fetch("ferrari-dirty.txt");
    const cleanResponse = await fetch("ferrari-clean.txt");

    const dirtyImage = await dirtyResponse.text();
    const cleanImage = await cleanResponse.text();

    dirtyCar.querySelector("img").src = dirtyImage.trim();
    cleanCar.querySelector("img").src = cleanImage.trim();

    console.log("Beide Ferrari-Bilder geladen!");
  } catch (error) {
    console.error("Fehler beim Laden der Ferrari-Bilder:", error);
  }
}

loadFerrariImages();

let ticking = false;

function updateWashAnimation() {
  if (!stage || !cleanCar || !foamLine) return;

  const rect = stage.getBoundingClientRect();
  const scrollDistance = stage.offsetHeight - window.innerHeight;

  let progress = -rect.top / scrollDistance;
  progress = Math.max(0, Math.min(1, progress));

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
