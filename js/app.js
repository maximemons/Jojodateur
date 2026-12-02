// Navigation par onglets, horloge, convertisseur et réglages.
import { liveJohanien, elapsedSinceRollover, convertDateOnly, formatJohanien, formatClockTime } from "./calendar-core.js";
import { getPrefs, setPref, resetPrefs } from "./store.js";

/* ================= Navigation ================= */

const DEFAULT_VIEW = "horloge";
const views = [...document.querySelectorAll(".view")];
const navLinks = [...document.querySelectorAll(".tabs a")];

function currentViewId() {
  const hash = location.hash.slice(1);
  return views.some((v) => v.id === `view-${hash}`) ? hash : DEFAULT_VIEW;
}

function route() {
  const id = currentViewId();
  views.forEach((v) => v.classList.toggle("active", v.id === `view-${id}`));
  navLinks.forEach((a) => a.parentElement.classList.toggle("active", a.getAttribute("href") === `#${id}`));
}

window.addEventListener("hashchange", route);
if (!location.hash) history.replaceState(null, "", `#${DEFAULT_VIEW}`);
route();

/* ================= Toast ================= */

const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

/* ================= Horloge ================= */

const clockDateEl = document.getElementById("clockDate");
const clockTimeEl = document.getElementById("clockTime");
const clockPanel = document.querySelector(".clock-panel");
let lastDay = null;

function pulseClock() {
  clockPanel.classList.remove("pulse");
  void clockPanel.offsetWidth; // relance l'animation CSS
  clockPanel.classList.add("pulse");
  if (navigator.vibrate) navigator.vibrate(60);
}

function tickClock() {
  const now = new Date();
  const johanien = liveJohanien(now);
  const elapsed = elapsedSinceRollover(now);
  const prefs = getPrefs();

  clockDateEl.textContent = formatJohanien(johanien);
  const time = formatClockTime(elapsed);
  clockTimeEl.textContent = prefs.showSeconds ? time : time.slice(0, 5);

  if (lastDay !== null && johanien.day !== lastDay && prefs.pulseOnFlip) {
    pulseClock();
  }
  lastDay = johanien.day;
}

setInterval(tickClock, 1000);
tickClock();

/* ================= Convertisseur ================= */

const inputDate = document.getElementById("inputDate");
const convertResult = document.getElementById("convertResult");
const todayBtn = document.getElementById("todayBtn");
const copyBtn = document.getElementById("copyBtn");

function todayValue() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function runConvert() {
  if (!inputDate.value) {
    convertResult.textContent = "Choisis une date";
    return;
  }
  convertResult.textContent = formatJohanien(convertDateOnly(inputDate.value));
}

inputDate.value = todayValue();
runConvert();
inputDate.addEventListener("input", runConvert);
todayBtn.addEventListener("click", () => {
  inputDate.value = todayValue();
  runConvert();
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(convertResult.textContent);
    showToast("Date copiée");
  } catch {
    showToast("Impossible de copier");
  }
});

/* ================= Réglages ================= */

const settingsDialog = document.getElementById("settingsDialog");
const settingsBtn = document.getElementById("settingsBtn");
const secondsToggle = document.getElementById("prefSeconds");
const pulseToggle = document.getElementById("prefPulse");
const resetPrefsBtn = document.getElementById("resetPrefs");

function syncSettingsUI() {
  const prefs = getPrefs();
  secondsToggle.checked = prefs.showSeconds;
  pulseToggle.checked = prefs.pulseOnFlip;
}

settingsBtn.addEventListener("click", () => {
  syncSettingsUI();
  settingsDialog.showModal();
});
settingsDialog.querySelectorAll("[data-close]").forEach((btn) =>
  btn.addEventListener("click", () => settingsDialog.close())
);
settingsDialog.addEventListener("click", (e) => {
  if (e.target === settingsDialog) settingsDialog.close();
});

secondsToggle.addEventListener("change", () => {
  setPref("showSeconds", secondsToggle.checked);
  tickClock();
});
pulseToggle.addEventListener("change", () => setPref("pulseOnFlip", pulseToggle.checked));
resetPrefsBtn.addEventListener("click", () => {
  resetPrefs();
  syncSettingsUI();
  tickClock();
  showToast("Réglages réinitialisés");
});

/* ================= Service worker ================= */

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
