// Utility functions for interacting with localStorage with safe parsing
// https://github.com/colinhacks/zod/discussions/3359
export function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  const parsed = safeParse<T>(localStorage.getItem(key));
  return parsed ?? fallback;
}
// any type T allows this function to be generic and work with any data type
// https://www.typescriptlang.org/docs/handbook/2/generics.html
export function saveToStorage<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}
// 