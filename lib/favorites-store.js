// Browser-only favourites. Lives entirely in localStorage — nothing here is
// written to MongoDB, the server, or any API. Clearing browser data clears it.
const KEY = 'bl_favorites';
let listeners = new Set();
let cached = null;

function read() {
  if (typeof window === 'undefined') return [];
  if (cached) return cached;
  try {
    cached = JSON.parse(window.localStorage.getItem(KEY)) || [];
  } catch {
    cached = [];
  }
  return cached;
}

function write(list) {
  cached = list;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
      /* storage full / unavailable — no-op */
    }
  }
  listeners.forEach((fn) => fn(list));
}

export const favoritesStore = {
  getAll() {
    return read();
  },
  has(slug) {
    return read().some((s) => s === slug);
  },
  toggle(slug) {
    const list = read();
    const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
    write(next);
    return next;
  },
  clear() {
    write([]);
  },
  // React-friendly: register a callback fired on every change (same tab).
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};
