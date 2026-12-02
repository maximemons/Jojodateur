// Stockage navigateur : uniquement les réglages d'affichage, rien d'autre.
const KEY = "jojo:prefs";

const DEFAULTS = {
  showSeconds: true,
  pulseOnFlip: true,
};

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULTS };
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULTS };
  }
}

function write(prefs) {
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  } catch {
    // stockage indisponible (navigation privée, quota) : on continue sans persister
  }
}

export function getPrefs() {
  return read();
}

export function setPref(key, value) {
  const prefs = read();
  prefs[key] = value;
  write(prefs);
  return prefs;
}

export function resetPrefs() {
  write({ ...DEFAULTS });
  return { ...DEFAULTS };
}
