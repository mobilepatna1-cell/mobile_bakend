import { useContext, useEffect, useState, useRef } from 'react'
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { storeContext } from '../contextAPI/AuthContext'

// No separate getUser needed as storeContext provides user state.

const CATEGORIES = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Mobiles', to: '/mobiles' },
  { label: 'Accessories', to: '/accessories' },
  { label: 'Cases', to: '/cases' },
]

export default function Navbar() {
  const { 
    user, 
    logout, 
    cartCount: dbCartCount, 
    wishlistItems,
    cartItems
  } = useContext(storeContext)

  const { count: cartCountLocal } = useCart()
  const { count: wishCountLocal } = useWishlist()

  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  const loggedIn = !!user
  
  // Total logic: If logged in, use DB values. Otherwise use local storage.
  const wishCount = loggedIn ? (wishlistItems?.length || 0) : wishCountLocal
  const cartCount = loggedIn ? dbCartCount : cartCountLocal


  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (location.pathname === '/search') {
      setQuery(searchParams.get('q') || '')
    }
  }, [location.pathname, location.search, searchParams])

  function handleSearch(e) {
    e.preventDefault()
    const q = query.trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
    else navigate('/search')
  }

  function handleLogout() {
    logout()
    setDropdownOpen(false)
    navigate('/')
  }

  const handleWishlistClick = (e) => {
    if (!loggedIn) {
      e.preventDefault()
      navigate('/login')
    }
  }

  const handleCartClick = (e) => {
    if (!loggedIn) {
      e.preventDefault()
      navigate('/login')
    }
  }

  // First letter avatar
  const avatar = user?.name ? user.name.charAt(0).toUpperCase() : '?'

  return (
    <>
      <div className="navbar-announce bg-dark text-center py-1" style={{ fontSize: 12, color: '#94a3b8' }}>
        Mobiles & accessories only · Free delivery over <strong className="text-white">₹499</strong>
        &nbsp;·&nbsp; Code <strong className="text-white">FIRST10</strong> for 10% off first order
      </div>

      <nav className="navbar bg-white border-bottom px-3 px-lg-4" style={{ height: 64 }}>
        <div className="container-fluid gap-3">
          <Link className="navbar-brand d-flex align-items-center gap-2 me-0" to="/">
            <div className="d-flex align-items-center justify-content-center rounded-2 bg-dark" style={{ width: 34, height: 34 }}>
              <i className="bi bi-phone text-warning" style={{ fontSize: 15 }} />
            </div>
            <span className="fw-bold" style={{ fontSize: 17, letterSpacing: '-0.02em' }}>
              Mobile<span className="text-warning">Shop</span>
            </span>
          </Link>

          <button
            className="btn btn-light border d-flex align-items-center gap-1 flex-shrink-0 d-md-none"
            style={{ fontSize: 13, borderRadius: 8, padding: '0 10px', height: 36 }}
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#navOffcanvas"
          >
            <i className="bi bi-list" />
          </button>

          <button
            className="btn btn-light border d-none d-md-flex align-items-center gap-1 flex-shrink-0"
            style={{ fontSize: 13, borderRadius: 8, padding: '0 12px', height: 36 }}
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#navOffcanvas"
          >
            <i className="bi bi-grid-3x3-gap" />
            Menu
          </button>

          <form className="d-flex flex-grow-1" style={{ maxWidth: 520 }} onSubmit={handleSearch}>
            <div className="input-group">
              <input
                type="search"
                className="form-control border-end-0"
                placeholder="Search mobiles, cases, earbuds, brands…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                style={{ borderRadius: '10px 0 0 10px', fontSize: 13.5, background: '#f8fafc' }}
              />
              <button className="btn btn-dark" type="submit" style={{ borderRadius: '0 10px 10px 0', padding: '0 14px' }}>
                <i className="bi bi-search" style={{ fontSize: 13 }} />
              </button>
            </div>
          </form>

          <div className="d-flex align-items-center gap-1 ms-auto flex-shrink-0">
            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="btn btn-light border-0 position-relative"
              style={{ width: 40, height: 40, borderRadius: 10 }}
              aria-label="Wishlist"
              onClick={handleWishlistClick}
            >
              <i className="bi bi-heart" style={{ fontSize: 19, color: '#475569' }} />
              {wishCount > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark"
                  style={{ fontSize: 9, padding: '3px 5px', marginLeft: -10, marginTop: 4 }}
                >
                  {wishCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="btn btn-light border-0 position-relative"
              style={{ width: 40, height: 40, borderRadius: 10 }}
              aria-label="Cart"
              onClick={handleCartClick}
            >
              <i className="bi bi-cart2" style={{ fontSize: 19, color: '#475569' }} />
              {cartCount > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                  style={{ fontSize: 9, padding: '3px 5px', marginLeft: -10, marginTop: 4, background: '#f97316' }}
                >
                  {cartCount}
                </span>
              )}
            </Link>

            <div className="vr mx-1 d-none d-sm-block" style={{ height: 24 }} />

            {/* ✅ Auth: Profile dropdown OR Login button */}
            {loggedIn ? (
              <div className="position-relative d-none d-sm-block" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(o => !o)}
                  className="btn d-flex align-items-center gap-2"
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    borderRadius: 9,
                    padding: '0 12px',
                    height: 38,
                    border: '1px solid #e2e8f0',
                    background: dropdownOpen ? '#f1f5f9' : '#fff',
                  }}
                >
                  {/* Avatar circle */}
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: '50%',
                      background: '#0f172a',
                      color: '#facc15',
                      fontSize: 12,
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {avatar}
                  </div>
                  <span style={{ maxWidth: 90, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user?.name?.split(' ')[0] || 'Profile'}
                  </span>
                  <i className={`bi bi-chevron-${dropdownOpen ? 'up' : 'down'}`} style={{ fontSize: 11 }} />
                </button>

                {/* Dropdown */}
                {dropdownOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 8px)',
                      right: 0,
                      width: 210,
                      background: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: 12,
                      boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                      zIndex: 9999,
                      overflow: 'hidden',
                    }}
                  >
                    {/* User info header */}
                    <div style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9', background: '#f8fafc' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>{user?.name}</div>
                      <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{user?.number}</div>
                    </div>

                    {/* Menu items */}
                    {[
                      { icon: 'bi-person', label: 'My Profile', to: '/profile' },
                      { icon: 'bi-bag', label: 'My Orders', to: '/orders' },
                      { icon: 'bi-heart', label: 'Wishlist', to: '/wishlist' },
                      ...(user?.role === 'admin' ? [{ icon: 'bi-gear', label: 'Admin Panel', to: '/admin' }] : []),
                    ].map(({ icon, label, to }) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setDropdownOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          padding: '10px 16px',
                          fontSize: 13,
                          fontWeight: 500,
                          color: '#334155',
                          textDecoration: 'none',
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <i className={`bi ${icon}`} style={{ fontSize: 15, color: '#64748b' }} />
                        {label}
                      </Link>
                    ))}

                    <div style={{ borderTop: '1px solid #f1f5f9' }}>
                      <button
                        onClick={handleLogout}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          width: '100%',
                          padding: '10px 16px',
                          fontSize: 13,
                          fontWeight: 500,
                          color: '#ef4444',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = '#fef2f2'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <i className="bi bi-box-arrow-right" style={{ fontSize: 15 }} />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="btn btn-outline-dark d-none d-sm-flex align-items-center gap-2"
                style={{ fontSize: 13, fontWeight: 600, borderRadius: 9, padding: '0 14px', height: 38 }}
              >
                <i className="bi bi-person" />
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Category bar */}
      <div
        className="bg-white border-bottom d-flex gap-1 px-3 px-lg-4 d-none d-md-flex"
        style={{ height: 42, overflowX: 'auto', scrollbarWidth: 'none', alignItems: 'center' }}
      >
        {CATEGORIES.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `text-decoration-none px-3 py-1 rounded-2 ${isActive ? 'bg-dark text-white' : 'text-secondary'}`
            }
            style={{ fontSize: 12.5, fontWeight: 500, whiteSpace: 'nowrap' }}
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* Offcanvas */}
      <div className="offcanvas offcanvas-start" tabIndex="-1" id="navOffcanvas" style={{ width: 300 }}>
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title fw-bold">
            Mobile<span className="text-warning">Shop</span>
          </h5>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" />
        </div>
        <div className="offcanvas-body d-flex flex-column gap-1">
          {/* User info in offcanvas when logged in */}
          {loggedIn && (
            <div
              style={{
                background: '#f8fafc',
                borderRadius: 10,
                padding: '12px 14px',
                marginBottom: 8,
                border: '1px solid #e2e8f0',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 700 }}>{user?.name}</div>
              <div style={{ fontSize: 11, color: '#94a3b8' }}>{user?.number}</div>
            </div>
          )}

          {CATEGORIES.map(({ label, to }) => (
            <Link key={to} to={to} className="btn btn-light text-start fw-semibold" style={{ borderRadius: 10 }} data-bs-dismiss="offcanvas">
              {label}
            </Link>
          ))}

          <hr />

          {loggedIn ? (
            <>
              <Link to="/profile" className="btn btn-light text-start" style={{ borderRadius: 10 }} data-bs-dismiss="offcanvas">
                <i className="bi bi-person me-2" />My Profile
              </Link>
              <Link to="/orders" className="btn btn-light text-start" style={{ borderRadius: 10 }} data-bs-dismiss="offcanvas">
                <i className="bi bi-bag me-2" />My Orders
              </Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="btn btn-light text-start" style={{ borderRadius: 10 }} data-bs-dismiss="offcanvas">
                  <i className="bi bi-gear me-2" />Admin Panel
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="btn btn-outline-danger text-start"
                style={{ borderRadius: 10 }}
                data-bs-dismiss="offcanvas"
              >
                <i className="bi bi-box-arrow-right me-2" />Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-dark" data-bs-dismiss="offcanvas">
              Login
            </Link>
          )}
        </div>
      </div>
    </>
  )
}