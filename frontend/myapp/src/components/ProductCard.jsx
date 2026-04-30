import { useNavigate } from 'react-router-dom'
import { useContext, useState } from 'react'
import { storeContext } from '../contextAPI/AuthContext'

function StarRating({ val }) {
  const full = Math.min(5, Math.max(0, Math.round(val || 0)))
  return (
    <span style={{ color: '#facc15', fontSize: 12, letterSpacing: 1 }}>
      {'★'.repeat(full)}{'☆'.repeat(5 - full)}
    </span>
  )
}

export default function ProductCard({ item, product }) {
  const navigate = useNavigate()
  const { user, wishlistItems, toggleWishlistItem, addCartItem } = useContext(storeContext)
  const [isToggling, setIsToggling] = useState(false)
  const [isAddingCart, setIsAddingCart] = useState(false)

  // Support both prop names for compatibility
  const p = product || item;
  if (!p) return null

  const productId = p._id || p.id
  const loggedIn = !!user
  const isWishlisted = Boolean(
    wishlistItems && wishlistItems.some(w => w.product && w.product._id === productId)
  )

  const price = p.price || 0
  const mrp = p.mrp || p.price || 0
  const disc = mrp > price ? Math.round((1 - price / mrp) * 100) : 0
  
  // Badge logic
  let badgeText = null
  let badgeColor = '#8b5cf6' // Default New
  if (p.discountPercentage >= 50 || disc >= 50) {
    badgeText = 'Sale'
    badgeColor = '#ef4444'
  } else if (p.discountPercentage >= 30 || disc >= 30) {
    badgeText = 'Hot'
    badgeColor = '#f97316'
  }

  const handleToggleWishlist = async (e) => {
    e.stopPropagation()
    if (!loggedIn) {
      navigate('/login')
      return
    }
    if (isToggling) return
    setIsToggling(true)
    try {
      await toggleWishlistItem(productId, p, isWishlisted)
    } finally {
      setIsToggling(false)
    }
  }

  const handleAddToCart = async (e) => {
    e.stopPropagation()
    if (!loggedIn) {
      navigate('/login')
      return
    }
    if (isAddingCart) return
    setIsAddingCart(true)
    try {
      await addCartItem(productId, p, 1)
    } finally {
      setIsAddingCart(false)
    }
  }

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
          position: 'relative'
        }}
        onClick={() => navigate(`/product/${productId}`)}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,.12)'
          e.currentTarget.style.transform = 'translateY(-2px)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = 'none'
          e.currentTarget.style.transform = 'none'
        }}
      >
        {/* Image */}
        <div style={{ position: 'relative', background: '#f8fafc', padding: '20px 0 8px' }}>
          <img
            src={p.image1 || p.img || p.image || '/placeholder.png'}
            alt={p.title}
            style={{ width: '100%', height: 160, objectFit: 'contain', display: 'block' }}
          />
          
          {badgeText && (
            <span style={{
                position: 'absolute', top: 10, left: 10,
                background: badgeColor, color: '#fff',
                fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 6,
            }}>
              {badgeText}
            </span>
          )}

          {/* Out of Stock */}
          {p.stock <= 0 && (
            <div style={{
              position: 'absolute', inset: 0,
              background: 'rgba(255,255,255,0.7)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700, color: '#ef4444',
            }}>
              Out of Stock
            </div>
          )}

          <button
            type="button"
            onClick={handleToggleWishlist}
            style={{
              position: 'absolute', top: 10, right: 10,
              width: 30, height: 30, borderRadius: '50%',
              border: '1px solid #e2e8f0', background: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', fontSize: 14,
              color: isWishlisted ? '#ef4444' : '#94a3b8',
              transition: 'color .15s',
              zIndex: 10
            }}
          >
            {isToggling ? (
              <span className="spinner-border spinner-border-sm" />
            ) : (
              <i className={isWishlisted ? "bi bi-heart-fill" : "bi bi-heart"} />
            )}
          </button>
        </div>

        {/* Info */}
        <div style={{ padding: '12px 14px 16px' }}>
          <div className="d-flex align-items-center justify-content-between mb-1">
            <span style={{ fontSize: 10.5, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>
              {p.brand || 'Brand'}
            </span>
            <span style={{
              fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase',
              color: '#3b82f6', background: '#eff6ff', padding: '1px 6px', borderRadius: 4,
            }}>
              {p.category === 'smartphones' ? 'Device' : 'Accessory'}
            </span>
          </div>

          <div style={{
            fontSize: 13.5, fontWeight: 700, color: '#0f172a',
            marginBottom: 4, lineHeight: 1.3,
            overflow: 'hidden', display: '-webkit-box',
            WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
          }}>
            {p.title}
          </div>

          <div className="d-flex align-items-center gap-1 mb-2">
            <StarRating val={p.ratingsAverage || 4.5} />
            <span style={{ fontSize: 11, color: '#94a3b8' }}>
              ({(p.ratingsCount || 0).toLocaleString()})
            </span>
          </div>

          <div className="d-flex align-items-baseline gap-2 mb-3">
            <span style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>
              ₹{price.toLocaleString()}
            </span>
            {mrp > price && (
              <span style={{ fontSize: 12, color: '#94a3b8', textDecoration: 'line-through' }}>
                ₹{mrp.toLocaleString()}
              </span>
            )}
            {disc > 0 && (
                <span style={{ fontSize: 11, color: '#10b981', fontWeight: 700 }}>{disc}% off</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={p.stock <= 0 || isAddingCart}
            className="btn btn-dark w-100 d-flex align-items-center justify-content-center gap-2"
            style={{ fontSize: 12.5, fontWeight: 600, borderRadius: 9, height: 36 }}
          >
            {isAddingCart ? (
                <span className="spinner-border spinner-border-sm" />
            ) : (
                <>
                    <i className="bi bi-cart-plus" />
                    {p.stock > 0 ? "Add to Cart" : "Notify Me"}
                </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
