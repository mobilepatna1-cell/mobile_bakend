import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, Loader } from 'lucide-react';
import api from '../../services/api';
import { showToast } from '../../utils/toastNotification';
import { swal } from '../../utils/sweetAlert';

const EMPTY_FORM = {
    productId: '',
    badge: '',
    headline: '',
    sub: '',
    tag: '',
    accent: '#f97316',
    cta: 'Shop Now',
    ctaLink: '/shop',
    status: 'active',
    order: 0,
};

function HeroSectionManagement() {
    const [heroSections, setHeroSections] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [searchProducts, setSearchProducts] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [formData, setFormData] = useState(EMPTY_FORM);

    useEffect(() => { fetchHeroSections(); }, [currentPage]);
    useEffect(() => {
        const timer = setTimeout(fetchProducts, searchProducts ? 500 : 0);
        return () => clearTimeout(timer);
    }, [searchProducts]);

    /* ── API calls ─────────────────────────────────────────── */

    const fetchHeroSections = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('accessToken');
            const res = await axios.get(
                api(`hero/admin/all?page=${currentPage}&limit=10`),
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setHeroSections(res.data.data);
            setTotalPages(res.data.totalPages);
        } catch (err) {
            showToast.error(err.response?.data?.message || 'Failed to load hero sections');
        } finally {
            setLoading(false);
        }
    };

    const fetchProducts = async () => {
        try {
            const res = await axios.get(
                api(`hero/products/dropdown${searchProducts ? `?search=${searchProducts}` : ''}`)
            );
            setProducts(res.data);
        } catch {
            showToast.error('Failed to load products');
        }
    };

    /* ── Modal helpers ─────────────────────────────────────── */

    const handleOpenModal = (hero = null) => {
        setEditingId(hero?._id || null);
        setFormData(
            hero
                ? {
                    productId: hero.productId?._id || '',
                    badge: hero.badge,
                    headline: hero.headline,
                    sub: hero.sub,
                    tag: hero.tag || '',
                    accent: hero.accent,
                    cta: hero.cta,
                    ctaLink: hero.ctaLink,
                    status: hero.status,
                    order: hero.order,
                }
                : EMPTY_FORM
        );
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingId(null);
        setFormData(EMPTY_FORM);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    /* ── CRUD ──────────────────────────────────────────────── */

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.productId || !formData.badge || !formData.headline || !formData.sub) {
            showToast.error('Please fill all required fields');
            return;
        }
        swal.loading('Processing...', '');
        try {
            const token = localStorage.getItem('accessToken');
            if (editingId) {
                await axios.put(
                    api(`hero/admin/${editingId}`),
                    formData,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                swal.close();
                await swal.success({ title: 'Updated!', text: 'Hero section updated successfully.' });
                showToast.success('Hero section updated!');
            } else {
                await axios.post(
                    api(`hero/admin/create`),
                    formData,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                swal.close();
                await swal.success({ title: 'Created!', text: 'Hero section created successfully.' });
                showToast.success('Hero section created!');
            }
            handleCloseModal();
            fetchHeroSections();
        } catch (err) {
            swal.close();
            const msg = err.response?.data?.message || 'Failed to save hero section';
            showToast.error(msg);
            await swal.error({ title: 'Error!', text: msg });
        }
    };

    const handleDelete = async (id, badge) => {
        const result = await swal.confirmDelete(`hero section "${badge}"`);
        if (result.isConfirmed) {
            swal.loading('Deleting...', '');
            try {
                const token = localStorage.getItem('accessToken');
                await axios.delete(
                    api(`hero/admin/${id}`),
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                swal.close();
                await swal.success({ title: 'Deleted!', text: 'Hero section deleted successfully.' });
                showToast.success('Hero section deleted!');
                fetchHeroSections();
            } catch (err) {
                swal.close();
                showToast.error(err.response?.data?.message || 'Failed to delete');
                await swal.error({ title: 'Error!', text: err.response?.data?.message || 'Failed to delete.' });
            }
        }
    };

    const formatDate = (date) =>
        new Date(date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

    /* ── Render ────────────────────────────────────────────── */

    return (
        <>
            <style>{`
                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { to { transform: rotate(360deg); } }
                .hero-row:hover { background-color: #f8f9ff; }
                .hero-row { transition: background-color .15s ease; }
                .hero-image { width: 64px; height: 64px; object-fit: contain; border-radius: 0.5rem; }
                .color-preview { min-width: 80px; }
            `}</style>

            <div className="bg-light min-vh-100 py-5">
                <div className="container-lg">

                    {/* ── Header ── */}
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h1 className="display-5 fw-bold text-dark mb-1">🎯 Hero Section Ads</h1>
                            <p className="text-muted fs-6 mb-0">Manage featured products on homepage</p>
                        </div>
                        <button
                            className="btn btn-primary d-flex align-items-center gap-2"
                            onClick={() => handleOpenModal()}
                        >
                            <Plus size={18} /> Add Hero Section
                        </button>
                    </div>

                    {/* ── List ── */}
                    <div className="card border-0 shadow-sm overflow-hidden">

                        {/* Column headers */}
                        {!loading && heroSections.length > 0 && (
                            <div className="d-none d-md-flex align-items-center px-4 py-2 border-bottom bg-light">
                                <div style={{ width: '72px' }} className="me-3" />
                                <div className="flex-grow-1 row gx-3 small fw-semibold text-muted text-uppercase">
                                    <div className="col-md-3">Product</div>
                                    <div className="col-md-3">Headline / Sub</div>
                                    <div className="col-md-2">Badge</div>
                                    <div className="col-md-1 text-center">Order</div>
                                    <div className="col-md-1 text-center">Status</div>
                                    <div className="col-md-2 text-end">Actions</div>
                                </div>
                            </div>
                        )}

                        {/* Loading */}
                        {loading ? (
                            <div className="text-center py-5">
                                <Loader size={42} className="text-primary mb-3 spin" />
                                <p className="text-muted mb-0">Loading hero sections...</p>
                            </div>

                            /* Empty */
                        ) : heroSections.length === 0 ? (
                            <div className="text-center py-5">
                                <div className="display-1 mb-3">🎬</div>
                                <h5 className="fw-bold text-dark mb-1">No Hero Sections</h5>
                                <p className="text-muted mb-4">Create your first hero section ad</p>
                                <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                                    Create Hero Section
                                </button>
                            </div>

                            /* Rows */
                        ) : (
                            <ul className="list-unstyled mb-0">
                                {heroSections.map((hero, idx) => (
                                    <li
                                        key={hero._id}
                                        className={`hero-row d-flex align-items-center px-4 py-3 ${idx !== heroSections.length - 1 ? 'border-bottom' : ''}`}
                                    >
                                        {/* Thumbnail */}
                                        <div className="me-3 flex-shrink-0">
                                            {hero.productId?.image1 ? (
                                                <img
                                                    src={hero.productId.image1}
                                                    alt={hero.productId.title}
                                                    className="hero-image bg-white border p-1"
                                                />
                                            ) : (
                                                <div className="d-flex align-items-center justify-content-center bg-secondary bg-opacity-10 rounded hero-image text-muted">
                                                    🖼️
                                                </div>
                                            )}
                                        </div>

                                        {/* Info */}
                                        <div className="flex-grow-1 row gx-3 align-items-center">

                                            {/* Product */}
                                            <div className="col-12 col-md-3 mb-1 mb-md-0">
                                                <div className="fw-semibold text-dark lh-sm text-truncate" title={hero.productId?.title}>
                                                    {hero.productId?.title || '—'}
                                                </div>
                                                <span className="badge bg-info bg-opacity-75 mt-1 fs-8">
                                                    {hero.productId?.category}
                                                </span>
                                            </div>

                                            {/* Headline / Sub */}
                                            <div className="col-12 col-md-3 mb-1 mb-md-0">
                                                <div className="fw-semibold small text-dark lh-sm text-truncate" title={hero.headline}>
                                                    {hero.headline}
                                                </div>
                                                <div className="text-muted small text-truncate" title={hero.sub}>
                                                    {hero.sub}
                                                </div>
                                            </div>

                                            {/* Badge pill */}
                                            <div className="col-12 col-md-2 mb-1 mb-md-0">
                                                <span
                                                    className="badge rounded-pill small"
                                                    style={{ backgroundColor: hero.accent, color: '#fff' }}
                                                >
                                                    {hero.badge}
                                                </span>
                                                {hero.tag && (
                                                    <span className="badge bg-warning text-dark ms-1 small">{hero.tag}</span>
                                                )}
                                            </div>

                                            {/* Order */}
                                            <div className="col-6 col-md-1 text-md-center mb-1 mb-md-0">
                                                <span className="badge bg-secondary bg-opacity-25 text-dark fw-bold">
                                                    #{hero.order}
                                                </span>
                                            </div>

                                            {/* Status */}
                                            <div className="col-6 col-md-1 text-md-center mb-2 mb-md-0">
                                                <span className={`badge ${hero.status === 'active' ? 'bg-success' : 'bg-warning text-dark'}`}>
                                                    {hero.status}
                                                </span>
                                            </div>

                                            {/* Actions */}
                                            <div className="col-12 col-md-2 d-flex gap-2 justify-content-md-end">
                                                <div className='d-flex row gap-2'>
                                                    <button
                                                        className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1 px-2 py-1"
                                                        onClick={() => handleOpenModal(hero)}
                                                    >
                                                        <Edit2 size={12} /> Edit
                                                    </button>

                                                    <button
                                                        className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1 px-2 py-1"
                                                        onClick={() => handleDelete(hero._id, hero.badge)}
                                                    >
                                                        <Trash2 size={12} /> Delete
                                                    </button>
                                                </div>
                                            </div>

                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* ── Pagination ── */}
                    {!loading && totalPages > 1 && (
                        <div className="d-flex justify-content-center align-items-center gap-1 mt-4">
                            <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                            >
                                ← Prev
                            </button>
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button
                                    key={i}
                                    className={`btn btn-sm ${currentPage === i + 1 ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setCurrentPage(i + 1)}
                                >
                                    {i + 1}
                                </button>
                            ))}
                            <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                            >
                                Next →
                            </button>
                        </div>
                    )}

                </div>
            </div>

            {/* ═══════════════════════════════════════════════════════
                Bootstrap Modal
            ════════════════════════════════════════════════════════ */}
            {showModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    role="dialog"
                    aria-hidden="true"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                    onClick={handleCloseModal}
                >
                    <div
                        className="modal-dialog modal-lg modal-dialog-centered"
                        role="document"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-content border-0 shadow-lg">

                            {/* Modal Header */}
                            <div className="modal-header border-bottom bg-light">
                                <h5 className="modal-title fw-bold">
                                    {editingId ? '✏️ Edit Hero Section' : '➕ Create Hero Section'}
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    onClick={handleCloseModal}
                                />
                            </div>

                            {/* Modal Body */}
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">

                                    {/* Product Selection */}
                                    <div className="mb-4 p-3 border rounded-3 bg-light">
                                        <label className="form-label fw-bold mb-2">
                                            Select Product <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control form-control-sm mb-2"
                                            placeholder="🔍 Search products..."
                                            value={searchProducts}
                                            onChange={(e) => setSearchProducts(e.target.value)}
                                        />
                                        <select
                                            className="form-select"
                                            name="productId"
                                            value={formData.productId}
                                            onChange={handleInputChange}
                                            required
                                        >
                                            <option value="">— Select a product —</option>
                                            {products.map((p) => (
                                                <option key={p._id} value={p._id}>
                                                    {p.title} — ₹{p.price} (SKU: {p.sku})
                                                </option>
                                            ))}
                                        </select>
                                        <div className="form-text">This product image will appear in the hero banner.</div>
                                    </div>

                                    {/* Badge + Tag */}
                                    <div className="row g-3 mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">
                                                Badge <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="badge"
                                                placeholder="e.g., Just Launched"
                                                value={formData.badge}
                                                onChange={handleInputChange}
                                                required
                                            />
                                            <div className="form-text">Short label shown on the banner</div>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">
                                                Tag <span className="text-muted small">(optional)</span>
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="tag"
                                                placeholder="e.g., Up to ₹15,000 OFF"
                                                value={formData.tag}
                                                onChange={handleInputChange}
                                            />
                                            <div className="form-text">Promotional or offer tag</div>
                                        </div>
                                    </div>

                                    {/* Headline */}
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Headline <span className="text-danger">*</span>
                                        </label>
                                        <textarea
                                            className="form-control"
                                            name="headline"
                                            placeholder="e.g., iPhone 15 Pro Max&#10;Titanium Series"
                                            value={formData.headline}
                                            onChange={handleInputChange}
                                            rows={3}
                                            required
                                        />
                                        <div className="form-text">Main heading — use \n for line breaks</div>
                                    </div>

                                    {/* Sub Heading */}
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Sub Heading <span className="text-danger">*</span>
                                        </label>
                                        <textarea
                                            className="form-control"
                                            name="sub"
                                            placeholder="e.g., A17 Pro chip, 5× telephoto, USB 3 speeds."
                                            value={formData.sub}
                                            onChange={handleInputChange}
                                            rows={2}
                                            required
                                        />
                                        <div className="form-text">Description or tagline below the headline</div>
                                    </div>

                                    {/* Accent Color */}
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Accent Color</label>
                                        <div className="input-group">
                                            <input
                                                type="color"
                                                className="form-control form-control-color"
                                                name="accent"
                                                value={formData.accent}
                                                onChange={handleInputChange}
                                                title="Choose color"
                                                style={{ maxWidth: '60px' }}
                                            />
                                            <input
                                                type="text"
                                                className="form-control font-monospace"
                                                name="accent"
                                                placeholder="#f97316"
                                                value={formData.accent}
                                                onChange={handleInputChange}
                                            />
                                            <span
                                                className="input-group-text color-preview small fw-semibold"
                                                style={{ backgroundColor: formData.accent, color: '#fff' }}
                                            >
                                                Preview
                                            </span>
                                        </div>
                                    </div>

                                    {/* CTA */}
                                    <div className="row g-3 mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">CTA Button Text</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="cta"
                                                placeholder="Shop Now"
                                                value={formData.cta}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">CTA Link</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="ctaLink"
                                                placeholder="/shop"
                                                value={formData.ctaLink}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>

                                    {/* Status + Order */}
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Status</label>
                                            <select
                                                className="form-select"
                                                name="status"
                                                value={formData.status}
                                                onChange={handleInputChange}
                                            >
                                                <option value="active">✅ Active</option>
                                                <option value="inactive">⏸️ Inactive</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Display Order</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                name="order"
                                                value={formData.order}
                                                onChange={handleInputChange}
                                                min={0}
                                            />
                                            <div className="form-text">Lower number = appears first</div>
                                        </div>
                                    </div>

                                </div>

                                {/* Modal Footer */}
                                <div className="modal-footer border-top bg-light">
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={handleCloseModal}
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary px-4">
                                        {editingId ? '💾 Update' : '🚀 Create'} Hero Section
                                    </button>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default HeroSectionManagement;