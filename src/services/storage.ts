const PREFIX = "campuscart_v1_";

export const STORAGE_KEYS = {
  SESSION: "session",
  PRODUCTS: "products",
  CARTS: "carts",
  ORDERS: "orders",
} as const;

let storageCorrupted = false;

export function consumeStorageCorruptionFlag(): boolean {
  const wasCorrupted = storageCorrupted;
  storageCorrupted = false;
  return wasCorrupted;
}

export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(`${PREFIX}${key}`);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    storageCorrupted = true;
    try {
      window.localStorage.removeItem(`${PREFIX}${key}`);
    } catch {
      // Ignore storage errors in restricted environments
    }
    return fallback;
  }
}

export function writeJSON<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage write errors in restricted environments
  }
}

export function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(`${PREFIX}${key}`);
  } catch {
    // Ignore
  }
}

export function clearCampusCartStorage(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(PREFIX)) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // Ignore
  }
}
