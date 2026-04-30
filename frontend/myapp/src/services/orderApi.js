import axios from 'axios';
import api from './api';

const getHeaders = () => {
    const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
    return {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
    };
};

const orderAPI = {
    // Get user's orders
    getUserOrders: async (params = {}) => {
        try {
            const response = await axios.get(api('orders/my-orders'), {
                params,
                headers: getHeaders(),
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Get order by ID
    getOrderById: async (orderId) => {
        try {
            const response = await axios.get(api(`orders/${orderId}`), {
                headers: getHeaders(),
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Create order
    createOrder: async (orderData) => {
        try {
            const response = await axios.post(api('orders'), orderData, {
                headers: getHeaders(),
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Cancel order
    cancelOrder: async (orderId, cancelReason) => {
        try {
            const response = await axios.put(
                api(`orders/${orderId}/cancel`),
                { cancelReason },
                {
                    headers: getHeaders(),
                }
            );
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // ═══════════════════ ADMIN ENDPOINTS ═══════════════════

    // Get all orders (admin only)
    getAllOrders: async (params = {}) => {
        try {
            const response = await axios.get(api('orders/admin/all'), {
                params: { limit: 50, ...params },
                headers: getHeaders(),
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Get order statistics (admin only)
    getOrderStats: async () => {
        try {
            const response = await axios.get(api('orders/admin/stats'), {
                headers: getHeaders(),
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Update order status (admin only)
    updateOrderStatus: async (orderId, statusData) => {
        try {
            const response = await axios.put(
                api(`orders/${orderId}/status`),
                statusData,
                {
                    headers: getHeaders(),
                }
            );
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },
};

export default orderAPI;
