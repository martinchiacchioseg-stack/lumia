import { getStorageKey } from '../config/brand';

/**
 * Lee una clave de almacenamiento migrando transparentemente desde claves heredadas.
 * Si la clave nueva no existe pero sí alguna clave antigua, copia el valor a la nueva
 * y elimina la(s) antigua(s) para no romper sesiones ni preferencias existentes.
 */
export function getMigratedItem(storage, suffix, legacyKeys = []) {
  const newKey = getStorageKey(suffix);
  try {
    const existing = storage.getItem(newKey);
    if (existing !== null) {
      // Limpiar posibles remanentes antiguos
      for (const oldKey of legacyKeys) {
        if (oldKey && oldKey !== newKey && storage.getItem(oldKey) !== null) {
          storage.removeItem(oldKey);
        }
      }
      return existing;
    }

    for (const oldKey of legacyKeys) {
      if (!oldKey || oldKey === newKey) continue;
      const legacyVal = storage.getItem(oldKey);
      if (legacyVal !== null) {
        storage.setItem(newKey, legacyVal);
        storage.removeItem(oldKey);
        return legacyVal;
      }
    }
  } catch {
    // Ignorar errores de acceso a storage en entornos restringidos
  }
  return null;
}

/**
 * Guarda un valor bajo la clave prefijada con BRAND_STORAGE_PREFIX
 */
export function setBrandStorageItem(storage, suffix, value) {
  try {
    storage.setItem(getStorageKey(suffix), value);
  } catch {
    // Ignorar
  }
}

/**
 * Elimina la clave nueva y cualquier clave heredada asociada
 */
export function removeBrandStorageItem(storage, suffix, legacyKeys = []) {
  try {
    storage.removeItem(getStorageKey(suffix));
    for (const oldKey of legacyKeys) {
      if (oldKey) storage.removeItem(oldKey);
    }
  } catch {
    // Ignorar
  }
}
