const numberEl = document.getElementById("number");
const displayEl = document.querySelector(".display");
const popWrapEl = document.querySelector(".pop-wrap");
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

function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

function buzz() {
  if ("vibrate" in navigator) navigator.vibrate(30);
}

function generate() {
  const min = parseInt(minEl.value, 10);
  const max = parseInt(maxEl.value, 10);
  if (!Number.isInteger(min) || !Number.isInteger(max)) {
    numberEl.textContent = "–";
    return;
  }
  if (min < 1 || max < 1 || min > max || max > 9999) {
    numberEl.textContent = "–";
    return;
  }
  const draws = doubleEl.checked ? 2 : 1;
  const results = Array.from({ length: draws }, () => randomBetween(min, max));
  numberEl.textContent = results.join(" ");
  fitNumber();
  replay(popWrapEl, "pop");
  replay(document.body, "flash");
  buzz();
}

window.addEventListener("resize", fitNumber);
generateBtn.addEventListener("click", generate);
