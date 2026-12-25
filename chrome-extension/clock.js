import { timeInWords } from "./words.js";

const LIGHT = 100;
const HEAVY = 700;
const HOUR24_KEY = "hour24";
const IDLE_MS = 2500;

const root = document.documentElement;
const main = document.querySelector("main");
const time = document.getElementById("time");
const hourEl = document.getElementById("hour");
const minuteEl = document.getElementById("minute");
const format = document.getElementById("format");
const second = document.getElementById("second");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

// Sizes words off screen, at their final weight, while the visible ones animate.
const ruler = time.cloneNode();
ruler.removeAttribute("id");
ruler.setAttribute("aria-hidden", "true");
ruler.className = "ruler";
document.body.append(ruler);

let lines = [];
let shown = "";

// localStorage is synchronous, so a new tab opens in the right format.
const isHour24 = () => localStorage.getItem(HOUR24_KEY) !== "false";

function render() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const hour24 = isHour24();

  const key = `${h}:${m}:${hour24}`;
  if (key === shown) return;
  shown = key;

  // The hour starts heavy and hands its weight to the minutes as it passes.
  const { hour, minute } = timeInWords(h, m, { hour24 });
  const moved = (HEAVY - LIGHT) * (m / 60);
  lines = [
    { el: hourEl, text: hour, weight: HEAVY - moved },
    { el: minuteEl, text: minute, weight: LIGHT + moved },
  ];

  lines.forEach(setLine);
  fit();

  time.dateTime = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  document.title = `${hour} ${minute}`.trim();
  format.setAttribute("aria-checked", String(hour24));
}

function setLine({ el, text, weight }) {
  const changed = el.textContent !== text;
  el.textContent = text;
  el.style.fontWeight = weight;

  const animate =
    changed &&
    root.classList.contains("running") &&
    !document.hidden &&
    !reducedMotion.matches;
  if (animate) {
    el.animate(
      { opacity: [0, 1], fontWeight: [LIGHT, weight] },
      { duration: 900, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
    );
  }
}

/** Sets the type as large as the window allows for the words on show. */
function fit() {
  const visible = lines.filter((line) => line.text);
  const widest = Math.max(
    ...visible.map(({ text, weight }) => {
      ruler.textContent = text;
      ruler.style.fontWeight = weight;
      return ruler.getBoundingClientRect().width / 100;
    }),
  );

  const box = getComputedStyle(main);
  const width = innerWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
  const height = innerHeight - parseFloat(box.paddingTop) - parseFloat(box.paddingBottom);
  const leading = parseFloat(getComputedStyle(root).getPropertyValue("--leading"));
  const size = Math.min(width / widest, height / (visible.length * leading));
  time.style.fontSize = `${size}px`;
}

// The second hand crosses the window once a minute.
const sweep = second.animate(
  { transform: ["translateX(0)", "translateX(calc(100vw - 100%))"] },
  { duration: 60_000, iterations: Infinity },
);

function syncSecond() {
  const elapsed = Date.now() % 60_000;
  if (Math.abs((sweep.currentTime % 60_000) - elapsed) > 50) sweep.currentTime = elapsed;
}

/** Checks every second, on the second, so sleep and clock changes catch up. */
function tick() {
  render();
  syncSecond();
  setTimeout(tick, 1000 - (Date.now() % 1000));
}

format.addEventListener("click", () => {
  localStorage.setItem(HOUR24_KEY, String(!isHour24()));
  render();
});

// Another open tab changed the format.
addEventListener("storage", render);
document.addEventListener("visibilitychange", render);

addEventListener("resize", () => {
  // Track the window directly: flush the new size before transitions return.
  root.classList.remove("running");
  fit();
  time.getBoundingClientRect();
  root.classList.add("running");
});

let idle;
addEventListener("pointermove", () => {
  root.classList.add("awake");
  clearTimeout(idle);
  idle = setTimeout(() => root.classList.remove("awake"), IDLE_MS);
});

await document.fonts.load('400 100px "Kalnia"');
tick();
requestAnimationFrame(() =>
  requestAnimationFrame(() => root.classList.add("running")),
);
