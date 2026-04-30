/**
 * Unified catalog for MobileShop — phones, accessories (catalogue), and case listings.
 * Replace fetchCatalog() in ../api/catalogApi.js with real HTTP calls later; keep CatalogItem shape stable.
 */

import { PRODUCTS } from './productData'
import { CASES_AND_COVERS } from './product'

/** @typedef {'phone' | 'accessory' | 'case_cover'} CatalogKind */

/**
 * Normalized listing — matches what a product API would return for list views.
 * @typedef {{
 *   id: string,
 *   kind: CatalogKind,
 *   productId: string | null,
 *   productSlug: string | null,
 *   caseListingId: number | null,
 *   title: string,
 *   brand: string,
 *   image: string,
 *   price: number,
 *   mrp: number,
 *   rating: number,
 *   reviewCount: number,
 *   inStock: boolean,
 *   badge: string | null,
 *   categoryLabel: string | null,
 *   accessoryType: string | null,
 *   searchBlob: string,
 * }} CatalogItem
 */

function productToCatalogItem(p) {
  const kind = p.productType === 'mobile' ? 'phone' : 'accessory'
  const parts = [
    p.productName,
    p.brand,
    p.productSlug,
    p.productType,
    p.accessoryType ?? '',
    ...(p.highlights ?? []),
  ]
  return {
    id: `prod:${p.id}`,
    kind,
    productId: p.id,
    productSlug: p.productSlug,
    caseListingId: null,
    title: p.productName,
    brand: p.brand,
    image: p.productImage.main,
    price: p.price,
    mrp: p.originalPrice,
    rating: p.rating,
    reviewCount: p.reviewCount,
    inStock: p.inStock,
    badge: p.badge ?? null,
    categoryLabel: p.productType === 'mobile' ? 'Mobile' : (p.accessoryType ?? 'Accessory'),
    accessoryType: p.accessoryType ?? null,
    searchBlob: parts.join(' ').toLowerCase(),
  }
}

function caseListingToCatalogItem(c) {
  const parts = [c.name, c.brand, c.category, c.material, c.color, c.compatibility, c.description ?? '']
  return {
    id: `case:${c.id}`,
    kind: 'case_cover',
    productId: null,
    productSlug: null,
    caseListingId: c.id,
    title: c.name,
    brand: c.brand,
    image: c.img,
    price: c.price,
    mrp: c.old,
    rating: c.rating,
    reviewCount: c.reviews,
    inStock: c.inStock,
    badge: c.badge ?? null,
    categoryLabel: c.category,
    accessoryType: null,
    searchBlob: parts.join(' ').toLowerCase(),
  }
}

let _cache = null

/** @returns {CatalogItem[]} */
export function getCatalogItems() {
  if (!_cache) {
    _cache = [
      ...PRODUCTS.map(productToCatalogItem),
      ...CASES_AND_COVERS.map(caseListingToCatalogItem),
    ]
  }
  return _cache
}

/** @param {string} id */
export function getCatalogItemById(id) {
  return getCatalogItems().find(x => x.id === id) ?? null
}

/**
 * @param {string} q
 * @param {CatalogItem[]} items
 */
function matchesQuery(q, items) {
  const t = q.trim().toLowerCase()
  if (!t) return items
  const tokens = t.split(/\s+/).filter(Boolean)
  return items.filter(it => tokens.every(tok => it.searchBlob.includes(tok)))
}

/**
 * @param {{
 *   query?: string,
 *   kind?: CatalogKind | 'all',
 *   brands?: string[],
 *   priceMin?: number,
 *   priceMax?: number,
 *   inStockOnly?: boolean,
 *   sort?: 'relevance' | 'price_asc' | 'price_desc' | 'rating' | 'newest',
 * }} opts
 */
export function filterCatalog(opts = {}) {
  let list = [...getCatalogItems()]

  const kind = opts.kind ?? 'all'
  if (kind !== 'all') {
    list = list.filter(it => it.kind === kind)
  }

  if (opts.brands?.length) {
    const set = new Set(opts.brands.map(b => b.toLowerCase()))
    list = list.filter(it => set.has(it.brand.toLowerCase()))
  }

  const min = opts.priceMin
  const max = opts.priceMax
  if (typeof min === 'number') list = list.filter(it => it.price >= min)
  if (typeof max === 'number') list = list.filter(it => it.price <= max)

  if (opts.inStockOnly) list = list.filter(it => it.inStock)

  if (opts.query?.trim()) {
    list = matchesQuery(opts.query, list)
  }

  const sort = opts.sort ?? 'relevance'
  if (sort === 'price_asc') list.sort((a, b) => a.price - b.price)
  else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price)
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
  else if (sort === 'newest') {
    list.sort((a, b) => {
      const sa = a.productId ?? `z${a.caseListingId}`
      const sb = b.productId ?? `z${b.caseListingId}`
      return String(sb).localeCompare(String(sa))
    })
  }

  return list
}

/** Distinct brands in current slice (for filter UI) */
export function getBrandOptions(items) {
  const s = new Set()
  for (const it of items) s.add(it.brand)
  return [...s].sort((a, b) => a.localeCompare(b))
}

/** Stable cart / wishlist keys — use when wiring UI to catalogue products */
export function catalogIdFromProductId(productId) {
  return `prod:${productId}`
}

export function catalogIdFromCaseListingId(caseListingId) {
  return `case:${caseListingId}`
}

export const PRICE_BUCKETS = [
  { label: 'All', min: 0, max: Infinity },
  { label: 'Under ₹5,000', min: 0, max: 5000 },
  { label: '₹5,000 – ₹25,000', min: 5000, max: 25000 },
  { label: '₹25,000 – ₹75,000', min: 25000, max: 75000 },
  { label: 'Above ₹75,000', min: 75000, max: Infinity },
]
