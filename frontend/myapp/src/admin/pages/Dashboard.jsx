import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Loader, TrendingUp, Users, Package, AlertCircle } from 'lucide-react';
import api from '../../services/api';
import './Dashboard.css';

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('accessToken');
      const res = await axios.get(api('dashboard/stats'), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setDashboardData(res.data);
    } catch (err) {
      console.error('Failed to load dashboard stats:', err);
      setError(err.response?.data?.message || 'Failed to load dashboard data');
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

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="text-center py-5">
          <Loader size={48} className="mb-3 spinner text-primary" />
          <p className="text-muted">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="alert alert-danger" role="alert">
          <strong>Error:</strong> {error}
        </div>
      </div>
    );
  }

  const { summary, usersByRole, productsByStatus, topCategories, recentProducts } = dashboardData || {};

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="display-5 fw-bold text-dark mb-2">📊 Dashboard</h1>
        <p className="text-muted fs-6">Overview of your business</p>
      </div>

      {/* Main Stats Grid */}
      <div className="row g-4 mb-5">
        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm h-100 stat-card primary-stat">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <Package size={32} className="text-primary" />
                <span className="badge bg-light text-primary">+0%</span>
              </div>
              <h6 className="text-muted small mb-1">Total Products</h6>
              <h3 className="fw-bold mb-0">{summary?.totalProducts || 0}</h3>
              <small className="text-muted">
                <TrendingUp size={14} className="me-1" />
                Active: {summary?.activeProducts || 0}
              </small>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm h-100 stat-card success-stat">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <Users size={32} className="text-success" />
                <span className="badge bg-light text-success">Active</span>
              </div>
              <h6 className="text-muted small mb-1">Total Users</h6>
              <h3 className="fw-bold mb-0">{summary?.totalUsers || 0}</h3>
              <small className="text-muted">
                Registered users in system
              </small>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm h-100 stat-card warning-stat">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <AlertCircle size={32} className="text-warning" />
                <span className="badge bg-light text-warning">Alert</span>
              </div>
              <h6 className="text-muted small mb-1">Low Stock Items</h6>
              <h3 className="fw-bold mb-0">{summary?.lowStockProducts || 0}</h3>
              <small className="text-muted">
                Products need restocking
              </small>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card border-0 shadow-sm h-100 stat-card danger-stat">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <AlertCircle size={32} className="text-danger" />
                <span className="badge bg-light text-danger">Out</span>
              </div>
              <h6 className="text-muted small mb-1">Out of Stock</h6>
              <h3 className="fw-bold mb-0">{summary?.outOfStockProducts || 0}</h3>
              <small className="text-muted">
                Immediate action needed
              </small>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Value */}
      <div className="row g-4 mb-5">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-4">💰 Inventory Value</h5>
              <div className="row text-center">
                <div className="col-md-6">
                  <div className="mb-3">
                    <p className="text-muted small mb-1">Current Value</p>
                    <h4 className="fw-bold text-primary mb-0">
                      {formatPrice(summary?.totalInventoryValue || 0)}
                    </h4>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <p className="text-muted small mb-1">Cost Value</p>
                    <h4 className="fw-bold text-info mb-0">
                      {formatPrice(summary?.totalCostValue || 0)}
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-4">👥 Users by Role</h5>
              <div className="d-flex flex-column gap-3">
                {usersByRole?.map((item) => (
                  <div key={item._id} className="d-flex justify-content-between align-items-center">
                    <span className="fw-500 text-capitalize">
                      <span className="badge bg-secondary me-2">{item._id}</span>
                    </span>
                    <span className="fw-bold text-primary">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Status & Top Categories */}
      <div className="row g-4 mb-5">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-4">📊 Products by Status</h5>
              <div className="d-flex flex-column gap-3">
                {productsByStatus?.map((item) => (
                  <div key={item._id} className="d-flex justify-content-between align-items-center">
                    <span className="fw-500 text-capitalize">
                      <span className={`badge bg-${item._id === 'active' ? 'success' : item._id === 'inactive' ? 'warning' : 'danger'} me-2`}>
                        {item._id}
                      </span>
                    </span>
                    <span className="fw-bold">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-4">🏆 Top Categories</h5>
              <div className="d-flex flex-column gap-3">
                {topCategories?.map((item, idx) => (
                  <div key={item._id} className="d-flex justify-content-between align-items-center">
                    <div>
                      <div className="fw-500 mb-1">{idx + 1}. {item._id}</div>
                      <small className="text-muted">Value: {formatPrice(item.totalValue)}</small>
                    </div>
                    <span className="badge bg-info">{item.count} items</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Products */}
      <div className="row g-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-4">📦 Recent Products</h5>
              <div className="table-responsive">
                {recentProducts && recentProducts.length > 0 ? (
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Added</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentProducts.map((product) => (
                        <tr key={product._id}>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              {product.image1 ? (
                                <img
                                  src={product.image1}
                                  alt={product.title}
                                  style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }}
                                />
                              ) : (
                                <div style={{ width: '40px', height: '40px', borderRadius: '4px', background: '#f0f0f0' }} />
                              )}
                              <span className="fw-500">{product.title}</span>
                            </div>
                          </td>
                          <td>
                            <span className="badge bg-light text-dark">{product.category}</span>
                          </td>
                          <td className="fw-bold text-primary">{formatPrice(product.price)}</td>
                          <td>
                            <span className={`badge bg-${product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'danger'}`}>
                              {product.stock} units
                            </span>
                          </td>
                          <td className="text-muted small">
                            {new Date(product.createdAt).toLocaleDateString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-muted text-center mb-0">No recent products</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
