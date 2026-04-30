import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Search, Plus, Edit2, Trash2, Loader, Eye, SlidersHorizontal } from 'lucide-react';
import EditProductModal from '../components/EditProductModal';
import ProductDetailModal from '../components/ProductDetailModal';
import { showToast } from '../../utils/toastNotification';
import { swal } from '../../utils/sweetAlert';

function ProductManagement() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [statusFilter, setStatusFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [editingProductId, setEditingProductId] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [viewingProductId, setViewingProductId] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(api('products/'));
      if (res.data?.data) setProducts(res.data.data);
      else showToast.info('No products found');
    } catch (err) {
      showToast.error(err.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  useEffect(() => {
    let result = [...products];
    if (searchQuery.trim()) {
      result = result.filter((p) =>
        p.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (statusFilter !== 'all') result = result.filter((p) => p.status === statusFilter);
    if (stockFilter === 'in-stock') result = result.filter((p) => p.stock > 0);
    else if (stockFilter === 'low-stock') result = result.filter((p) => p.stock > 0 && p.stock < 10);
    else if (stockFilter === 'out-of-stock') result = result.filter((p) => p.stock === 0);

    if (sortBy === 'title') result.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'stock') result.sort((a, b) => a.stock - b.stock);
    else if (sortBy === 'newest') result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    setFilteredProducts(result);
  }, [searchQuery, products, sortBy, statusFilter, stockFilter]);

  const handleDelete = async (productId) => {
    const result = await swal.confirmDelete('this product');
    if (result.isConfirmed) {
      swal.loading('Deleting product...', '');
      try {
        const token = localStorage.getItem('accessToken');
        await axios.delete(api(`products/${productId}`), {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProducts(products.filter((p) => p._id !== productId));
        swal.close();
        await swal.success({ title: 'Deleted!', text: 'Product deleted successfully.' });
        showToast.success('Product deleted successfully!');
      } catch (err) {
        swal.close();
        showToast.error(err.response?.data?.message || 'Failed to delete product');
        await swal.error({ title: 'Error!', text: err.response?.data?.message || 'Failed to delete.' });
      }
    }
  };

  /* ── Helpers ── */
  const getStockBadge = (stock) => {
    if (stock === 0) return { label: 'Out of Stock', cls: 'bg-danger' };
    if (stock < 10) return { label: 'Low Stock', cls: 'bg-warning text-dark' };
    return { label: 'In Stock', cls: 'bg-success' };
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(price);

  const calcDiscount = (mrp, price) =>
    mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

  const totalValue = filteredProducts.reduce((s, p) => s + p.price * p.stock, 0);
  const lowStockCount = filteredProducts.filter((p) => p.stock > 0 && p.stock < 10).length;
  const outOfStockCount = filteredProducts.filter((p) => p.stock === 0).length;

  return (
    <>
      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .product-row { transition: background-color .15s ease; cursor: default; }
        .product-row:hover { background-color: #f5f7ff; }
        .thumb-wrap {
          width: 80px; height: 80px; border-radius: 8px; overflow: hidden;
          background: #f1f3f9; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
        }
        .thumb-wrap img { width: 100%; height: 100%; object-fit: cover; }
      `}</style>

      <div className="bg-light min-vh-100 py-4">
        <div className="container-lg">

          {/* ── Header ── */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="h3 fw-bold text-dark mb-0">📦 Product Management</h1>
              <p className="text-muted small mb-0 mt-1">Manage and organize your product catalog</p>
            </div>
            <button
              className="btn btn-primary d-flex align-items-center gap-2 fw-semibold"
              onClick={() => navigate('/admin/add-product')}
            >
              <Plus size={17} /> Add Product
            </button>
          </div>

          {/* ── Stats ── */}
          {!loading && products.length > 0 && (
            <div className="row g-3 mb-4">
              {[
                { label: 'Total Products', value: filteredProducts.length, color: 'primary', icon: '📦' },
                { label: 'Inventory Value', value: `₹${Math.round(totalValue / 100000)}L+`, color: 'success', icon: '💰' },
                { label: 'Low Stock', value: lowStockCount, color: 'warning', icon: '⚠️' },
                { label: 'Out of Stock', value: outOfStockCount, color: 'danger', icon: '🚫' },
              ].map(({ label, value, color, icon }) => (
                <div key={label} className="col-6 col-md-3">
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body d-flex align-items-center gap-3 py-3">
                      <div
                        className={`bg-${color} bg-opacity-10 rounded-3 d-flex align-items-center justify-content-center flex-shrink-0`}
                        style={{ width: 44, height: 44, fontSize: 20 }}
                      >
                        {icon}
                      </div>
                      <div>
                        <div className={`fs-5 fw-bold text-${color} lh-1`}>{value}</div>
                        <div className="text-muted" style={{ fontSize: 12 }}>{label}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── Search + Filter Bar ── */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-3">
              <div className="d-flex gap-2 flex-wrap align-items-center">

                {/* Search */}
                <div className="position-relative flex-grow-1" style={{ minWidth: 220 }}>
                  <Search
                    size={15}
                    className="position-absolute top-50 translate-middle-y text-muted"
                    style={{ left: 12 }}
                  />
                  <input
                    type="text"
                    className="form-control form-control-sm ps-4"
                    placeholder="Search title, SKU, brand..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Sort */}
                <select
                  className="form-select form-select-sm"
                  style={{ width: 170 }}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="title">Sort: Name A–Z</option>
                  <option value="newest">Sort: Newest</option>
                  <option value="price-high">Price: High → Low</option>
                  <option value="price-low">Price: Low → High</option>
                  <option value="stock">Stock: Low → High</option>
                </select>

                {/* Toggle extra filters */}
                <button
                  className={`btn btn-sm d-flex align-items-center gap-1 ${showFilters ? 'btn-primary' : 'btn-outline-secondary'}`}
                  onClick={() => setShowFilters((v) => !v)}
                >
                  <SlidersHorizontal size={14} /> Filters
                  {(statusFilter !== 'all' || stockFilter !== 'all') && (
                    <span className="badge bg-danger ms-1" style={{ fontSize: 10 }}>!</span>
                  )}
                </button>

                {/* Result count */}
                <span className="text-muted small ms-auto d-none d-md-inline">
                  Showing <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''}
                </span>
              </div>

              {/* Collapsible extra filters */}
              {showFilters && (
                <div className="d-flex gap-2 flex-wrap mt-2 pt-2 border-top">
                  <select
                    className="form-select form-select-sm"
                    style={{ width: 160 }}
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="archived">Archived</option>
                  </select>

                  <select
                    className="form-select form-select-sm"
                    style={{ width: 180 }}
                    value={stockFilter}
                    onChange={(e) => setStockFilter(e.target.value)}
                  >
                    <option value="all">All Stock Levels</option>
                    <option value="in-stock">In Stock</option>
                    <option value="low-stock">Low Stock (&lt;10)</option>
                    <option value="out-of-stock">Out of Stock</option>
                  </select>

                  {(statusFilter !== 'all' || stockFilter !== 'all') && (
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => { setStatusFilter('all'); setStockFilter('all'); }}
                    >
                      Clear Filters
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ── Product List ── */}
          <div className="card border-0 shadow-sm overflow-hidden">

            {/* Column Header */}
            {!loading && filteredProducts.length > 0 && (
              <div
                className="d-none d-lg-flex align-items-center px-4 py-2 border-bottom"
                style={{ backgroundColor: '#f8f9fa' }}
              >
                <div style={{ width: 80 }} className="me-3 flex-shrink-0" />
                <div className="flex-grow-1 row gx-2 small fw-semibold text-muted text-uppercase">
                  <div className="col-lg-3">Product</div>
                  <div className="col-lg-2">Brand / SKU</div>
                  <div className="col-lg-1">Category</div>
                  <div className="col-lg-2">Price</div>
                  <div className="col-lg-2">Stock</div>
                  <div className="col-lg-2 text-end">Actions</div>
                </div>
              </div>
            )}

            {/* Loading */}
            {loading ? (
              <div className="text-center py-5">
                <Loader size={38} className="text-primary spin mb-3" />
                <p className="text-muted small mb-0">Loading products...</p>
              </div>

              /* Empty */
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-5">
                <div className="display-1 mb-3">📭</div>
                <h6 className="fw-bold text-dark mb-1">No Products Found</h6>
                <p className="text-muted small mb-4">
                  {searchQuery || statusFilter !== 'all' || stockFilter !== 'all'
                    ? 'Try adjusting your filters or search terms'
                    : 'Start by adding your first product'}
                </p>
                {!searchQuery && statusFilter === 'all' && stockFilter === 'all' && (
                  <button
                    className="btn btn-primary btn-sm d-inline-flex align-items-center gap-2"
                    onClick={() => navigate('/admin/add-product')}
                  >
                    <Plus size={15} /> Add First Product
                  </button>
                )}
              </div>

              /* Rows */
            ) : (
              <ul className="list-unstyled mb-0">
                {filteredProducts.map((product, idx) => {
                  const stock = getStockBadge(product.stock);
                  const discount = calcDiscount(product.mrp, product.price);

                  return (
                    <li
                      key={product._id}
                      className={`product-row d-flex align-items-center px-3 px-md-4 py-3 ${idx !== filteredProducts.length - 1 ? 'border-bottom' : ''}`}
                    >
                      {/* Thumbnail */}
                      <div className="thumb-wrap me-3">
                        {product.image1 ? (
                          <img
                            src={product.image1}
                            alt={product.title}
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = '<span style="font-size:28px">📦</span>';
                            }}
                          />
                        ) : (
                          <span style={{ fontSize: 28 }}>📦</span>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-grow-1 row gx-2 align-items-center">

                        {/* Product name + badges */}
                        <div className="col-12 col-lg-3 mb-2 mb-lg-0">
                          <div
                            className="fw-semibold text-dark lh-sm"
                            style={{
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              fontSize: 13,
                            }}
                          >
                            {product.title}
                          </div>
                          <div className="d-flex gap-1 mt-1 flex-wrap">
                            <span className={`badge ${product.status === 'active' ? 'bg-success' : product.status === 'inactive' ? 'bg-secondary' : 'bg-danger'}`}
                              style={{ fontSize: 10 }}>
                              {product.status}
                            </span>
                            {discount > 0 && (
                              <span className="badge bg-danger bg-opacity-75" style={{ fontSize: 10 }}>
                                -{discount}%
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Brand / SKU */}
                        <div className="col-6 col-lg-2 mb-2 mb-lg-0">
                          <div className="fw-semibold small text-dark">{product.brand || '—'}</div>
                          <code
                            className="text-danger bg-danger bg-opacity-10 px-1 rounded"
                            style={{ fontSize: 10 }}
                          >
                            {product.sku}
                          </code>
                        </div>

                        {/* Category */}
                        <div className="col-6 col-lg-1 mb-2 mb-lg-0">
                          <span className="badge bg-primary bg-opacity-10 text-primary" style={{ fontSize: 10 }}>
                            {product.category}
                          </span>
                        </div>

                        {/* Price */}
                        <div className="col-6 col-lg-2 mb-2 mb-lg-0">
                          <div className="fw-bold text-primary" style={{ fontSize: 14 }}>
                            {formatPrice(product.price)}
                          </div>
                          {product.mrp && product.mrp > product.price && (
                            <div className="text-muted text-decoration-line-through" style={{ fontSize: 11 }}>
                              {formatPrice(product.mrp)}
                            </div>
                          )}
                        </div>

                        {/* Stock */}
                        <div className="col-6 col-lg-2 mb-2 mb-lg-0">
                          <span className={`badge ${stock.cls}`} style={{ fontSize: 10 }}>
                            {stock.label}
                          </span>
                          <div className="text-muted mt-1" style={{ fontSize: 11 }}>
                            {product.stock} units
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="col-12 col-lg-2 d-flex gap-1 justify-content-lg-end mt-1 mt-lg-0">
                          <button
                            className="btn btn-sm btn-outline-info d-inline-flex align-items-center gap-1"
                            title="View Details"
                            onClick={() => { setViewingProductId(product._id); setShowDetailModal(true); }}
                          >
                            <Eye size={13} />
                            <span className="d-none d-xl-inline">View</span>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1"
                            title="Edit"
                            onClick={() => { setEditingProductId(product._id); setShowEditModal(true); }}
                          >
                            <Edit2 size={13} />
                            <span className="d-none d-xl-inline">Edit</span>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                            title="Delete"
                            onClick={() => handleDelete(product._id)}
                          >
                            <Trash2 size={13} />
                            <span className="d-none d-xl-inline">Del</span>
                          </button>
                        </div>

                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Footer count */}
            {!loading && filteredProducts.length > 0 && (
              <div className="px-4 py-2 border-top bg-light d-flex justify-content-between align-items-center">
                <span className="text-muted small">
                  {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} listed
                </span>
                <span className="text-muted small">
                  Total value: <strong className="text-success">{formatPrice(totalValue)}</strong>
                </span>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Modals */}
      {showEditModal && editingProductId && (
        <EditProductModal
          productId={editingProductId}
          onClose={() => { setShowEditModal(false); setEditingProductId(null); }}
          onSuccess={() => fetchProducts()}
        />
      )}
      {showDetailModal && viewingProductId && (
        <ProductDetailModal
          productId={viewingProductId}
          onClose={() => { setShowDetailModal(false); setViewingProductId(null); }}
        />
      )}
    </>
  );
}

export default ProductManagement;