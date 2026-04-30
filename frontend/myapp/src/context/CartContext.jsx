import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react'
import { getCatalogItemById } from '../data/catalog'

const STORAGE_KEY = 'mobishop_cart_v1'

function readCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeCart(lines) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
}

/** Must be referentially stable between updates — required by useSyncExternalStore */
let cachedLines = readCart()

let listeners = []
function subscribe(cb) {
  listeners = [...listeners, cb]
  return () => {
    listeners = listeners.filter(l => l !== cb)
  }
}

function emit() {
  cachedLines = readCart()
  listeners.forEach(l => l())
}

function getSnapshot() {
  return cachedLines
}

function getServerSnapshot() {
  return []
}

function addLine(catalogId, qty) {
  const lines = readCart()
  const i = lines.findIndex(l => l.catalogId === catalogId)
  if (i >= 0) {
    lines[i] = { ...lines[i], qty: lines[i].qty + qty }
  } else {
    const item = getCatalogItemById(catalogId)
    if (!item) return
    lines.push({
      catalogId,
      qty,
      title: item.title,
      image: item.image,
      price: item.price,
      kind: item.kind,
    })
  }
  writeCart(lines)
  emit()
}

function setQty(catalogId, qty) {
  let lines = readCart()
  if (qty < 1) {
    lines = lines.filter(l => l.catalogId !== catalogId)
  } else {
    const i = lines.findIndex(l => l.catalogId === catalogId)
    if (i >= 0) lines[i] = { ...lines[i], qty }
  }
  writeCart(lines)
  emit()
}

function removeLine(catalogId) {
  const lines = readCart().filter(l => l.catalogId !== catalogId)
  writeCart(lines)
  emit()
}

function clearCart() {
  writeCart([])
  emit()
}

export function useCartStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

export function cartAdd(catalogId, qty = 1) {
  addLine(catalogId, qty)
}

export function cartSetQty(catalogId, qty) {
  setQty(catalogId, qty)
}

export function cartRemove(catalogId) {
  removeLine(catalogId)
}

export function cartClear() {
  clearCart()
}

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const lines = useCartStore()

  const add = useCallback((catalogId, qty = 1) => {
    addLine(catalogId, qty)
  }, [])

  const setQtyFn = useCallback((catalogId, qty) => {
    setQty(catalogId, qty)
  }, [])

  const remove = useCallback(catalogId => {
    removeLine(catalogId)
  }, [])

  const clear = useCallback(() => {
    clearCart()
  }, [])

  const { count, subtotal } = useMemo(() => {
    let c = 0
    let s = 0
    for (const l of lines) {
      c += l.qty
      s += l.price * l.qty
    }
    return { count: c, subtotal: s }
  }, [lines])

  const value = useMemo(
    () => ({
      lines,
      count,
      subtotal,
      add,
      setQty: setQtyFn,
      remove,
      clear,
    }),
    [lines, count, subtotal, add, setQtyFn, remove, clear]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart needs CartProvider')
  return ctx
}



