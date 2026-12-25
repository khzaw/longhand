import { timeInWords } from "./words.js";
import { CELLS, layOut } from "./grid.js";

const HOUR24_KEY = "hour24";
const IDLE_MS = 2500;
const WRITE_MS = 60;

const root = document.documentElement;
const time = document.getElementById("time");
const grid = document.getElementById("grid");
const format = document.getElementById("format");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const cells = Array.from({ length: CELLS }, () =>
  grid.appendChild(document.createElement("span")),
);

let shown = "";

// localStorage is synchronous, so a new tab opens in the right format.
const isHour24 = () => localStorage.getItem(HOUR24_KEY) !== "false";

function render() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const hour24 = isHour24();

  const key = `${h}:${m}:${hour24}`;
  if (key !== shown) {
    shown = key;
    const words = timeInWords(h, m, { hour24 });
    write(layOut(words));
    time.textContent = document.title = `${words.hour} ${words.minute}`.trim();
    time.dateTime = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    format.setAttribute("aria-checked", String(hour24));
  }

  const second = now.getSeconds();
  cells.forEach((cell, i) => {
    cell.classList.toggle("past", i < second);
    cell.classList.toggle("now", i === second);
  });
}

/** Writes in only the letters that changed, one after another. */
function write(letters) {
  const animate =
    root.classList.contains("running") && !document.hidden && !reducedMotion.matches;
  let order = 0;

  cells.forEach((cell, i) => {
    if (cell.textContent === letters[i]) return;
    cell.textContent = letters[i];
    if (!animate) return;
    cell.animate(
      { opacity: [0, 1] },
      { duration: 320, delay: order++ * WRITE_MS, easing: "ease-out", fill: "backwards" },
    );
  });
}

/** Runs on every second, so sleep and clock changes catch up by themselves. */
function tick() {
  render();
  setTimeout(tick, 1000 - (Date.now() % 1000));
}

format.addEventListener("click", () => {
  localStorage.setItem(HOUR24_KEY, String(!isHour24()));
  render();
});

// Another open tab changed the format.
addEventListener("storage", render);
document.addEventListener("visibilitychange", render);

let idle;
addEventListener("pointermove", () => {
  root.classList.add("awake");
  clearTimeout(idle);
  idle = setTimeout(() => root.classList.remove("awake"), IDLE_MS);
});

tick();
requestAnimationFrame(() =>
  requestAnimationFrame(() => root.classList.add("running")),
);
