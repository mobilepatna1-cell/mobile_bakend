import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminContext } from '../../contextAPI/AdminContext';
import { showToast } from '../../utils/toastNotification';
import { swal } from '../../utils/sweetAlert';

function AddProduct() {
  const navigate = useNavigate();
  const { createProduct, loading, error, success } = useContext(AdminContext);

  const [formData, setFormData] = useState({
    title: '', slug: '', category: '', brand: '', description: '',
    highlights: [], price: '', mrp: '', discountPercentage: '',
    taxPercentage: '', currency: 'INR', stock: '', sku: '',
    condition: 'new', status: 'active', image1: '', image2: '',
    image3: '', image4: '', videos: [], warranty: '',
    dimensions: { length: '', width: '', height: '', unit: 'mm' },
    weight: '', attributes: {}, specifications: [], variants: [],
  });

  const [errors, setErrors] = useState({});
  const [localError, setLocalError] = useState('');
  const [localSuccess, setLocalSuccess] = useState('');

  // Handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const handleArrayInput = (e, field, index) => {
    const newArray = [...formData[field]];
    newArray[index] = e.target.value;
    setFormData({ ...formData, [field]: newArray });
  };

  const addArrayField = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const removeArrayField = (field, index) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray });
  };

  const handleDimensionChange = (e, dimension) => {
    const { value } = e.target;
    setFormData({ ...formData, dimensions: { ...formData.dimensions, [dimension]: value } });
  };

  const handleSpecificationChange = (e, index, field) => {
    const newSpecs = [...formData.specifications];
    newSpecs[index] = { ...newSpecs[index], [field]: e.target.value };
    setFormData({ ...formData, specifications: newSpecs });
  };

  const addSpecification = () => {
    setFormData({ ...formData, specifications: [...formData.specifications, { label: '', value: '' }] });
  };

  const removeSpecification = (index) => {
    setFormData({ ...formData, specifications: formData.specifications.filter((_, i) => i !== index) });
  };

  const handleVariantChange = (e, index, field) => {
    const newVariants = [...formData.variants];
    newVariants[index] = { ...newVariants[index], [field]: e.target.value };
    setFormData({ ...formData, variants: newVariants });
  };

  const addVariant = () => {
    setFormData({ ...formData, variants: [...formData.variants, { name: '', price: '', stock: '' }] });
  };

  const removeVariant = (index) => {
    setFormData({ ...formData, variants: formData.variants.filter((_, i) => i !== index) });
  };

  const handleAttributeChange = (e, key, isNewKey = false, oldKey = null) => {
    const { value } = e.target;
    const newAttributes = { ...formData.attributes };
    if (isNewKey) delete newAttributes[oldKey || ''];
    newAttributes[key] = value;
    setFormData({ ...formData, attributes: newAttributes });
  };

  const addAttribute = () => setFormData({ ...formData, attributes: { ...formData.attributes, '': '' } });
  const removeAttribute = (key) => {
    const newAttributes = { ...formData.attributes };
    delete newAttributes[key];
    setFormData({ ...formData, attributes: newAttributes });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
    if (!formData.sku.trim()) newErrors.sku = 'SKU is required';
    if (!formData.stock || parseInt(formData.stock) < 0) newErrors.stock = 'Valid stock is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(''); 
    setLocalSuccess('');
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) { 
      setErrors(newErrors);
      const errorMessages = Object.values(newErrors).join('\n');
      await swal.error({
        title: 'Validation Error',
        text: 'Please fix the following errors:\n' + errorMessages,
      });
      return; 
    }

    swal.loading('Creating product...', 'Please wait');

    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        mrp: formData.mrp ? parseFloat(formData.mrp) : null,
        discountPercentage: parseFloat(formData.discountPercentage) || 0,
        taxPercentage: formData.taxPercentage ? parseFloat(formData.taxPercentage) : null,
        stock: parseInt(formData.stock),
        weight: formData.weight ? parseFloat(formData.weight) : null,
        highlights: formData.highlights.filter(h => h.trim()),
        videos: formData.videos.filter(v => v.trim()),
        dimensions: Object.values(formData.dimensions).some(v => v) ? formData.dimensions : null,
        attributes: Object.keys(formData.attributes).length > 0 ? formData.attributes : null,
        specifications: formData.specifications.filter(s => s.label && s.value),
        variants: formData.variants.filter(v => v.name && v.price && v.stock),
      };

      await createProduct(productData);
      swal.close();
      showToast.success('Product created successfully!');
      
      await swal.success({
        title: 'Created!',
        text: 'Product has been created successfully.',
      });
      
      setTimeout(() => navigate('/admin/products'), 1000);
    } catch (err) {
      swal.close();
      showToast.error(err.response?.data?.message || 'Failed to create product');
      await swal.error({
        title: 'Error!',
        text: err.response?.data?.message || 'Failed to create product. Please try again.',
      });
    }
  };

  // Enhanced UI Styles
  const styles = {
    wrapper: {
      backgroundColor: '#f5f7fa',
      minHeight: '100vh',
      paddingTop: '2rem',
      paddingBottom: '2rem'
    },
    card: {
      border: '1px solid #e0e7ff',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(79, 70, 229, 0.08)',
      backgroundColor: '#ffffff',
      transition: 'all 0.2s ease'
    },
    cardHover: {
      transition: 'all 0.2s ease',
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#1f2937',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    primaryBtn: {
      backgroundColor: '#4f46e5',
      borderColor: '#4f46e5',
      fontWeight: '600',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      padding: '0.6rem 1.5rem',
      transition: 'all 0.2s ease'
    },
    primaryBtnHover: {
      backgroundColor: '#4338ca',
      boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)'
    },
    secondaryBtn: {
      backgroundColor: '#f3f4f6',
      borderColor: '#d1d5db',
      color: '#374151',
      fontWeight: '500',
      borderRadius: '8px',
      border: '1px solid #d1d5db',
      fontSize: '14px',
      padding: '0.6rem 1.5rem',
    },
    softBadge: {
      backgroundColor: '#eef2ff',
      color: '#4f46e5',
      fontWeight: '600',
      border: '1px solid #c7d2fe',
      borderRadius: '6px',
      fontSize: '13px',
      padding: '0.4rem 0.8rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    },
    softBadgeHover: {
      backgroundColor: '#e0e7ff',
      borderColor: '#a5b4fc'
    },
    input: {
      backgroundColor: '#f9fafb',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      padding: '0.6rem 0.875rem',
      transition: 'all 0.2s ease',
      color: '#1f2937'
    },
    inputFocus: {
      borderColor: '#4f46e5',
      backgroundColor: '#ffffff',
      boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.1)'
    },
    label: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#6b7280',
      marginBottom: '0.5rem',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    successAlert: {
      backgroundColor: '#ecfdf5',
      borderColor: '#10b981',
      color: '#065f46',
      borderRadius: '8px',
      border: '1px solid #86efac',
      padding: '1rem 1.25rem',
      marginBottom: '1.5rem'
    },
    errorAlert: {
      backgroundColor: '#fef2f2',
      borderColor: '#ef4444',
      color: '#7f1d1d',
      borderRadius: '8px',
      border: '1px solid #fca5a5',
      padding: '1rem 1.25rem',
      marginBottom: '1.5rem'
    },
    variant: {
      backgroundColor: '#f0f4ff',
      border: '1px solid #d6deff',
      borderRadius: '10px',
      padding: '1rem',
      marginBottom: '1rem',
      transition: 'all 0.2s ease'
    },
    badge: {
      display: 'inline-block',
      padding: '0.25rem 0.75rem',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600'
    },
    badgeActive: {
      backgroundColor: '#d1fae5',
      color: '#065f46'
    },
    badgeInactive: {
      backgroundColor: '#fee2e2',
      color: '#991b1b'
    }
  };

  return (
    <div style={styles.wrapper}>
      <div className="container-lg">
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-start mb-5">
          <div className="flex-grow-1">
            <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', marginBottom: '0.5rem' }}>
              Add New Product
            </h1>
            <p style={{ fontSize: '15px', color: '#6b7280', margin: '0' }}>
              Create and publish a new product to your marketplace
            </p>
          </div>
          <div className="d-flex gap-3 ms-4">
            <button
              className="btn"
              style={styles.secondaryBtn}
              onClick={() => navigate('/admin/products')}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="add-product-form"
              className="btn"
              style={styles.primaryBtn}
              disabled={loading}
              onMouseEnter={(e) => {
                if (!loading) Object.assign(e.target.style, styles.primaryBtnHover);
              }}
              onMouseLeave={(e) => {
                Object.assign(e.target.style, { backgroundColor: '#4f46e5', boxShadow: 'none' });
              }}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Creating...
                </>
              ) : (
                '✓ Publish Product'
              )}
            </button>
          </div>
        </div>

        {/* Alert Messages */}
        {(localError || error) && (
          <div style={styles.errorAlert} role="alert">
            <strong>Error:</strong> {localError || error}
          </div>
        )}
        {(localSuccess || success) && (
          <div style={styles.successAlert} role="alert">
            <strong>Success!</strong> {localSuccess || success}
          </div>
        )}

        <form id="add-product-form" onSubmit={handleSubmit}>
          <div className="row g-4">

            {/* Main Content Column */}
            <div className="col-lg-8">
              {/* General Information Card */}
              <div style={{ ...styles.card, padding: '2rem', marginBottom: '1.5rem' }} className="card">
                <div style={styles.sectionTitle}>
                  <span>📋</span>
                  General Information
                </div>

                <div className="mb-4">
                  <label style={styles.label}>Product Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    style={styles.input}
                    className={`form-control form-control-lg ${errors.title ? 'is-invalid' : ''}`}
                    placeholder="e.g. Premium Wireless Headphones"
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                  {errors.title && (
                    <div style={{ color: '#dc2626', fontSize: '12px', marginTop: '0.5rem' }}>
                      {errors.title}
                    </div>
                  )}
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label style={styles.label}>Category *</label>
                    <input
                      type="text"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      style={styles.input}
                      className={`form-control ${errors.category ? 'is-invalid' : ''}`}
                      placeholder="e.g. Electronics"
                      onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                      onBlur={(e) => Object.assign(e.target.style, styles.input)}
                    />
                  </div>
                  <div className="col-md-6">
                    <label style={styles.label}>Brand</label>
                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      style={styles.input}
                      className="form-control"
                      placeholder="e.g. Sony, Apple, Samsung"
                      onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                      onBlur={(e) => Object.assign(e.target.style, styles.input)}
                    />
                  </div>
                </div>

                <div>
                  <label style={styles.label}>Description</label>
                  <textarea
                    name="description"
                    rows="5"
                    value={formData.description}
                    onChange={handleChange}
                    style={styles.input}
                    className="form-control"
                    placeholder="Describe your product in detail. Include key features and benefits..."
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  ></textarea>
                </div>
              </div>

              {/* Specifications Card */}
              <div style={{ ...styles.card, padding: '2rem', marginBottom: '1.5rem' }} className="card">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div style={styles.sectionTitle}>
                    <span>⚙️</span>
                    Specifications
                  </div>
                  <button
                    type="button"
                    onClick={addSpecification}
                    className="btn btn-sm"
                    style={styles.softBadge}
                    onMouseEnter={(e) => Object.assign(e.target.style, styles.softBadgeHover)}
                    onMouseLeave={(e) => Object.assign(e.target.style, styles.softBadge)}
                  >
                    + Add Specification
                  </button>
                </div>

                <div style={{ backgroundColor: '#f9fafb', borderRadius: '8px', padding: '1rem' }}>
                  {formData.specifications.length === 0 ? (
                    <p style={{ color: '#9ca3af', fontSize: '14px', margin: '0', textAlign: 'center' }}>
                      No specifications added yet
                    </p>
                  ) : (
                    formData.specifications.map((spec, index) => (
                      <div key={index} className="row g-2 mb-3 align-items-center" style={{ marginBottom: index === formData.specifications.length - 1 ? '0' : '1rem' }}>
                        <div className="col-5">
                          <input
                            type="text"
                            placeholder="Label (e.g., Color)"
                            value={spec.label}
                            onChange={(e) => handleSpecificationChange(e, index, 'label')}
                            style={styles.input}
                            className="form-control form-control-sm"
                            onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                            onBlur={(e) => Object.assign(e.target.style, styles.input)}
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            placeholder="Value (e.g., Black)"
                            value={spec.value}
                            onChange={(e) => handleSpecificationChange(e, index, 'value')}
                            style={styles.input}
                            className="form-control form-control-sm"
                            onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                            onBlur={(e) => Object.assign(e.target.style, styles.input)}
                          />
                        </div>
                        <div className="col-1 text-center">
                          <button
                            type="button"
                            onClick={() => removeSpecification(index)}
                            className="btn btn-link p-0"
                            style={{ color: '#ef4444', fontSize: '18px' }}
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Variants Card */}
              <div style={{ ...styles.card, padding: '2rem', marginBottom: '1.5rem' }} className="card">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div style={styles.sectionTitle}>
                    <span>🎯</span>
                    Product Variants
                  </div>
                  <button
                    type="button"
                    onClick={addVariant}
                    className="btn btn-sm"
                    style={styles.softBadge}
                    onMouseEnter={(e) => Object.assign(e.target.style, styles.softBadgeHover)}
                    onMouseLeave={(e) => Object.assign(e.target.style, styles.softBadge)}
                  >
                    + Add Variant
                  </button>
                </div>

                <div>
                  {formData.variants.length === 0 ? (
                    <p style={{ color: '#9ca3af', fontSize: '14px', textAlign: 'center', padding: '2rem' }}>
                      No variants added yet
                    </p>
                  ) : (
                    formData.variants.map((v, i) => (
                      <div key={i} style={styles.variant} className="position-relative">
                        <div className="row g-3">
                          <div className="col-md-5">
                            <label style={styles.label}>Variant Name</label>
                            <input
                              type="text"
                              placeholder="e.g., Blue 32GB"
                              value={v.name}
                              onChange={(e) => handleVariantChange(e, i, 'name')}
                              style={styles.input}
                              className="form-control"
                              onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                              onBlur={(e) => Object.assign(e.target.style, styles.input)}
                            />
                          </div>
                          <div className="col-md-3">
                            <label style={styles.label}>Price (₹)</label>
                            <input
                              type="number"
                              placeholder="0"
                              value={v.price}
                              onChange={(e) => handleVariantChange(e, i, 'price')}
                              style={styles.input}
                              className="form-control"
                              onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                              onBlur={(e) => Object.assign(e.target.style, styles.input)}
                            />
                          </div>
                          <div className="col-md-3">
                            <label style={styles.label}>Stock</label>
                            <input
                              type="number"
                              placeholder="0"
                              value={v.stock}
                              onChange={(e) => handleVariantChange(e, i, 'stock')}
                              style={styles.input}
                              className="form-control"
                              onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                              onBlur={(e) => Object.assign(e.target.style, styles.input)}
                            />
                          </div>
                          <div className="col-md-1 d-flex align-items-end">
                            <button
                              type="button"
                              onClick={() => removeVariant(i)}
                              className="btn btn-sm"
                              style={{ color: '#ef4444', fontSize: '20px', border: 'none', width: '100%' }}
                            >
                              ×
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar Column */}
            <div className="col-lg-4">
              {/* Pricing & Inventory Card */}
              <div style={{ ...styles.card, padding: '2rem', marginBottom: '1.5rem' }} className="card">
                <div style={styles.sectionTitle}>
                  <span>💰</span>
                  Pricing & Inventory
                </div>

                <div className="mb-4">
                  <label style={styles.label}>Base Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    style={styles.input}
                    className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                    placeholder="0.00"
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                  {errors.price && (
                    <div style={{ color: '#dc2626', fontSize: '12px', marginTop: '0.5rem' }}>
                      {errors.price}
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label style={styles.label}>MRP (₹)</label>
                  <input
                    type="number"
                    name="mrp"
                    value={formData.mrp}
                    onChange={handleChange}
                    style={styles.input}
                    className="form-control"
                    placeholder="0.00"
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                </div>

                <div className="mb-4">
                  <label style={styles.label}>SKU *</label>
                  <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    style={styles.input}
                    className={`form-control ${errors.sku ? 'is-invalid' : ''}`}
                    placeholder="e.g., PROD-10223"
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                  {errors.sku && (
                    <div style={{ color: '#dc2626', fontSize: '12px', marginTop: '0.5rem' }}>
                      {errors.sku}
                    </div>
                  )}
                </div>

                <div>
                  <label style={styles.label}>Stock Quantity *</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    style={styles.input}
                    className={`form-control ${errors.stock ? 'is-invalid' : ''}`}
                    placeholder="0"
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                  {errors.stock && (
                    <div style={{ color: '#dc2626', fontSize: '12px', marginTop: '0.5rem' }}>
                      {errors.stock}
                    </div>
                  )}
                </div>
              </div>

              {/* Status & Media Card */}
              <div style={{ ...styles.card, padding: '2rem', marginBottom: '1.5rem' }} className="card">
                <div style={styles.sectionTitle}>
                  <span>📸</span>
                  Media & Status
                </div>

                <div className="mb-4">
                  <label style={styles.label}>Product Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    style={{
                      ...styles.input,
                      color:
                        formData.status === 'active'
                          ? '#065f46'
                          : formData.status === 'inactive'
                            ? '#92400e'
                            : '#7f1d1d'
                    }}
                    className="form-select"
                  >
                    <option value="active">● Active</option>
                    <option value="inactive">● Inactive</option>
                    <option value="archived">● Archived</option>
                  </select>
                </div>

                <div>
                  <label style={styles.label}>Product Images (URLs)</label>
                  <input
                    type="text"
                    name="image1"
                    value={formData.image1}
                    onChange={handleChange}
                    style={styles.input}
                    className="form-control mb-2"
                    placeholder="Primary image URL"
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                  <input
                    type="text"
                    name="image2"
                    value={formData.image2}
                    onChange={handleChange}
                    style={styles.input}
                    className="form-control mb-2"
                    placeholder="Image 2 URL"
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                  <input
                    type="text"
                    name="image3"
                    value={formData.image3}
                    onChange={handleChange}
                    style={styles.input}
                    className="form-control mb-2"
                    placeholder="Image 3 URL"
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                  <input
                    type="text"
                    name="image4"
                    value={formData.image4}
                    onChange={handleChange}
                    style={styles.input}
                    className="form-control"
                    placeholder="Image 4 URL"
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                </div>
              </div>

              {/* Shipping Details Card */}
              <div style={{ ...styles.card, padding: '2rem' }} className="card">
                <div style={styles.sectionTitle}>
                  <span>📦</span>
                  Shipping Details
                </div>

                <div className="mb-4">
                  <label style={styles.label}>Weight (grams)</label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    style={styles.input}
                    className="form-control"
                    placeholder="0"
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                </div>

                <label style={styles.label}>Dimensions (mm)</label>
                <div className="row g-2">
                  <div className="col-4">
                    <input
                      type="number"
                      placeholder="Length"
                      value={formData.dimensions.length}
                      onChange={(e) => handleDimensionChange(e, 'length')}
                      className="form-control text-center"
                      style={styles.input}
                      onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                      onBlur={(e) => Object.assign(e.target.style, styles.input)}
                    />
                  </div>
                  <div className="col-4">
                    <input
                      type="number"
                      placeholder="Width"
                      value={formData.dimensions.width}
                      onChange={(e) => handleDimensionChange(e, 'width')}
                      className="form-control text-center"
                      style={styles.input}
                      onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                      onBlur={(e) => Object.assign(e.target.style, styles.input)}
                    />
                  </div>
                  <div className="col-4">
                    <input
                      type="number"
                      placeholder="Height"
                      value={formData.dimensions.height}
                      onChange={(e) => handleDimensionChange(e, 'height')}
                      className="form-control text-center"
                      style={styles.input}
                      onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                      onBlur={(e) => Object.assign(e.target.style, styles.input)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;