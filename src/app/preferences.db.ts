import { Preferences } from './preferences';

/**
 * Mock persistence layer. Stands in for a real backend so the rest of the app
 * can be written against an async DB contract today and swap in fetch()/an SDK
 * later without changes. Backed by localStorage with simulated network latency;
 * rejects on any access error so callers can fall back to defaults.
 */

const KEY = 'recoding.preferences';
const LATENCY_MS = 380;

function delay<T>(value: () => T, ms = LATENCY_MS): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(value());
      } catch (err) {
        reject(err);
      }
    }, ms);
  });
}

/** GET /preferences — resolves stored prefs, or null if the user has none yet. */
export function fetchPreferences(): Promise<Preferences | null> {
  return delay(() => {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Preferences) : null;
  });
}

/** PUT /preferences — persists the full preferences object. */
export function savePreferences(prefs: Preferences): Promise<void> {
  return delay(() => {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  });
}
