/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Memory fallback to prevent Security DOMException inside cross-origin sandboxed iframes
const memoryStore: { [key: string]: string } = {};

const isLocalStorageAvailable = (): boolean => {
  try {
    const testKey = "__storage_test__";
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
};

const hasLocalStorage = isLocalStorageAvailable();

export const safeStorage = {
  getItem: (key: string): string | null => {
    if (hasLocalStorage) {
      try {
        return window.localStorage.getItem(key);
      } catch (e) {
        console.warn("Storage item fetch blocked, fallback to memory", e);
      }
    }
    return memoryStore[key] || null;
  },

  setItem: (key: string, value: string): void => {
    if (hasLocalStorage) {
      try {
        window.localStorage.setItem(key, value);
        return;
      } catch (e) {
        console.warn("Storage write blocked, fallback to memory", e);
      }
    }
    memoryStore[key] = value;
  },

  removeItem: (key: string): void => {
    if (hasLocalStorage) {
      try {
        window.localStorage.removeItem(key);
        return;
      } catch (e) {
        console.warn("Storage removal blocked, fallback to memory", e);
      }
    }
    delete memoryStore[key];
  }
};
