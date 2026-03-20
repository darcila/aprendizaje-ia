/**
 * landingStore.js
 * ----------------
 * Única fuente de verdad para el módulo de Landing.
 */

class LandingStore {
  constructor() {
    this.hasVisitedBefore = false
  }

  // Ejemplo de método de store (vacío por ahora)
  markAsVisited() {
    this.hasVisitedBefore = true
  }
}

export const landingStore = new LandingStore()
