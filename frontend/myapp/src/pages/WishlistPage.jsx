import { Link, useNavigate } from 'react-router-dom'
import { storeContext } from '../contextAPI/AuthContext'
import { useContext, useState } from 'react'
import { toast } from 'react-toastify'

// ── map a server product doc to something ProductCard-compatible ──
function mapProduct(p) {
  return {
    id: p._id,
    kind: p.category === 'mobile' ? 'phone' : 'accessory',
    productId: p._id,
    productSlug: p.slug,
    title: p.title,
    brand: p.brand,
    image: p.image1 || p.image,
    price: p.price,
    mrp: p.mrp || p.price,
    rating: p.ratingsAverage || 0,
    reviewCount: p.ratingsCount || 0,
    inStock: p.stock > 0,
    badge: p.discountPercentage > 0 ? 'Sale' : null,
    categoryLabel: p.category,
  }
}

function StarRating({ val }) {
  const full = Math.min(5, Math.max(0, Math.round(val || 0)))
  return (
    <span style={{ color: '#facc15', fontSize: 12 }}>
      {'★'.repeat(full)}{'☆'.repeat(5 - full)}
    </span>
  )
}

function WishlistCard({ item, onRemove, removing }) {
  const navigate = useNavigate()
  const disc = item.mrp > item.price ? Math.round((1 - item.price / item.mrp) * 100) : 0

  return (
    <div className="col-6 col-md-4 col-lg-3">
      <div
        className="bg-white h-100"
        style={{
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid #e2e8f0',
          transition: 'box-shadow .2s, transform .2s',
          cursor: 'pointer',
          opacity: removing ? 0.5 : 1,
        }}
        onClick={() => navigate(`/product/${item.productSlug || item.id}`)}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,.12)'
          e.currentTarget.style.transform = 'translateY(-2px)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = 'none'
          e.currentTarget.style.transform = 'none'
        }}
      >
        <div style={{ position: 'relative', background: '#f8fafc', padding: '20px 0 8px' }}>
          <img
            src={item.image}
            alt={item.title}
            style={{ width: '100%', height: 160, objectFit: 'contain', display: 'block' }}
          />
          {item.badge && (
            <span style={{
              position: 'absolute', top: 10, left: 10,
              background: '#ef4444', color: '#fff',
              fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 6,
            }}>
              {item.badge}
            </span>
          )}

          {/* ── Remove (heart) button ── */}
          <button
            type="button"
            onClick={e => { e.stopPropagation(); onRemove(item.productId) }}
            disabled={removing}
            style={{
              position: 'absolute', top: 10, right: 10,
              width: 30, height: 30, borderRadius: '50%',
              border: '1px solid #e2e8f0', background: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: removing ? 'not-allowed' : 'pointer',
              fontSize: 14, color: '#ef4444', transition: 'color .15s',
            }}
            aria-label="Remove from wishlist"
          >
            {removing
              ? <span className="spinner-border spinner-border-sm" role="status" />
              : <i className="bi bi-heart-fill" />
            }
          </button>
        </div>

        <div style={{ padding: '12px 14px 16px' }}>
          <div className="d-flex align-items-center justify-content-between mb-1">
            <span style={{ fontSize: 10.5, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>
              {item.brand}
            </span>
            <span style={{
              fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase',
              color: '#8b5cf6', background: '#f5f3ff', padding: '1px 6px', borderRadius: 4,
            }}>
              {item.categoryLabel || 'Accessory'}
            </span>
          </div>

          <div style={{
            fontSize: 13.5, fontWeight: 700, color: '#0f172a',
            marginBottom: 8, lineHeight: 1.3,
            overflow: 'hidden', display: '-webkit-box',
            WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
          }}>
            {item.title}
          </div>

          <div className="d-flex align-items-center gap-1 mb-2">
            <StarRating val={item.rating} />
            <span style={{ fontSize: 11, color: '#94a3b8' }}>({(item.reviewCount || 0).toLocaleString()})</span>
          </div>

          <div className="d-flex align-items-baseline gap-2 flex-wrap mb-2">
            <span style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>₹{item.price.toLocaleString()}</span>
            {item.mrp > item.price && (
              <span style={{ fontSize: 12, color: '#94a3b8', textDecoration: 'line-through' }}>₹{item.mrp.toLocaleString()}</span>
            )}
            {disc > 0 && (
              <span style={{ fontSize: 11, color: '#10b981', fontWeight: 700 }}>{disc}% off</span>
            )}
          </div>

          <button
            type="button"
            onClick={e => { e.stopPropagation(); onRemove(item.productId) }}
            disabled={removing}
            className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2"
            style={{ fontSize: 12.5, fontWeight: 600, borderRadius: 9, height: 36 }}
          >
            <i className="bi bi-heart-fill" />
            Remove from Wishlist
          </button>
        </div>
      </div>
    </div>
  )
}

export default function WishlistPage() {
  const navigate = useNavigate()
  const { user, wishlistItems, toggleWishlistItem } = useContext(storeContext)
  const [removingIds, setRemovingIds] = useState(new Set())

  const loggedIn = !!user

  if (!loggedIn) {
    return (
      <div style={{ minHeight: '70vh', background: '#f8fafc', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        <i className="bi bi-heart" style={{ fontSize: 56, color: '#cbd5e1' }} />
        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginTop: 16 }}>Sign in to view your wishlist</h2>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>Your saved items will appear here.</p>
        <button className="btn btn-dark mt-2" style={{ borderRadius: 10, fontWeight: 700 }} onClick={() => navigate('/login')}>
          Sign In
        </button>
      </div>
    )
  }


  const items = (wishlistItems || [])
    .filter(w => w.product)
    .map(w => mapProduct(w.product))

  const handleRemove = async (productId) => {
    if (removingIds.has(productId)) return
    setRemovingIds(prev => new Set([...prev, productId]))
    try {
      const item = wishlistItems.find(w => w.product && w.product._id === productId)
      await toggleWishlistItem(productId, item?.product, true)
    } catch (err) {
      console.error('Failed to remove from wishlist:', err)
    } finally {
      setRemovingIds(prev => {
        const next = new Set(prev)
        next.delete(productId)
        return next
      })
    }
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', fontFamily: "'DM Sans', system-ui, sans-serif", paddingBottom: 48 }}>
      <section style={{ background: '#0f172a', padding: '28px 20px' }}>
        <div className="container-fluid px-lg-5" style={{ maxWidth: 1200 }}>
          <nav style={{ fontSize: 13, color: '#94a3b8', marginBottom: 8 }}>
            <Link to="/" style={{ color: '#facc15', textDecoration: 'none', fontWeight: 600 }}>
              Home
            </Link>
            <span className="mx-2">/</span>
            <span style={{ color: '#e2e8f0' }}>Wishlist</span>
          </nav>
          <div className="d-flex align-items-center justify-content-between">
            <h1 style={{ fontSize: 24, fontWeight: 800, color: '#fff', margin: 0 }}>
              Wishlist
              {items.length > 0 && (
                <span style={{
                  marginLeft: 10, fontSize: 14, fontWeight: 600,
                  background: '#facc15', color: '#0f172a',
                  borderRadius: 20, padding: '2px 10px',
                }}>
                  {items.length}
                </span>
              )}
            </h1>
          </div>
        </div>
      </section>

      <div className="container-fluid px-3 px-lg-5 py-4" style={{ maxWidth: 1200 }}>
        {items.length === 0 ? (
          <div className="bg-white text-center py-5 px-3" style={{ borderRadius: 16, border: '1px solid #e2e8f0' }}>
            <i className="bi bi-heart" style={{ fontSize: 48, color: '#cbd5e1' }} />
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#475569', marginTop: 16 }}>Nothing saved yet</h2>
            <p style={{ color: '#94a3b8', fontSize: 14 }}>Tap the heart on any product to save it here.</p>
            <Link to="/shop" className="btn btn-dark mt-2" style={{ borderRadius: 10, fontWeight: 700 }}>
              Discover products
            </Link>
          </div>
        ) : (
          <div className="row g-3">
            {items.map(item => (
              <WishlistCard
                key={item.id}
                item={item}
                onRemove={handleRemove}
                removing={removingIds.has(item.productId)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
