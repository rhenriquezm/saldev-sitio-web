'use strict';
// Límite de intentos en memoria (ventana deslizante). Acotado para que no crezca sin fin.

function createLimiter({ max, windowMs, maxKeys = 5000 }) {
  const hits = new Map();
  const fresh = (list, now) => list.filter((t) => now - t < windowMs);

  return {
    // Devuelve true si se superó el límite (y no registra); false si registra el intento.
    hit(key, now = Date.now()) {
      const list = fresh(hits.get(key) || [], now);
      if (list.length >= max) { hits.set(key, list); return true; }
      if (!hits.has(key) && hits.size >= maxKeys) hits.delete(hits.keys().next().value); // descarta la más antigua
      list.push(now);
      hits.set(key, list);
      return false;
    },
    sweep(now = Date.now()) {
      for (const [key, list] of hits) if (!fresh(list, now).length) hits.delete(key);
    },
    get size() { return hits.size; }
  };
}

module.exports = { createLimiter };
