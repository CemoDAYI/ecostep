// We save data in the browser with localStorage, so it stays after a refresh.
// localStorage can only store text, so we use JSON.stringify and JSON.parse.
// try/catch: if the browser blocks localStorage, the app still works (it just does not save).

const ENTRIES_KEY = "ecostep-entries";
const CHALLENGES_KEY = "ecostep-challenges";

function readJSON(key, fallback) {
  try {
    const text = localStorage.getItem(key);
    return text ? JSON.parse(text) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage is not available – ignore
  }
}

export function loadEntries() {
  return readJSON(ENTRIES_KEY, null);
}

export function saveEntries(entries) {
  writeJSON(ENTRIES_KEY, entries);
}

export function loadChallenges() {
  return readJSON(CHALLENGES_KEY, []);
}

export function saveChallenges(doneIds) {
  writeJSON(CHALLENGES_KEY, doneIds);
}

export function clearAll() {
  try {
    localStorage.removeItem(ENTRIES_KEY);
    localStorage.removeItem(CHALLENGES_KEY);
  } catch {
    // ignore
  }
}
