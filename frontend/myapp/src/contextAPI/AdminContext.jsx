import { createContext, useState, useCallback, useEffect } from 'react';
import axios from 'axios';
import api from '../services/api';

const AdminContext = createContext();

const AdminProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('accessToken'));

  
  useEffect(() => {
      console.log("token", token);
  }, [token])

  // Get all products
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(api('products'), {
        params: { limit: 1000 },
      });
      setProducts(response.data.products || []);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create product
  const createProduct = useCallback(
    async (productData) => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('accessToken');
        const response = await axios.post(
          api('products'),
          productData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setProducts([...products, response.data.product]);
        setSuccess('Product created successfully');
        return response.data.product;
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [products]
  );

  // Update product (including stock)
  const updateProduct = useCallback(
    async (productId, updates) => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('accessToken');
        const response = await axios.put(
          api(`products/${productId}`),
          updates,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setProducts(
          products.map((p) =>
            p._id === productId ? response.data.product : p
          )
        );
        setSuccess('Product updated successfully');
        return response.data.product;
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [products]
  );

  // Delete product
  const deleteProduct = useCallback(
    async (productId) => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('accessToken');
            await axios.delete(api(`products/${productId}`), {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setProducts(products.filter((p) => p._id !== productId));
            setSuccess('Product deleted successfully');
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    },
    [products]
  );

  // Update stock only
  const updateStock = useCallback(
    async (productId, stock) => {
      return updateProduct(productId, { stock });
    },
    [updateProduct]
  );

  // Search products
  const searchProducts = useCallback(
    (query) => {
      if (!query) return products;
      return products.filter((p) =>
        p.title?.toLowerCase().includes(query.toLowerCase()) ||
        p.sku?.toLowerCase().includes(query.toLowerCase())
      );
    },
    [products]
  );

  // Clear messages
  const clearMessages = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  const contextValue = {
    products,
    loading,
    error,
    success,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    searchProducts,
    clearMessages,
    token
  };

  return (
    <AdminContext.Provider value={contextValue}>
      {children}
    </AdminContext.Provider>
  );
};

export { AdminContext };
export default AdminProvider;
