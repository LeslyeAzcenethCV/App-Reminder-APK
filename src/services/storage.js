import { normalizeEmail } from '../utils/helpers';

function storageAvailable() {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function readStorage(key, fallback) {
  if (!storageAvailable()) return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  if (!storageAvailable()) return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function removeStorage(key) {
  if (!storageAvailable()) return;

  try {
    window.localStorage.removeItem(key);
  } catch {}
}

export function keyForMedications(email) {
  return `MEDIREMINDER_FINAL_MEDICATIONS_${normalizeEmail(email)}`;
}

export function keyForHistory(email) {
  return `MEDIREMINDER_FINAL_HISTORY_${normalizeEmail(email)}`;
}

export function keyForSettings(email) {
  return `MEDIREMINDER_FINAL_SETTINGS_${normalizeEmail(email || 'guest')}`;
}

export function keyForProfile(email) {
  return `MEDIREMINDER_FINAL_PROFILE_${normalizeEmail(email)}`;
}
