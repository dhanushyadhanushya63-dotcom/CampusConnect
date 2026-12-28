/**
 * CampusConnect — UI Preferences Manager
 * Persists accessibility and layout density choices in localStorage.
 */
const PREF_KEY = "campusconnect_ui_prefs_v1";
const DEFAULTS = { reducedMotion: false, compactTables: false, toastNotifications: true };

export function getPreferences() {
  try {
    return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem(PREF_KEY) || "{}")) };
  } catch {
    return { ...DEFAULTS };
  }
}

export function updatePreference(key, value) {
  const next = { ...getPreferences(), [key]: value };
  localStorage.setItem(PREF_KEY, JSON.stringify(next));
  document.documentElement.classList.toggle("cc-compact", Boolean(next.compactTables));
  document.documentElement.classList.toggle("cc-reduced-motion", Boolean(next.reducedMotion));
  return next;
}
