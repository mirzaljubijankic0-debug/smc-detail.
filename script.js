
// =================================
// SMC DETAIL – SCROLL WASH ANIMATION
// =================================

const stage = document.querySelector(".wash-stage");
const cleanCar = document.querySelector(".clean-car");
const foamLine = document.querySelector(".foam-line");
const scrollHint = document.querySelector(".wash-scroll");

let ticking = false;

function updateWashAnimation() {
  if (!stage || !cleanCar || !foamLine) return;

  const rect = stage.getBoundingClientRect();
  const scrollDistance = stage.offsetHeight - window.innerHeight;

  let progress = -rect.top / scrollDistance;
  progress = Math.max(0, Math.min(1, progress));

  const percentage = progress * 100;

  cleanCar.style.clipPath =
    `inset(0 ${100 - percentage}% 0 0)`;

  foamLine.style.left = `${percentage}%`;
  foamLine.style.opacity =
    progress > 0.01 && progress < 0.99 ? "1" : "0";

  if (scrollHint) {
    scrollHint.style.opacity =
      progress > 0.03 ? "0" : "1";
  }

  ticking = false;
}

function requestWashUpdate() {
  if (!ticking) {
    window.requestAnimationFrame(updateWashAnimation);
    ticking = true;
  }
}

window.addEventListener("scroll", requestWashUpdate, {
  passive: true
});

window.addEventListener("resize", requestWashUpdate);

updateWashAnimation();
