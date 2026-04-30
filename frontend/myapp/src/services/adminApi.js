import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const adminAPI = {
  // Product endpoints
  getAllProducts: async (params = {}) => {
    try {
      const response = await axios.get(`${API_BASE}/api/products`, {
        params: { limit: 1000, ...params },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getProductById: async (id) => {
    try {
      const response = await axios.get(`${API_BASE}/api/products/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  createProduct: async (productData) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API_BASE}/api/products`,
        productData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  updateProduct: async (id, updates) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `${API_BASE}/api/products/${id}`,
        updates,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  updateStock: async (id, stock) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `${API_BASE}/api/products/${id}`,
        { stock },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  deleteProduct: async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.delete(
        `${API_BASE}/api/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Bulk operations
  bulkUpdateStock: async (updates) => {
    try {
      const token = localStorage.getItem('token');
      const promises = updates.map((item) =>
        axios.put(
          `${API_BASE}/api/products/${item.id}`,
          { stock: item.stock },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )
      );
      const responses = await Promise.all(promises);
      return responses.map((res) => res.data);
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

export default adminAPI;
