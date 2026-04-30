import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { storeContext } from '../contextAPI/AuthContext'

export default function CartPage() {
  const navigate = useNavigate()
  const { user, cartItems, cartSubtotal, updateCartQty, removeCartItem, clearCart, loadingCart } = useContext(storeContext)
  const [updatingIds, setUpdatingIds] = useState(new Set())
  const [clearing, setClearing] = useState(false)

  const loggedIn = !!user

  // Redirect if not logged in
  if (!loggedIn) {
    return (
      <div style={{ minHeight: '70vh', background: '#f8fafc', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        <i className="bi bi-cart2" style={{ fontSize: 56, color: '#cbd5e1' }} />
        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginTop: 16 }}>Sign in to view your cart</h2>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>Your cart is saved to your account.</p>
        <button className="btn btn-dark mt-2" style={{ borderRadius: 10, fontWeight: 700 }} onClick={() => navigate('/login')}>
          Sign In
        </button>
      </div>
    )
  }

  if (loadingCart && cartItems.length === 0) {
    return (
        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '70vh' }}>
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    )
  }

  const delivery = cartSubtotal >= 499 || cartSubtotal === 0 ? 0 : 40
  const total = cartSubtotal + delivery

  const handleQty = async (productId, newQty) => {
    if (updatingIds.has(productId)) return
    setUpdatingIds(prev => new Set([...prev, productId]))
    try {
      await updateCartQty(productId, newQty)
    } catch {
      // optimistic already reverted by context
    } finally {
      setUpdatingIds(prev => { const n = new Set(prev); n.delete(productId); return n })
    }
  }

  const handleRemove = async (productId) => {
    if (updatingIds.has(productId)) return
    setUpdatingIds(prev => new Set([...prev, productId]))
    try {
      await removeCartItem(productId)
    } catch {
      // noop
    } finally {
      setUpdatingIds(prev => { const n = new Set(prev); n.delete(productId); return n })
    }
  }

  const handleClear = async () => {
    if (clearing) return
    setClearing(true)
    try { await clearCart() } catch { /* noop */ } finally { setClearing(false) }
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', fontFamily: "'DM Sans', system-ui, sans-serif", paddingBottom: 48 }}>
      <section style={{ background: '#0f172a', padding: '28px 20px' }}>
        <div className="container-fluid px-lg-5" style={{ maxWidth: 1100 }}>
          <nav style={{ fontSize: 13, color: '#94a3b8', marginBottom: 8 }}>
            <Link to="/" style={{ color: '#facc15', textDecoration: 'none', fontWeight: 600 }}>Home</Link>
            <span className="mx-2">/</span>
            <span style={{ color: '#e2e8f0' }}>Shopping Cart</span>
          </nav>
          <div className="d-flex align-items-center gap-3">
            <h1 style={{ fontSize: 24, fontWeight: 800, color: '#fff', margin: 0 }}>My Cart</h1>
            {cartItems.length > 0 && (
              <span style={{ background: '#facc15', color: '#0f172a', fontSize: 13, fontWeight: 700, borderRadius: 20, padding: '2px 10px' }}>
                {cartItems.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            )}
          </div>
        </div>
      </section>

      <div className="container-fluid px-3 px-lg-5 py-4" style={{ maxWidth: 1100 }}>
        {cartItems.length === 0 ? (
          <div className="bg-white text-center py-5 px-3" style={{ borderRadius: 16, border: '1px solid #e2e8f0' }}>
            <i className="bi bi-cart2" style={{ fontSize: 48, color: '#cbd5e1' }} />
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#475569', marginTop: 16 }}>Your cart is empty</h2>
            <p style={{ color: '#94a3b8', fontSize: 14 }}>Add products from mobiles, accessories, or cases.</p>
            <Link to="/shop" className="btn btn-dark mt-2" style={{ borderRadius: 10, fontWeight: 700 }}>
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            {/* ── Items list ── */}
            <div className="col-lg-8">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span style={{ fontSize: 14, fontWeight: 600, color: '#64748b' }}>{cartItems.length} product(s)</span>
                <button
                  type="button"
                  className="btn btn-link p-0 text-danger"
                  style={{ fontSize: 13 }}
                  onClick={handleClear}
                  disabled={clearing}
                >
                  {clearing ? <span className="spinner-border spinner-border-sm me-1" /> : null}
                  Clear cart
                </button>
              </div>

              {cartItems.map(line => {
                const p = line.product
                if (!p) return null
                const productId = p._id
                const isUpdating = updatingIds.has(productId)
                const disc = p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0

                return (
                  <div
                    key={productId}
                    className="bg-white mb-3 p-3"
                    style={{ borderRadius: 16, border: '1px solid #e2e8f0', opacity: isUpdating ? 0.6 : 1, transition: 'opacity .2s' }}
                  >
                    <div className="row align-items-center g-3">
                      {/* Image */}
                      <div className="col-auto">
                        <button
                          type="button"
                          className="border-0 bg-transparent p-0"
                          onClick={() => navigate(`/product/${p._id}`)}
                          style={{ cursor: 'pointer' }}
                        >
                          <img
                            src={p.image1 || p.image}
                            alt={p.title}
                            style={{ width: 88, height: 88, objectFit: 'contain', borderRadius: 8, background: '#f8fafc' }}
                          />
                        </button>
                      </div>

                      {/* Info */}
                      <div className="col">
                        <div style={{ fontWeight: 700, color: '#0f172a', fontSize: 15, marginBottom: 2 }}>{p.title}</div>
                        <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
                          {p.brand} · {p.category}
                        </div>

                        <div className="d-flex align-items-center gap-3 flex-wrap">
                          <div className="d-flex align-items-baseline gap-2">
                            <span style={{ fontSize: 17, fontWeight: 800, color: '#0f172a' }}>₹{p.price?.toLocaleString()}</span>
                            {p.mrp > p.price && (
                              <span style={{ fontSize: 12, color: '#94a3b8', textDecoration: 'line-through' }}>₹{p.mrp?.toLocaleString()}</span>
                            )}
                            {disc > 0 && (
                              <span style={{ fontSize: 11, color: '#10b981', fontWeight: 700 }}>{disc}% off</span>
                            )}
                          </div>

                          {/* Qty stepper */}
                          <div className="d-flex align-items-center gap-1 border rounded-2" style={{ borderColor: '#e2e8f0' }}>
                            <button
                              type="button"
                              className="btn btn-sm btn-light border-0"
                              style={{ minWidth: 36 }}
                              disabled={isUpdating}
                              onClick={() => handleQty(productId, line.quantity - 1)}
                            >−</button>
                            <span style={{ minWidth: 28, textAlign: 'center', fontWeight: 600, fontSize: 14 }}>
                              {isUpdating ? <span className="spinner-border spinner-border-sm" /> : line.quantity}
                            </span>
                            <button
                              type="button"
                              className="btn btn-sm btn-light border-0"
                              style={{ minWidth: 36 }}
                              disabled={isUpdating}
                              onClick={() => handleQty(productId, line.quantity + 1)}
                            >+</button>
                          </div>

                          {/* Line total */}
                          <span style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>
                            = ₹{(p.price * line.quantity).toLocaleString()}
                          </span>

                          <button
                            type="button"
                            className="btn btn-link text-danger p-0"
                            style={{ fontSize: 13 }}
                            disabled={isUpdating}
                            onClick={() => handleRemove(productId)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* ── Price summary ── */}
            <div className="col-lg-4">
              <div className="bg-white p-4" style={{ borderRadius: 16, border: '1px solid #e2e8f0', position: 'sticky', top: 16 }}>
                <h2 style={{ fontSize: 15, fontWeight: 800, color: '#0f172a', marginBottom: 16 }}>Price details</h2>

                <div className="d-flex justify-content-between mb-2" style={{ fontSize: 14, color: '#64748b' }}>
                  <span>Price ({cartItems.reduce((a, l) => a + l.quantity, 0)} items)</span>
                  <span>₹{cartSubtotal.toLocaleString()}</span>
                </div>

                <div className="d-flex justify-content-between mb-2" style={{ fontSize: 14, color: '#64748b' }}>
                  <span>Delivery</span>
                  <span style={{ color: delivery === 0 ? '#10b981' : '#0f172a' }}>
                    {delivery === 0 ? 'FREE' : `₹${delivery}`}
                  </span>
                </div>

                {cartSubtotal > 0 && cartSubtotal < 499 && (
                  <p style={{ fontSize: 12, color: '#f97316', marginBottom: 12 }}>
                    Add ₹{(499 - cartSubtotal).toLocaleString()} more for free delivery.
                  </p>
                )}

                <hr />

                <div className="d-flex justify-content-between mb-4" style={{ fontSize: 17, fontWeight: 800 }}>
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>

                <Link
                  to="/checkout"
                  className="btn btn-warning w-100 text-dark fw-bold py-2"
                  style={{ borderRadius: 10 }}
                >
                  Place order
                </Link>

                <p style={{ fontSize: 11, color: '#94a3b8', marginTop: 12, marginBottom: 0 }}>
                  Safe payments · Easy returns · 100% genuine products
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
