const STORAGE_PREFIX = 'educore_lms_v1_';

export const STORAGE_KEYS = {
  THEME: `${STORAGE_PREFIX}theme`,
  AUTH_SESSION: `${STORAGE_PREFIX}auth_session`,
  REGISTERED_USERS: `${STORAGE_PREFIX}registered_users`,
  COURSES: `${STORAGE_PREFIX}courses`,
  ENROLLMENTS: `${STORAGE_PREFIX}enrollments`,
  SIDEBAR_COLLAPSED: `${STORAGE_PREFIX}sidebar_collapsed`,
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined') return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function removeStorage(key: string): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}
