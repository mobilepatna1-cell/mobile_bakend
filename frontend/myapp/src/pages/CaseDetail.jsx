import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getCaseById, getRelatedCases } from '../data/product'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { catalogIdFromCaseListingId } from '../data/catalog'

function StarRating({ val }) {
  return (
    <span style={{ color: '#facc15', fontSize: 14, letterSpacing: 1 }}>
      {'★'.repeat(Math.round(val))}{'☆'.repeat(5 - Math.round(val))}
    </span>
  )
}

export default function CaseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { add: addToCart } = useCart()
  const { toggle: toggleWish, has: wishHas } = useWishlist()
  const item = getCaseById(id)
  const related = useMemo(() => (item ? getRelatedCases(item, 4) : []), [item])
  const catalogId = item ? catalogIdFromCaseListingId(item.id) : null

  if (!item) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', fontFamily: "'DM Sans', system-ui, sans-serif", padding: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>Product not found</h1>
        <Link to="/cases" style={{ color: '#f97316', fontWeight: 700 }}>Browse cases & covers</Link>
      </div>
    )
  }

  const disc = Math.round((1 - item.price / item.old) * 100)
  const badgeBg = item.badge === 'Sale' ? '#ef4444' : item.badge === 'Hot' ? '#f97316' : '#10b981'

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', fontFamily: "'DM Sans', system-ui, sans-serif", paddingBottom: 48 }}>
      <div className="container-fluid px-3 px-lg-5 py-4" style={{ maxWidth: 1200 }}>
        <nav style={{ fontSize: 13, color: '#64748b', marginBottom: 20 }}>
          <Link to="/" style={{ color: '#f97316', textDecoration: 'none', fontWeight: 600 }}>Home</Link>
          <span className="mx-2">/</span>
          <Link to="/cases" style={{ color: '#f97316', textDecoration: 'none', fontWeight: 600 }}>Cases & Covers</Link>
          <span className="mx-2">/</span>
          <span style={{ color: '#0f172a' }}>{item.name}</span>
        </nav>

        <div className="row g-4">
          <div className="col-lg-6">
            <div style={{ background: '#fff', borderRadius: 20, border: '1px solid #e2e8f0', padding: 32 }}>
              <div style={{ background: '#f8fafc', borderRadius: 16, minHeight: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                <img src={item.img} alt={item.name} style={{ maxWidth: '100%', maxHeight: 440, objectFit: 'contain' }} />
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div style={{ background: '#fff', borderRadius: 20, border: '1px solid #e2e8f0', padding: '28px 28px 32px' }}>
              <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>{item.brand}</span>
                {item.badge && (
                  <span style={{ background: badgeBg, color: '#fff', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 6 }}>{item.badge}</span>
                )}
                <span style={{ fontSize: 10, fontWeight: 700, color: '#8b5cf6', background: '#f5f3ff', padding: '2px 8px', borderRadius: 6 }}>{item.category}</span>
              </div>

              <h1 style={{ fontSize: 'clamp(1.4rem, 3.5vw, 1.85rem)', fontWeight: 800, color: '#0f172a', marginBottom: 16, lineHeight: 1.25 }}>
                {item.name}
              </h1>

              <div className="d-flex align-items-center gap-2 mb-3">
                <StarRating val={item.rating} />
                <span style={{ fontSize: 13, color: '#64748b' }}>
                  {item.rating} ({item.reviews.toLocaleString()} reviews)
                </span>
              </div>

              <div className="d-flex align-items-baseline gap-2 flex-wrap mb-3">
                <span style={{ fontSize: 28, fontWeight: 800, color: '#0f172a' }}>₹{item.price.toLocaleString()}</span>
                <span style={{ fontSize: 16, color: '#94a3b8', textDecoration: 'line-through' }}>₹{item.old.toLocaleString()}</span>
                <span style={{ fontSize: 14, color: '#10b981', fontWeight: 700 }}>{disc}% off</span>
              </div>

              <p style={{ fontSize: 13, color: item.inStock ? '#10b981' : '#ef4444', fontWeight: 600, marginBottom: 20 }}>
                {item.inStock ? 'In stock' : 'Out of stock'}
              </p>

              <p style={{ fontSize: 15, color: '#475569', lineHeight: 1.65, marginBottom: 24 }}>{item.description}</p>

              <div style={{ display: 'grid', gap: 12, marginBottom: 24, fontSize: 14 }}>
                <div><span style={{ color: '#64748b', fontWeight: 600 }}>Color: </span>{item.color}</div>
                <div><span style={{ color: '#64748b', fontWeight: 600 }}>Material: </span>{item.material}</div>
                <div><span style={{ color: '#64748b', fontWeight: 600 }}>Compatibility: </span>{item.compatibility}</div>
              </div>

              <div className="d-flex gap-2 flex-wrap">
                <button
                  type="button"
                  disabled={!item.inStock}
                  className="btn btn-dark flex-grow-1"
                  style={{ fontWeight: 700, borderRadius: 10, padding: '12px 20px' }}
                  onClick={() => item.inStock && catalogId && addToCart(catalogId, 1)}
                >
                  <i className="bi bi-cart-plus me-2" />
                  {item.inStock ? 'Add to Cart' : 'Notify Me'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  style={{ borderRadius: 10, fontWeight: 600, color: catalogId && wishHas(catalogId) ? '#ef4444' : undefined }}
                  onClick={() => catalogId && toggleWish(catalogId)}
                  aria-label="Wishlist"
                >
                  <i className={catalogId && wishHas(catalogId) ? 'bi bi-heart-fill' : 'bi bi-heart'} />
                </button>
              </div>

              <button type="button" onClick={() => navigate(-1)} className="btn btn-link text-decoration-none p-0 mt-3" style={{ fontSize: 13, color: '#64748b' }}>
                <i className="bi bi-arrow-left me-1" /> Back
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section style={{ marginTop: 28 }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', marginBottom: 16 }}>Related products</h2>
            <p style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>
              Similar cases from <strong>{item.brand}</strong> and <strong>{item.category}</strong>.
            </p>
            <div className="row g-3">
              {related.map(c => {
                const rd = Math.round((1 - c.price / c.old) * 100)
                return (
                  <div key={c.id} className="col-6 col-md-3">
                    <div
                      role="button"
                      tabIndex={0}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          navigate(`/case/${c.id}`)
                        }
                      }}
                      className="bg-white h-100"
                      style={{
                        borderRadius: 16,
                        overflow: 'hidden',
                        border: '1px solid #e2e8f0',
                        cursor: 'pointer',
                        transition: 'box-shadow .2s, transform .2s',
                      }}
                      onClick={() => navigate(`/case/${c.id}`)}
                      onMouseEnter={e => {
                        e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,.1)'
                        e.currentTarget.style.transform = 'translateY(-2px)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.boxShadow = 'none'
                        e.currentTarget.style.transform = 'none'
                      }}
                    >
                      <div style={{ background: '#f8fafc', padding: '16px 12px 8px' }}>
                        <img src={c.img} alt={c.name} style={{ width: '100%', height: 120, objectFit: 'contain', display: 'block' }} />
                      </div>
                      <div style={{ padding: '12px 14px 16px' }}>
                        <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>{c.brand}</div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 8, lineHeight: 1.35, minHeight: 36, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                          {c.name}
                        </div>
                        <div className="d-flex align-items-baseline gap-2 flex-wrap">
                          <span style={{ fontSize: 15, fontWeight: 800, color: '#0f172a' }}>₹{c.price.toLocaleString()}</span>
                          <span style={{ fontSize: 11, color: '#10b981', fontWeight: 700 }}>{rd}% off</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
