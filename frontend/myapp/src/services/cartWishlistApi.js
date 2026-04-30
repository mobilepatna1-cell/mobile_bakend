import axios from "axios";
import api from "./api";

// Helper to get auth header
const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
});

const cartWishlistAPI = {
  // ═══════════════════ CART ENDPOINTS ═══════════════════

  // Get cart
  getCart: async () => {
    const response = await axios.get(api("cart-wishlist/cart"), {
      headers: authHeader(),
    });
    return response.data;
  },

  // Add to cart
  addToCart: async (productId, quantity) => {
    const response = await axios.post(
      api("cart-wishlist/cart"),
      { productId, quantity },
      { headers: { ...authHeader(), "Content-Type": "application/json" } }
    );
    return response.data;
  },

  // Update cart item quantity
  updateCartItemQuantity: async (productId, quantity) => {
    const response = await axios.put(
      api("cart-wishlist/cart"),
      { productId, quantity },
      { headers: { ...authHeader(), "Content-Type": "application/json" } }
    );
    return response.data;
  },

  // Remove from cart
  removeFromCart: async (productId) => {
    const response = await axios.delete(
      api(`cart-wishlist/cart/${productId}`),
      { headers: authHeader() }
    );
    return response.data;
  },

  // Clear cart
  clearCart: async () => {
    const response = await axios.delete(api("cart-wishlist/cart"), {
      headers: authHeader(),
    });
    return response.data;
  },

  // ═══════════════════ WISHLIST ENDPOINTS ═══════════════════

  // Get wishlist
  getWishlist: async () => {
    const response = await axios.get(api("cart-wishlist/wishlist"), {
      headers: authHeader(),
    });
    return response.data;
  },

  // Add to wishlist
  addToWishlist: async (productId) => {
    const response = await axios.post(
      api("cart-wishlist/wishlist"),
      { productId },
      { headers: { ...authHeader(), "Content-Type": "application/json" } }
    );
    return response.data;
  },

  // Remove from wishlist
  removeFromWishlist: async (productId) => {
    const response = await axios.delete(
      api(`cart-wishlist/wishlist/${productId}`),
      { headers: authHeader() }
    );
    return response.data;
  },

  // Clear wishlist
  clearWishlist: async () => {
    const response = await axios.delete(api("cart-wishlist/wishlist"), {
      headers: authHeader(),
    });
    return response.data;
  },
};

export default cartWishlistAPI;
