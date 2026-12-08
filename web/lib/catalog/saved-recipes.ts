import { useSyncExternalStore } from "react";

// Misma clave que usaba la versión anterior (app.js) para no perder lo guardado.
const STORAGE_KEY = "savedVideos";
const EMPTY: readonly number[] = [];

let cachedRaw: string | null = null;
let cachedIds: readonly number[] = EMPTY;
const listeners = new Set<() => void>();

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // Almacenamiento bloqueado (modo privado, permisos): se trata como vacío.
  }
}

function parseIds(raw: string | null): readonly number[] {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((x): x is number => Number.isInteger(x)) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): readonly number[] {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedIds = parseIds(raw);
  }
  return cachedIds;
}

const getServerSnapshot = (): readonly number[] => EMPTY;

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** IDs de recetas guardadas en este navegador (anónimo, sin datos personales: RNF-SEG-09). */
export function useSavedIds(): readonly number[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Alterna el guardado y devuelve el estado real resultante (false si no se pudo escribir). */
export function toggleSavedId(id: number): boolean {
  const current = getSnapshot();
  const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Sin almacenamiento disponible: el estado no cambia y el llamador lo informa.
  }
  listeners.forEach((listener) => listener());
  return getSnapshot().includes(id);
}
