import axios from 'axios';
import api from './api';

const getHeaders = () => {
  const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

const profileAPI = {
  getUserProfile: async () => {
    try {
      const response = await axios.get(api('profile'), { headers: getHeaders() });
      return response.data;
    } catch (error) { throw error.response?.data || error; }
  },

  updateUserProfile: async (profileData) => {
    try {
      const response = await axios.put(api('profile'), profileData, { headers: getHeaders() });
      return response.data;
    } catch (error) { throw error.response?.data || error; }
  },

  getAddresses: async () => {
    try {
      const response = await axios.get(api('profile/addresses'), { headers: getHeaders() });
      return response.data;
    } catch (error) { throw error.response?.data || error; }
  },

  addAddress: async (addressData) => {
    try {
      const response = await axios.post(api('profile/addresses'), addressData, { headers: getHeaders() });
      return response.data;
    } catch (error) { throw error.response?.data || error; }
  },

  updateAddress: async (addressId, addressData) => {
    try {
      const response = await axios.put(api(`profile/addresses/${addressId}`), addressData, { headers: getHeaders() });
      return response.data;
    } catch (error) { throw error.response?.data || error; }
  },

  deleteAddress: async (addressId) => {
    try {
      const response = await axios.delete(api(`profile/addresses/${addressId}`), { headers: getHeaders() });
      return response.data;
    } catch (error) { throw error.response?.data || error; }
  },
};

export default profileAPI;
