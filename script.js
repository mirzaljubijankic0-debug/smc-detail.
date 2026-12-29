const stage = document.querySelector(".wash-stage");
const cleanCar = document.querySelector(".clean-car");
const dirtyCar = document.querySelector(".dirty-car");
const foamLine = document.querySelector(".foam-line");
const scrollHint = document.querySelector(".wash-scroll");

async function loadFerrariImages() {
  try {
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
    console.error(error);
  }
}

loadFerrariImages();

let ticking = false;

function updateWashAnimation() {
  if (!stage || !cleanCar || !foamLine) return;

  const rect = stage.getBoundingClientRect();
  const distance = stage.offsetHeight - window.innerHeight;

  const progress = Math.max(0, Math.min(1, -rect.top / distance));

  cleanCar.style.clipPath = `inset(0 ${100 - progress * 100}% 0 0)`;
  foamLine.style.left = `${progress * 100}%`;
  foamLine.style.opacity = progress > 0.01 && progress < 0.99 ? "1" : "0";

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
// Website beim Öffnen immer ganz oben starten
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("pageshow", () => {
  setTimeout(() => {
    window.scrollTo(0, 0);
  }, 100);
});
