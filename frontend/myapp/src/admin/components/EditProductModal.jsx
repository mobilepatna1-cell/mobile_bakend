import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Loader } from 'lucide-react';
import api from '../../services/api';
import { useContext } from 'react';
import { AdminContext } from '../../contextAPI/AdminContext';
import { showToast } from '../../utils/toastNotification';
import { swal } from '../../utils/sweetAlert';

function EditProductModal({ productId, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: '', slug: '', category: '', brand: '', description: '',
    highlights: [], price: '', mrp: '', discountPercentage: '',
    taxPercentage: '', currency: 'INR', stock: '', sku: '',
    condition: 'new', status: 'active', image1: '', image2: '',
    image3: '', image4: '', videos: [], warranty: '',
    dimensions: { length: '', width: '', height: '', unit: 'mm' },
    weight: '', attributes: {}, specifications: [], variants: [],
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const {token} = useContext(AdminContext);

  // Fetch product data
  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(api(`products/${productId}`));
      if (res.data && res.data.product) {
        setFormData({
          title: res.data.product.title || '',
          slug: res.data.product.slug || '',
          category: res.data.product.category || '',
          brand: res.data.product.brand || '',
          description: res.data.product.description || '',
          highlights: res.data.product.highlights || [],
          price: res.data.product.price || '',
          mrp: res.data.product.mrp || '',
          discountPercentage: res.data.product.discountPercentage || '',
          taxPercentage: res.data.product.taxPercentage || '',
          currency: res.data.product.currency || 'INR',
          stock: res.data.product.stock || '',
          sku: res.data.product.sku || '',
          condition: res.data.product.condition || 'new',
          status: res.data.product.status || 'active',
          image1: res.data.product.image1 || '',
          image2: res.data.product.image2 || '',
          image3: res.data.product.image3 || '',
          image4: res.data.product.image4 || '',
          videos: res.data.product.videos || [],
          warranty: res.data.product.warranty || '',
          dimensions: res.data.product.dimensions || { length: '', width: '', height: '', unit: 'mm' },
          weight: res.data.product.weight || '',
          attributes: res.data.product.attributes || {},
          specifications: res.data.product.specifications || [],
          variants: res.data.product.variants || [],
        });
      }
      setLoading(false);
    } catch (err) {
      showToast.error(err.response?.data?.message || 'Failed to load product');
      setLoading(false);
    }
  };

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

    setSubmitting(true);
    swal.loading('Updating product...', 'Please wait');
    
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

      const token = localStorage.getItem('accessToken');
      await axios.put(
        api(`products/${productId}`),
        productData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      swal.close();
      showToast.success('Product updated successfully!');
      
      await swal.success({
        title: 'Success!',
        text: 'Product has been updated successfully.',
      });

      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1000);
    } catch (err) {
      swal.close();
      showToast.error(err.response?.data?.message || 'Failed to update product');
      await swal.error({
        title: 'Update Failed!',
        text: err.response?.data?.message || 'Failed to update product. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content border-0">
            <div className="modal-body d-flex align-items-center justify-content-center py-5">
              <div className="text-center">
                <div className="spinner-border text-primary mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="text-muted fw-semibold">Loading product...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-scrollable">
        <div className="modal-content border-0 shadow-lg">
          {/* Modal Header */}
          <div className="modal-header bg-light border-bottom border-secondary-subtle">
            <h5 className="modal-title fw-bold">
              <span className="me-2">✏️</span>
              Edit Product
            </h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>

          {/* Modal Body */}
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              {/* Basic Information */}
              <div className="mb-4">
                <h6 className="fw-bold text-dark mb-3 pb-2 border-bottom">
                  📋 Basic Information
                </h6>
                
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">Title *</label>
                    <input
                      type="text"
                      className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Product title"
                    />
                    {errors.title && <div className="invalid-feedback d-block">{errors.title}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">SKU *</label>
                    <input
                      type="text"
                      className={`form-control ${errors.sku ? 'is-invalid' : ''}`}
                      name="sku"
                      value={formData.sku}
                      onChange={handleChange}
                      placeholder="Product SKU"
                    />
                    {errors.sku && <div className="invalid-feedback d-block">{errors.sku}</div>}
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">Category *</label>
                    <input
                      type="text"
                      className={`form-control ${errors.category ? 'is-invalid' : ''}`}
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      placeholder="Product category"
                    />
                    {errors.category && <div className="invalid-feedback d-block">{errors.category}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">Brand</label>
                    <input
                      type="text"
                      className="form-control"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      placeholder="Brand name"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold small text-uppercase">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Product description"
                  ></textarea>
                </div>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">Status</label>
                    <select
                      className="form-select"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">Condition</label>
                    <select
                      className="form-select"
                      name="condition"
                      value={formData.condition}
                      onChange={handleChange}
                    >
                      <option value="new">New</option>
                      <option value="refurbished">Refurbished</option>
                      <option value="used">Used</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <div className="mb-4">
                <h6 className="fw-bold text-dark mb-3 pb-2 border-bottom">
                  💰 Pricing
                </h6>
                
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">Price (₹) *</label>
                    <input
                      type="number"
                      className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      step="0.01"
                      placeholder="0.00"
                    />
                    {errors.price && <div className="invalid-feedback d-block">{errors.price}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">MRP (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="mrp"
                      value={formData.mrp}
                      onChange={handleChange}
                      step="0.01"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">Discount %</label>
                    <input
                      type="number"
                      className="form-control"
                      name="discountPercentage"
                      value={formData.discountPercentage}
                      onChange={handleChange}
                      step="0.01"
                      placeholder="0.00"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">Tax %</label>
                    <input
                      type="number"
                      className="form-control"
                      name="taxPercentage"
                      value={formData.taxPercentage}
                      onChange={handleChange}
                      step="0.01"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>

              {/* Stock & Inventory */}
              <div className="mb-4">
                <h6 className="fw-bold text-dark mb-3 pb-2 border-bottom">
                  📦 Stock & Inventory
                </h6>
                
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">Stock *</label>
                    <input
                      type="number"
                      className={`form-control ${errors.stock ? 'is-invalid' : ''}`}
                      name="stock"
                      value={formData.stock}
                      onChange={handleChange}
                      placeholder="0"
                    />
                    {errors.stock && <div className="invalid-feedback d-block">{errors.stock}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-uppercase">Weight (g)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      step="0.01"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <label className="form-label fw-semibold small text-uppercase mb-2">Dimensions</label>
                <div className="row g-2 mb-3">
                  <div className="col-md-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Length"
                      value={formData.dimensions.length}
                      onChange={(e) => handleDimensionChange(e, 'length')}
                    />
                  </div>
                  <div className="col-md-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Width"
                      value={formData.dimensions.width}
                      onChange={(e) => handleDimensionChange(e, 'width')}
                    />
                  </div>
                  <div className="col-md-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Height"
                      value={formData.dimensions.height}
                      onChange={(e) => handleDimensionChange(e, 'height')}
                    />
                  </div>
                  <div className="col-md-3">
                    <select
                      className="form-select"
                      value={formData.dimensions.unit}
                      onChange={(e) => handleDimensionChange(e, 'unit')}
                    >
                      <option value="mm">mm</option>
                      <option value="cm">cm</option>
                      <option value="m">m</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Images */}
              <div className="mb-4">
                <h6 className="fw-bold text-dark mb-3 pb-2 border-bottom">
                  🖼️ Images
                </h6>
                
                {[1, 2, 3, 4].map((num) => (
                  <div key={num} className="mb-3">
                    <label className="form-label fw-semibold small text-uppercase">Image {num} URL</label>
                    <input
                      type="text"
                      className="form-control"
                      name={`image${num}`}
                      value={formData[`image${num}`]}
                      onChange={handleChange}
                      placeholder={`Image ${num} URL`}
                    />
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                  <h6 className="fw-bold text-dark mb-0">⭐ Highlights</h6>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary fw-semibold"
                    onClick={() => addArrayField('highlights')}
                  >
                    + Add
                  </button>
                </div>
                
                {formData.highlights.map((highlight, index) => (
                  <div key={index} className="input-group mb-2">
                    <input
                      type="text"
                      className="form-control"
                      value={highlight}
                      onChange={(e) => handleArrayInput(e, 'highlights', index)}
                      placeholder="Enter highlight"
                    />
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => removeArrayField('highlights', index)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              {/* Videos */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                  <h6 className="fw-bold text-dark mb-0">🎥 Videos</h6>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary fw-semibold"
                    onClick={() => addArrayField('videos')}
                  >
                    + Add
                  </button>
                </div>
                
                {formData.videos.map((video, index) => (
                  <div key={index} className="input-group mb-2">
                    <input
                      type="text"
                      className="form-control"
                      value={video}
                      onChange={(e) => handleArrayInput(e, 'videos', index)}
                      placeholder="Enter video URL"
                    />
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => removeArrayField('videos', index)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              {/* Specifications */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                  <h6 className="fw-bold text-dark mb-0">⚙️ Specifications</h6>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary fw-semibold"
                    onClick={addSpecification}
                  >
                    + Add
                  </button>
                </div>
                
                {formData.specifications.map((spec, index) => (
                  <div key={index} className="row g-2 mb-2">
                    <div className="col-md-5">
                      <input
                        type="text"
                        className="form-control"
                        value={spec.label}
                        onChange={(e) => handleSpecificationChange(e, index, 'label')}
                        placeholder="Label (e.g., Color)"
                      />
                    </div>
                    <div className="col-md-5">
                      <input
                        type="text"
                        className="form-control"
                        value={spec.value}
                        onChange={(e) => handleSpecificationChange(e, index, 'value')}
                        placeholder="Value (e.g., Black)"
                      />
                    </div>
                    <div className="col-md-2">
                      <button
                        type="button"
                        className="btn btn-outline-danger w-100"
                        onClick={() => removeSpecification(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Variants */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                  <h6 className="fw-bold text-dark mb-0">🎯 Variants</h6>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary fw-semibold"
                    onClick={addVariant}
                  >
                    + Add
                  </button>
                </div>
                
                {formData.variants.map((variant, index) => (
                  <div key={index} className="row g-2 mb-2">
                    <div className="col-md-4">
                      <input
                        type="text"
                        className="form-control"
                        value={variant.name}
                        onChange={(e) => handleVariantChange(e, index, 'name')}
                        placeholder="Variant name"
                      />
                    </div>
                    <div className="col-md-3">
                      <input
                        type="number"
                        className="form-control"
                        value={variant.price}
                        onChange={(e) => handleVariantChange(e, index, 'price')}
                        placeholder="Price"
                      />
                    </div>
                    <div className="col-md-3">
                      <input
                        type="number"
                        className="form-control"
                        value={variant.stock}
                        onChange={(e) => handleVariantChange(e, index, 'stock')}
                        placeholder="Stock"
                      />
                    </div>
                    <div className="col-md-2">
                      <button
                        type="button"
                        className="btn btn-outline-danger w-100"
                        onClick={() => removeVariant(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Attributes */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                  <h6 className="fw-bold text-dark mb-0">🏷️ Attributes</h6>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary fw-semibold"
                    onClick={addAttribute}
                  >
                    + Add
                  </button>
                </div>
                
                {Object.entries(formData.attributes).map(([key, value]) => (
                  <div key={key} className="row g-2 mb-2">
                    <div className="col-md-5">
                      <input
                        type="text"
                        className="form-control"
                        value={key}
                        onChange={(e) => handleAttributeChange(e, e.target.value, true, key)}
                        placeholder="Attribute name"
                      />
                    </div>
                    <div className="col-md-5">
                      <input
                        type="text"
                        className="form-control"
                        value={value}
                        onChange={(e) => handleAttributeChange(e, key, false)}
                        placeholder="Attribute value"
                      />
                    </div>
                    <div className="col-md-2">
                      <button
                        type="button"
                        className="btn btn-outline-danger w-100"
                        onClick={() => removeAttribute(key)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Warranty */}
              <div className="mb-4">
                <label className="form-label fw-semibold small text-uppercase">Warranty</label>
                <input
                  type="text"
                  className="form-control"
                  name="warranty"
                  value={formData.warranty}
                  onChange={handleChange}
                  placeholder="e.g., 1 Year Warranty"
                />
              </div>
            </form>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer bg-light border-top border-secondary-subtle">
            <button 
              type="button" 
              className="btn btn-secondary fw-semibold" 
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary fw-semibold"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Saving...
                </>
              ) : (
                '✓ Save Changes'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProductModal;