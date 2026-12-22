const numberEl = document.getElementById("number");
const displayEl = document.querySelector(".display");
const generateBtn = document.getElementById("generate");
const minEl = document.getElementById("min");
const maxEl = document.getElementById("max");
const doubleEl = document.getElementById("double");

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function fitNumber() {
  numberEl.style.transform = "";
  const scaleX = displayEl.clientWidth / numberEl.offsetWidth;
  const scaleY = displayEl.clientHeight / numberEl.offsetHeight;
  const scale = Math.min(1, scaleX, scaleY);
  if (scale < 1) {
    numberEl.style.transform = `scale(${scale})`;
  }
}

function generate() {
  const min = Math.max(1, parseInt(minEl.value, 10) || 1);
  const max = Math.min(9999, parseInt(maxEl.value, 10) || 6);
  if (min > max) {
    numberEl.textContent = "–";
    return;
  }
  const draws = doubleEl.checked ? 2 : 1;
  const results = Array.from({ length: draws }, () => randomBetween(min, max));
  numberEl.textContent = results.join(" ");
  numberEl.classList.toggle("double", draws === 2);
  fitNumber();
}

window.addEventListener("resize", fitNumber);
generateBtn.addEventListener("click", generate);
