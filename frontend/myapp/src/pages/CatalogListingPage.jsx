import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { filterCatalog, getBrandOptions, PRICE_BUCKETS } from '../data/catalog'

const KIND_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'phone', label: 'Mobiles' },
  { value: 'accessory', label: 'Accessories' },
  { value: 'case_cover', label: 'Cases & Covers' },
]

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'newest', label: 'Newest First' },
]

/**
 * @param {{
 *   title: string,
 *   subtitle?: string,
 *   forceKind?: 'all' | 'phone' | 'accessory' | 'case_cover' | null,
 *   showSearchBanner?: boolean,
 * }} props
 */
export default function CatalogListingPage({ title, subtitle, forceKind = null, showSearchBanner = false }) {
  const [searchParams, setSearchParams] = useSearchParams()

  const q = searchParams.get('q') || ''
  const kindParam = searchParams.get('kind') || 'all'
  const kind = forceKind ?? kindParam

  const brand = searchParams.get('brand') || 'all'
  const priceKey = searchParams.get('price') || 'All'
  const sort = searchParams.get('sort') || 'relevance'
  const stock = searchParams.get('stock') === '1'

  const priceBucket = PRICE_BUCKETS.find(b => b.label === priceKey) ?? PRICE_BUCKETS[0]

  const baseForBrands = useMemo(
    () => filterCatalog({ kind: kind === 'all' ? 'all' : kind, query: '' }),
    [kind]
  )
  const brandOptions = useMemo(() => ['all', ...getBrandOptions(baseForBrands)], [baseForBrands])

  const items = useMemo(() => {
    const brands = brand !== 'all' ? [brand] : undefined
    return filterCatalog({
      query: q,
      kind: kind === 'all' ? 'all' : kind,
      brands,
      priceMin: priceBucket.min,
      priceMax: priceBucket.max,
      inStockOnly: stock,
      sort,
    })
  }, [q, kind, brand, priceBucket, stock, sort])

  function setParam(key, value) {
    const next = new URLSearchParams(searchParams)
    if (value === '' || value === 'all' || value === false) {
      next.delete(key)
    } else {
      next.set(key, String(value))
    }
    setSearchParams(next, { replace: true })
  }

  const selectStyle = {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #e2e8f0',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 500,
    color: '#475569',
    background: '#fff',
    cursor: 'pointer',
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <section style={{ background: '#0f172a', padding: '36px 20px', borderBottom: '1px solid #1e293b' }}>
        <div className="container-fluid px-lg-5" style={{ maxWidth: 1400 }}>
          <nav style={{ fontSize: 13, color: '#94a3b8', marginBottom: 12 }}>
            <Link to="/" style={{ color: '#facc15', textDecoration: 'none', fontWeight: 600 }}>
              Home
            </Link>
            <span className="mx-2">/</span>
            <span style={{ color: '#e2e8f0' }}>{title}</span>
          </nav>
          <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', fontWeight: 800, color: '#fff', marginBottom: 8 }}>{title}</h1>
          {subtitle && (
            <p style={{ color: '#94a3b8', fontSize: 15, maxWidth: 560, margin: 0, lineHeight: 1.6 }}>
              {subtitle}
            </p>
          )}
          {showSearchBanner && q && (
            <p style={{ color: '#facc15', fontSize: 14, marginTop: 12, marginBottom: 0 }}>
              Results for &quot;<strong>{q}</strong>&quot; · {items.length} items
            </p>
          )}
        </div>
      </section>

      <div className="container-fluid px-3 px-lg-5 py-4" style={{ maxWidth: 1400 }}>
        <div className="row g-4">
          <aside className="col-lg-3">
            <div
              className="bg-white p-3 p-lg-4"
              style={{ borderRadius: 16, border: '1px solid #e2e8f0', position: 'sticky', top: 16 }}
            >
              <h2 style={{ fontSize: 14, fontWeight: 800, color: '#0f172a', marginBottom: 16 }}>Filters</h2>

              {!forceKind && (
                <div className="mb-3">
                  <label style={labelStyle}>Category</label>
                  <select
                    value={kind}
                    onChange={e => setParam('kind', e.target.value === 'all' ? '' : e.target.value)}
                    style={selectStyle}
                  >
                    {KIND_OPTIONS.map(o => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="mb-3">
                <label style={labelStyle}>Brand</label>
                <select value={brand} onChange={e => setParam('brand', e.target.value)} style={selectStyle}>
                  {brandOptions.map(b => (
                    <option key={b} value={b}>
                      {b === 'all' ? 'All Brands' : b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label style={labelStyle}>Price</label>
                <select
                  value={priceKey}
                  onChange={e => setParam('price', e.target.value === 'All' ? '' : e.target.value)}
                  style={selectStyle}
                >
                  {PRICE_BUCKETS.map(b => (
                    <option key={b.label} value={b.label}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3 form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="stockOnly"
                  checked={stock}
                  onChange={e => setParam('stock', e.target.checked ? '1' : '')}
                />
                <label className="form-check-label" htmlFor="stockOnly" style={{ fontSize: 13, color: '#475569' }}>
                  In stock only
                </label>
              </div>

              <div className="mb-0">
                <label style={labelStyle}>Sort by</label>
                <select value={sort} onChange={e => setParam('sort', e.target.value)} style={selectStyle}>
                  {SORT_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="btn btn-outline-secondary w-100 mt-3"
                style={{ borderRadius: 8, fontSize: 13, fontWeight: 600 }}
                onClick={() => {
                  const next = new URLSearchParams()
                  const qv = searchParams.get('q')
                  if (qv) next.set('q', qv)
                  setSearchParams(next, { replace: true })
                }}
              >
                Clear filters
              </button>
            </div>
          </aside>

          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
              <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>
                Showing <strong style={{ color: '#0f172a' }}>{items.length}</strong> products
              </p>
            </div>

            {items.length === 0 ? (
              <div
                className="bg-white text-center py-5 px-3"
                style={{ borderRadius: 16, border: '1px solid #e2e8f0' }}
              >
                <i className="bi bi-search" style={{ fontSize: 40, color: '#cbd5e1' }} />
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#475569', marginTop: 16 }}>No products found</h3>
                <p style={{ color: '#94a3b8', fontSize: 14 }}>Try different filters or search keywords.</p>
                <Link to="/" className="btn btn-dark mt-2" style={{ borderRadius: 10, fontWeight: 600 }}>
                  Back to home
                </Link>
              </div>
            ) : (
              <div className="row g-3">
                {items.map(item => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const labelStyle = {
  fontSize: 11,
  fontWeight: 700,
  color: '#64748b',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  display: 'block',
  marginBottom: 8,
}
