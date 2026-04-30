import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Loader, Package, DollarSign, Barcode, Tag, FileText } from 'lucide-react';
import api from '../../services/api';
import './ProductDetailModal.css';

function ProductDetailModal({ productId, onClose }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('basic');

  useEffect(() => {
    fetchProductDetail();
  }, [productId]);

  const fetchProductDetail = async () => {
    setLoading(true);
    try {
      const res = await axios.get(api(`products/${productId}`));
      if (res.data && res.data.product) {
        setProduct(res.data.product);
      }
    } catch (err) {
      console.error('Failed to load product details:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const calculateDiscount = (mrp, price) => {
    if (!mrp || mrp === 0) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  };

  const formatWarranty = (warranty) => {
    if (!warranty) return null;
    if (typeof warranty === 'string') return warranty;
    if (typeof warranty === 'object') {
      const { durationMonths, provider } = warranty;
      if (durationMonths && provider) {
        return `${durationMonths} months by ${provider}`;
      }
      return JSON.stringify(warranty);
    }
    return warranty;
  };

  if (loading) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content-detail" onClick={(e) => e.stopPropagation()}>
          <div className="d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
            <div className="text-center">
              <Loader size={48} className="mb-3 spinner" />
              <p className="text-muted">Loading product details...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content-detail" onClick={(e) => e.stopPropagation()}>
          <div className="d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
            <p className="text-muted">Product not found</p>
          </div>
        </div>
      </div>
    );
  }

  const discount = calculateDiscount(product.mrp, product.price);
  const stockStatus = product.stock === 0 ? 'Out of Stock' : product.stock < 10 ? 'Low Stock' : 'In Stock';
  const stockColor = product.stock === 0 ? 'danger' : product.stock < 10 ? 'warning' : 'success';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-detail" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header-detail">
          <h3 className="modal-title-detail">{product.title}</h3>
          <button className="btn-close" onClick={onClose}></button>
        </div>

        {/* Modal Body */}
        <div className="modal-body-detail">
          {/* Image and Quick Info */}
          <div className="row mb-4">
            <div className="col-md-4">
              <div className="product-image-container">
                {product.image1 ? (
                  <img
                    src={product.image1}
                    alt={product.title}
                    className="product-detail-image"
                  />
                ) : (
                  <div className="no-image-placeholder">
                    <Package size={48} />
                    <p>No Image</p>
                  </div>
                )}
              </div>

              {/* Quick Stats */}
              <div className="quick-stats mt-3">
                <div className="stat-item">
                  <span className="stat-label">Stock Status</span>
                  <span className={`badge bg-${stockColor} w-100 text-center mt-1`}>
                    {stockStatus} ({product.stock} units)
                  </span>
                </div>
                <div className="stat-item mt-2">
                  <span className="stat-label">Status</span>
                  <span className="badge bg-info w-100 text-center mt-1">{product.status?.toUpperCase()}</span>
                </div>
              </div>
            </div>

            <div className="col-md-8">
              {/* Pricing Info */}
              <div className="pricing-section">
                <div className="price-display">
                  <div className="current-price">
                    <span className="label">Selling Price</span>
                    <span className="price">{formatPrice(product.price)}</span>
                  </div>
                  {product.mrp && product.mrp > product.price && (
                    <>
                      <div className="mrp-price">
                        <span className="label">MRP</span>
                        <span className="price text-decoration-line-through text-muted">
                          {formatPrice(product.mrp)}
                        </span>
                      </div>
                      <div className="discount-badge">
                        <span className="badge bg-danger fs-6">{discount}% OFF</span>
                      </div>
                    </>
                  )}
                </div>

                {/* Business Info */}
                <div className="business-info">
                  <div className="info-row">
                    <span className="info-label">SKU</span>
                    <code className="info-value">{product.sku}</code>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Category</span>
                    <span className="info-value">{product.category}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Brand</span>
                    <span className="info-value">{product.brand || 'N/A'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Condition</span>
                    <span className="badge bg-light text-dark">{product.condition?.toUpperCase()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="tabs-section">
            <div className="tab-buttons">
              <button
                className={`tab-btn ${activeTab === 'basic' ? 'active' : ''}`}
                onClick={() => setActiveTab('basic')}
              >
                Basic Info
              </button>
              <button
                className={`tab-btn ${activeTab === 'advanced' ? 'active' : ''}`}
                onClick={() => setActiveTab('advanced')}
              >
                Advanced Details
              </button>
              <button
                className={`tab-btn ${activeTab === 'images' ? 'active' : ''}`}
                onClick={() => setActiveTab('images')}
              >
                Images
              </button>
            </div>

            {/* Basic Info Tab */}
            {activeTab === 'basic' && (
              <div className="tab-content">
                {product.description && (
                  <div className="content-section">
                    <h5 className="section-title">Description</h5>
                    <p className="description-text">{product.description}</p>
                  </div>
                )}

                {product.highlights && product.highlights.length > 0 && (
                  <div className="content-section">
                    <h5 className="section-title">Highlights</h5>
                    <ul className="highlights-list">
                      {product.highlights.map((highlight, idx) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {product.warranty && (
                  <div className="content-section">
                    <h5 className="section-title">Warranty</h5>
                    <p className="info-text">{formatWarranty(product.warranty)}</p>
                  </div>
                )}
              </div>
            )}

            {/* Advanced Details Tab */}
            {activeTab === 'advanced' && (
              <div className="tab-content">
                {/* Dimensions */}
                {product.dimensions && Object.values(product.dimensions).some((v) => v) && (
                  <div className="content-section">
                    <h5 className="section-title">Dimensions</h5>
                    <div className="details-grid">
                      {product.dimensions.length && (
                        <div className="detail-item">
                          <span className="detail-label">Length</span>
                          <span className="detail-value">{product.dimensions.length}</span>
                        </div>
                      )}
                      {product.dimensions.width && (
                        <div className="detail-item">
                          <span className="detail-label">Width</span>
                          <span className="detail-value">{product.dimensions.width}</span>
                        </div>
                      )}
                      {product.dimensions.height && (
                        <div className="detail-item">
                          <span className="detail-label">Height</span>
                          <span className="detail-value">{product.dimensions.height}</span>
                        </div>
                      )}
                      {product.dimensions.unit && (
                        <div className="detail-item">
                          <span className="detail-label">Unit</span>
                          <span className="detail-value">{product.dimensions.unit}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Weight */}
                {product.weight && (
                  <div className="content-section">
                    <h5 className="section-title">Weight</h5>
                    <p className="info-text">{product.weight} kg</p>
                  </div>
                )}

                {/* Attributes */}
                {product.attributes && Object.keys(product.attributes).length > 0 && (
                  <div className="content-section">
                    <h5 className="section-title">Attributes</h5>
                    <div className="attributes-grid">
                      {Object.entries(product.attributes).map(([key, value]) => (
                        <div key={key} className="attribute-item">
                          <span className="attribute-label">{key}</span>
                          <span className="attribute-value">
                            {typeof value === 'object' && value.value !== undefined
                              ? `${value.value} ${value.unit || ''}`
                              : value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Specifications */}
                {product.specifications && product.specifications.length > 0 && (
                  <div className="content-section">
                    <h5 className="section-title">Specifications</h5>
                    <div className="specs-table">
                      {product.specifications.map((spec, idx) => (
                        <div key={idx} className="spec-row">
                          <span className="spec-label">{spec.label}</span>
                          <span className="spec-value">
                            {typeof spec.value === 'object' && spec.value.value !== undefined
                              ? `${spec.value.value} ${spec.value.unit || ''}`
                              : spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Variants */}
                {product.variants && product.variants.length > 0 && (
                  <div className="content-section">
                    <h5 className="section-title">Variants</h5>
                    <div className="variants-table">
                      <table>
                        <thead>
                          <tr>
                            <th>Variant Name</th>
                            <th>Price</th>
                            <th>Stock</th>
                          </tr>
                        </thead>
                        <tbody>
                          {product.variants.map((variant, idx) => (
                            <tr key={idx}>
                              <td>{variant.name}</td>
                              <td>{formatPrice(variant.price)}</td>
                              <td>{variant.stock}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Images Tab */}
            {activeTab === 'images' && (
              <div className="tab-content">
                <div className="images-grid">
                  {[1, 2, 3, 4].map((num) => {
                    const imageUrl = product[`image${num}`];
                    return (
                      <div key={num} className="image-item">
                        <div className="image-wrapper">
                          {imageUrl ? (
                            <img src={imageUrl} alt={`Product ${num}`} />
                          ) : (
                            <div className="no-image-box">
                              <span>Image {num}</span>
                            </div>
                          )}
                        </div>
                        <p className="image-label">Image {num}</p>
                      </div>
                    );
                  })}
                </div>

                {product.videos && product.videos.length > 0 && (
                  <div className="content-section mt-4">
                    <h5 className="section-title">Videos</h5>
                    <div className="videos-list">
                      {product.videos.map((video, idx) => (
                        <div key={idx} className="video-item">
                          <a href={video} target="_blank" rel="noopener noreferrer" className="video-link">
                            {video}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer-detail">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>

      <style>{`
        .spinner {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default ProductDetailModal;
