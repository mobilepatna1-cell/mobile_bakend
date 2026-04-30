import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'mobishop_wishlist_v1'

function readIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeIds(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}

/** Must be referentially stable between updates — required by useSyncExternalStore */
let cachedIds = readIds()

let listeners = []
function subscribe(cb) {
  listeners = [...listeners, cb]
  return () => {
    listeners = listeners.filter(l => l !== cb)
  }
}

function emit() {
  cachedIds = readIds()
  listeners.forEach(l => l())
}

function getSnapshot() {
  return cachedIds
}

function getServerSnapshot() {
  return []
}

function toggleId(catalogId) {
  const ids = readIds()
  const has = ids.includes(catalogId)
  const next = has ? ids.filter(x => x !== catalogId) : [...ids, catalogId]
  writeIds(next)
  emit()
}

function hasId(catalogId) {
  return readIds().includes(catalogId)
}

export function wishlistToggle(catalogId) {
  toggleId(catalogId)
}

export function wishlistHas(catalogId) {
  return hasId(catalogId)
}

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const ids = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const toggle = useCallback(catalogId => {
    toggleId(catalogId)
  }, [])

  const has = useCallback(catalogId => ids.includes(catalogId), [ids])

  const value = useMemo(
    () => ({
      ids,
      count: ids.length,
      toggle,
      has,
    }),
    [ids, toggle, has]
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist needs WishlistProvider')
  return ctx
}












