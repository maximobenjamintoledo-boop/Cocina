import { useSyncExternalStore } from 'react';

// Almacenamiento anónimo del navegador (RNF-SEG-09): favoritos y lista no se asocian a la cuenta.
const listeners = new Set();
const cache = new Map();

function read(key, fallback) {
  let raw = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return fallback; // Almacenamiento bloqueado: se trata como vacío.
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value;
  let value = fallback;
  try {
    if (raw !== null) value = JSON.parse(raw);
  } catch {
    value = fallback;
  }
  cache.set(key, { raw, value });
  return value;
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

/** Devuelve false si el navegador no permitió guardar. */
export function writeStored(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return false;
  }
  listeners.forEach((listener) => listener());
  return true;
}

export const readStored = read;

/** `fallback` debe ser una referencia estable (primitivo o constante). */
export function useStored(key, fallback) {
  return useSyncExternalStore(subscribe, () => read(key, fallback));
}
