// This file exists ONLY because the app was originally built inside a Claude.ai
// artifact preview, which provides a `window.storage` key-value API that does not
// exist in a real browser. Everywhere else in the app (App.jsx) still calls
// `window.storage.get/set/delete/list` exactly as before — this shim just makes
// those calls work against real, persistent browser localStorage instead.
//
// Data is namespaced so "personal" and "shared" keys never collide, matching the
// behaviour of the original artifact API.

const PREFIX = 'cofre-diario-storage';

function fullKey(key, shared) {
  return `${PREFIX}:${shared ? 'shared' : 'personal'}:${key}`;
}

window.storage = {
  async get(key, shared = false) {
    const raw = window.localStorage.getItem(fullKey(key, shared));
    if (raw === null) {
      throw new Error(`Key not found: ${key}`);
    }
    return { key, value: raw, shared };
  },

  async set(key, value, shared = false) {
    window.localStorage.setItem(fullKey(key, shared), value);
    return { key, value, shared };
  },

  async delete(key, shared = false) {
    const k = fullKey(key, shared);
    const existed = window.localStorage.getItem(k) !== null;
    window.localStorage.removeItem(k);
    return { key, deleted: existed, shared };
  },

  async list(prefix = '', shared = false) {
    const base = `${PREFIX}:${shared ? 'shared' : 'personal'}:`;
    const keys = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(base) && k.slice(base.length).startsWith(prefix)) {
        keys.push(k.slice(base.length));
      }
    }
    return { keys, prefix, shared };
  },
};
