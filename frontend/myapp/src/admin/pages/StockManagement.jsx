import React, { useContext, useEffect, useState } from 'react';
import { AdminContext } from '../../contextAPI/AdminContext';
import { showToast } from '../../utils/toastNotification';
import { swal } from '../../utils/sweetAlert';
import './StockManagement.css';

function StockManagement() {
  const {
    products,
    loading,
    error,
    success,
    fetchProducts,
    updateStock,
    searchProducts,
    clearMessages,
  } = useContext(AdminContext);

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editStock, setEditStock] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setFilteredProducts(searchProducts(searchQuery));
  }, [searchQuery, products]);

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(clearMessages, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  const handleEditClick = (product) => {
    setEditingId(product._id);
    setEditStock(product.stock);
  };

  const handleSave = async (productId) => {
    swal.loading('Updating stock...', '');
    try {
      await updateStock(productId, parseInt(editStock));
      swal.close();
      showToast.success('Stock updated successfully!');
      await swal.success({
        title: 'Updated!',
        text: 'Stock has been updated successfully.',
      });
      setEditingId(null);
    } catch (error) {
      swal.close();
      console.error('Failed to update stock:', error);
      showToast.error('Failed to update stock');
      await swal.error({
        title: 'Error!',
        text: error.response?.data?.message || 'Failed to update stock.',
      });
    }
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return 'Out of Stock';
    if (stock < 10) return 'Low Stock';
    if (stock < 50) return 'Medium Stock';
    return 'In Stock';
  };

  const getStatusClass = (stock) => {
    if (stock === 0) return 'danger';
    if (stock < 10) return 'warning';
    if (stock < 50) return 'info';
    return 'success';
  };

  return (
    <div className="stock-management-container">
      <div className="stock-header">
        <h2>📦 Stock Management</h2>
        <p>Update and monitor product inventory</p>
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <input
          type="text"
          className="form-control search-input"
          placeholder="Search by product name or SKU..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <span className="search-count">{filteredProducts.length} products</span>
      </div>

      {/* Stock Table */}
      <div className="table-responsive stock-table-wrapper">
        {loading && <div className="text-center py-5">Loading...</div>}

        {!loading && filteredProducts.length === 0 ? (
          <div className="text-center py-5">
            <p className="text-muted">No products found</p>
          </div>
        ) : (
          <table className="table table-hover stock-table">
            <thead className="table-header">
              <tr>
                <th className="col-product">Product</th>
                <th className="col-sku">SKU</th>
                <th className="col-category">Category</th>
                <th className="col-stock">Current Stock</th>
                <th className="col-status">Status</th>
                <th className="col-action">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product._id} className="product-row">
                  <td className="col-product">
                    <div className="product-info">
                      <strong>{product.title}</strong>
                    </div>
                  </td>
                  <td className="col-sku">
                    <code>{product.sku}</code>
                  </td>
                  <td className="col-category">
                    <span className="badge bg-secondary">{product.category}</span>
                  </td>
                  <td className="col-stock">
                    {editingId === product._id ? (
                      <input
                        type="number"
                        className="form-control stock-input"
                        value={editStock}
                        onChange={(e) => setEditStock(e.target.value)}
                        min="0"
                      />
                    ) : (
                      <span className="stock-value">{product.stock} units</span>
                    )}
                  </td>
                  <td className="col-status">
                    <span
                      className={`badge bg-${getStatusClass(
                        editingId === product._id
                          ? parseInt(editStock)
                          : product.stock
                      )}`}
                    >
                      {getStockStatus(
                        editingId === product._id
                          ? parseInt(editStock)
                          : product.stock
                      )}
                    </span>
                  </td>
                  <td className="col-action">
                    {editingId === product._id ? (
                      <div className="action-buttons">
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => handleSave(product._id)}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={handleCancel}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleEditClick(product)}
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default StockManagement;
