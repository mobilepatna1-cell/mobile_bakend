/**
 * Data access layer — swap implementations when connecting to a real backend.
 * Currently delegates to in-memory catalog; keep return shapes identical for the UI.
 */

import { filterCatalog, getCatalogItems, getCatalogItemById } from '../data/catalog'

/** Simulated latency (ms) — set to 0 in production when using real fetch */
const LATENCY = 0

function delay(ms) {
  return new Promise(r => setTimeout(r, ms))
}

export async function fetchCatalogItems(params) {
  await delay(LATENCY)
  return filterCatalog(params)
}

export async function fetchCatalogItemById(id) {
  await delay(LATENCY)
  return getCatalogItemById(id)
}

/** Full dump — use sparingly; prefer filtered endpoints when API exists */
export async function fetchAllCatalogItems() {
  await delay(LATENCY)
  return getCatalogItems()
}
