// Calcul du calendrier johanien : pur, sans DOM, réutilisable par l'horloge et le convertisseur.

export const EPOCH = new Date(2025, 11, 8); // 08/12/2025, 00:00 locales = 00/00/0000 johanien
export const ROLLOVER_HOUR = 12;
export const ROLLOVER_MINUTE = 9; // le jour johanien bascule à 12:09, pas à minuit

export const DAYS_PER_MONTH = 100;
export const MONTHS_PER_YEAR = 100;
export const DAYS_PER_YEAR = DAYS_PER_MONTH * MONTHS_PER_YEAR;

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function floorDiv(a, n) {
  return Math.floor(a / n);
}

function floorMod(a, n) {
  return ((a % n) + n) % n;
}

// Seule l'année peut être négative (avant l'epoch) : jour et mois restent
// toujours des compteurs positifs (0 à 99) grâce à une division euclidienne.
function splitDayCount(dayCount) {
  const year = floorDiv(dayCount, DAYS_PER_YEAR);
  const dayOfYear = floorMod(dayCount, DAYS_PER_YEAR);
  const month = floorDiv(dayOfYear, DAYS_PER_MONTH);
  const day = floorMod(dayOfYear, DAYS_PER_MONTH);
  return { year, month, day };
}

function isPastRollover(date) {
  const h = date.getHours(), m = date.getMinutes();
  return (h === ROLLOVER_HOUR && m >= ROLLOVER_MINUTE) || h > ROLLOVER_HOUR;
}

/** Date et heure johaniennes courantes (le jour avance à 12:09, pas à minuit). */
export function liveJohanien(now = new Date()) {
  const totalDays = (now - EPOCH) / MS_PER_DAY;
  const dayCount = Math.floor(totalDays);
  const { year, month, day } = splitDayCount(dayCount);
  return { year, month, day: isPastRollover(now) ? day + 1 : day };
}

/** Temps écoulé depuis le dernier basculement de 12:09, pour l'affichage de l'horloge. */
export function elapsedSinceRollover(now = new Date()) {
  const reference = new Date(now);
  reference.setHours(ROLLOVER_HOUR, ROLLOVER_MINUTE, 0, 0);
  let diff = now - reference;
  if (diff < 0) {
    reference.setDate(reference.getDate() - 1);
    diff = now - reference;
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/** Convertit une date calendaire (sans heure, ex. "2026-01-01") en date johanienne. */
export function convertDateOnly(dateInputValue) {
  const selected = new Date(dateInputValue);
  const deltaDays = Math.floor((selected - EPOCH) / MS_PER_DAY);
  const { year, month, day } = splitDayCount(deltaDays);
  return { year, month, day: day + 1 }; // le jour commence à 1 pour une date sans heure
}

export function pad(n, width = 2) {
  const sign = n < 0 ? "-" : "";
  return sign + String(Math.abs(n)).padStart(width, "0");
}

export function formatJohanien({ day, month, year }) {
  return `${pad(day)} / ${pad(month)} / ${pad(year, 4)}`;
}

export function formatClockTime({ hours, minutes, seconds }) {
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}
