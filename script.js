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

updateWashAnimation();
/* =================================
   SMC DETAIL – DARK LUXURY LOOK
================================= */

.wash-sticky {
  background: #080909;
}

/* Dunklere Garage */
.wash-hall {
  background:
    linear-gradient(
      rgba(0,0,0,.55),
      rgba(0,0,0,.72)
    ),
    repeating-linear-gradient(
      90deg,
      #17120f 0px,
      #261b15 45px,
      #100d0b 49px,
      #1b1410 90px
    );
}

/* Sanfte Wabenbeleuchtung */
.honeycomb {
  filter: drop-shadow(0 0 5px rgba(255,255,255,.35));
  opacity: .65;
}

/* Ferrari etwas stärker in Szene setzen */
.car-comparison {
  filter: brightness(.82);
}

/* Dezente Überschrift */
.wash-title {
  left: 6%;
  bottom: 10%;
}

.wash-title h1 {
  font-size: clamp(38px, 6vw, 78px);
  letter-spacing: -2px;
  font-weight: 500;
  line-height: .95;
}

.wash-title h1 span {
  -webkit-text-stroke: 1px rgba(105,220,215,.65);
}

.wash-title p {
  font-size: 9px;
  letter-spacing: 2.5px;
  opacity: .65;
}

/* Dezenter Scroll-Hinweis */
.wash-scroll {
  opacity: .65;
  font-size: 9px;
  letter-spacing: 2px;
}

.scroll-line {
  background: rgba(105,220,215,.65);
  width: 35px;
}

/* Weniger auffälliger Counter */
.wash-counter {
  opacity: .45;
}

/* Handy */
@media (max-width: 700px) {
  .wash-title h1 {
    font-size: 44px;
  }

  .wash-title p {
    font-size: 8px;
  }
}
