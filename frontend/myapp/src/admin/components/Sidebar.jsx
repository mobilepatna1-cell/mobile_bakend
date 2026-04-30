import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Box, TrendingUp, PlusSquare, LogOut, Menu, X, Users, Zap } from 'lucide-react';

function Sidebar({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    navigate('/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/admin/products', label: 'Products', icon: <Box size={20} /> },
    { path: '/admin/hero', label: 'Hero Section', icon: <Zap size={20} /> },
    { path: '/admin/stock', label: 'Stock Management', icon: <TrendingUp size={20} /> },
    { path: '/admin/add-product', label: 'Add Product', icon: <PlusSquare size={20} /> },
    { path: '/admin/users', label: 'Users', icon: <Users size={20} /> },
  ];

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f5f7fa' }}>
      {/* Sidebar */}
      <aside
        className="d-flex flex-column"
        style={{
          width: isSidebarOpen ? '280px' : '80px',
          backgroundColor: '#ffffff',
          borderRight: '1px solid #e5e7eb',
          transition: 'width 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
          position: 'sticky',
          top: 0,
          height: '100vh',
          zIndex: 1000,
          overflow: 'hidden'
        }}
      >
        {/* Sidebar Header - Fixed */}
        <div
          style={{
            padding: '1.5rem',
            borderBottom: '1px solid #e5e7eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            minHeight: '80px',
            flexShrink: 0,
            backgroundColor: '#ffffff'
          }}
        >
          <div className="d-flex align-items-center" style={{ minWidth: 0, flex: 1 }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '18px',
                flexShrink: 0
              }}
            >
              A
            </div>
            {isSidebarOpen && (
              <div style={{ marginLeft: '0.75rem', minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#6b7280',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  ADMIN
                </div>
                <div
                  style={{
                    fontSize: '11px',
                    color: '#9ca3af',
                    fontWeight: '500'
                  }}
                >
                  Panel
                </div>
              </div>
            )}
          </div>

          <button
            className="btn btn-sm"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            style={{
              backgroundColor: '#f3f4f6',
              border: '1px solid #e5e7eb',
              borderRadius: '6px',
              width: '36px',
              height: '36px',
              padding: '0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6b7280',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              flexShrink: 0
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#e5e7eb';
              e.target.style.color = '#374151';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#f3f4f6';
              e.target.style.color = '#6b7280';
            }}
          >
            {isSidebarOpen ? <Menu size={18} /> : <X size={18} />}
          </button>
        </div>

        {/* Sidebar Navigation - Scrollable */}
        <nav
          style={{
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden',
            padding: '0.75rem 0',
            scrollBehavior: 'smooth'
          }}
          className="scrollable-nav"
        >
          <ul
            className="list-unstyled"
            style={{
              margin: '0',
              padding: '0'
            }}
          >
            {menuItems.map((item) => (
              <li key={item.path} style={{ margin: 0, padding: 0 }}>
                <Link
                  to={item.path}
                  className={`d-flex align-items-center text-decoration-none`}
                  style={{
                    padding: isSidebarOpen ? '0.875rem 1.25rem' : '0.875rem 0.75rem',
                    margin: '0.25rem 0.5rem',
                    borderRadius: '8px',
                    gap: '0.875rem',
                    color: location.pathname === item.path ? '#4f46e5' : '#6b7280',
                    backgroundColor:
                      location.pathname === item.path ? '#eef2ff' : 'transparent',
                    fontWeight: location.pathname === item.path ? '600' : '500',
                    fontSize: '14px',
                    transition: 'all 0.2s ease',
                    borderLeft:
                      location.pathname === item.path
                        ? '3px solid #4f46e5'
                        : '3px solid transparent',
                    paddingLeft: isSidebarOpen ? 'calc(1.25rem - 3px)' : 'calc(0.75rem - 3px)',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseEnter={(e) => {
                    if (location.pathname !== item.path) {
                      e.currentTarget.style.backgroundColor = '#f3f4f6';
                      e.currentTarget.style.color = '#374151';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (location.pathname !== item.path) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#6b7280';
                    }
                  }}
                >
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '20px',
                      height: '20px',
                      flexShrink: 0
                    }}
                  >
                    {item.icon}
                  </span>
                  {isSidebarOpen && (
                    <span
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {item.label}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Footer - Fixed */}
        <div
          style={{
            padding: '1rem 0.75rem',
            borderTop: '1px solid #e5e7eb',
            flexShrink: 0,
            backgroundColor: '#ffffff'
          }}
        >
          <button
            className="btn w-100 d-flex align-items-center justify-content-center"
            onClick={handleLogout}
            style={{
              backgroundColor: isSidebarOpen ? '#fef2f2' : 'transparent',
              color: '#dc2626',
              border: isSidebarOpen ? '1px solid #fecaca' : 'none',
              borderRadius: '8px',
              padding: isSidebarOpen ? '0.625rem 0.875rem' : '0.625rem',
              fontSize: '14px',
              fontWeight: '600',
              gap: isSidebarOpen ? '0.5rem' : '0',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#fee2e2';
              e.target.style.borderColor = '#fca5a5';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = isSidebarOpen ? '#fef2f2' : 'transparent';
              e.target.style.borderColor = isSidebarOpen ? '#fecaca' : 'none';
            }}
          >
            <LogOut size={18} />
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div
        className="d-flex flex-column flex-grow-1"
        style={{
          overflow: 'hidden'
        }}
      >
        <main
          className="flex-grow-1"
          style={{
            overflowY: 'auto',
            overflowX: 'hidden',
            padding: '2rem',
            backgroundColor: '#f5f7fa'
          }}
        >
          <div className="container-fluid">
            {children}
          </div>
        </main>
      </div>

      {/* Scrollbar Styling */}
      <style>{`
        .scrollable-nav::-webkit-scrollbar {
          width: 6px;
        }
        
        .scrollable-nav::-webkit-scrollbar-track {
          background: #f3f4f6;
          border-radius: 10px;
        }
        
        .scrollable-nav::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 10px;
          transition: background 0.2s ease;
        }
        
        .scrollable-nav::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }

        /* Firefox scrollbar */
        .scrollable-nav {
          scrollbar-width: thin;
          scrollbar-color: #d1d5db #f3f4f6;
        }

        /* Responsive Design */
        @media (max-width: 991px) {
          aside {
            width: 80px !important;
          }
        }

        @media (max-width: 767px) {
          aside {
            position: fixed;
            left: 0;
            top: 0;
            height: 100vh;
            width: 80px;
            z-index: 1050;
          }

          main {
            margin-left: 80px;
          }
        }

        @media (max-width: 575px) {
          aside {
            width: 70px;
          }

          main {
            margin-left: 70px;
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Sidebar;