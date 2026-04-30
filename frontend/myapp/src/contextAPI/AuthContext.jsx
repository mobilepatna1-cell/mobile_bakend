import { createContext, useEffect, useState, useCallback } from "react";
import cartWishlistAPI from "../services/cartWishlistApi";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const storeContext = createContext();

const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(() => {
		try {
			const saved = localStorage.getItem("user");
			return saved && saved !== "undefined" ? JSON.parse(saved) : null;
		} catch { return null; }
	});
	const [token, setToken] = useState(() => localStorage.getItem("accessToken") || localStorage.getItem("token") || null);
	
	const [productData, setProductData] = useState([]);
	const [wishlistItems, setWishlistItems] = useState([]);
	const [cartItems, setCartItems] = useState([]);
	const [loadingCart, setLoadingCart] = useState(false);

	// ══════════════════════════════════════════
	//  AUTH ACTIONS
	// ══════════════════════════════════════════

	const login = useCallback((userData, accessToken) => {
		localStorage.setItem("user", JSON.stringify(userData));
		localStorage.setItem("accessToken", accessToken);
		localStorage.setItem("token", accessToken); // For backward compatibility
		setUser(userData);
		setToken(accessToken);
		toast.success(`Welcome back, ${userData.name || 'User'}!`);
	}, []);

	const logout = useCallback(() => {
		localStorage.removeItem("user");
		localStorage.removeItem("accessToken");
		localStorage.removeItem("token");
		setUser(null);
		setToken(null);
		setWishlistItems([]);
		setCartItems([]);
		toast.info("Logged out successfully");
	}, []);

	// ══════════════════════════════════════════
	//  SYNC ACTIONS
	// ══════════════════════════════════════════

	const fetchWishList = useCallback(async () => {
		if (!token) return;
		try {
			const res = await cartWishlistAPI.getWishlist();
			if (res) setWishlistItems(res?.wishlist?.items || []);
		} catch (error) {
			console.log("fetchWishList error:", error);
		}
	}, [token]);

	const fetchCart = useCallback(async () => {
		if (!token) return;
		try {
			setLoadingCart(true);
			const res = await cartWishlistAPI.getCart();
			if (res) setCartItems(res?.cart?.items || []);
		} catch (error) {
			console.log("fetchCart error:", error);
		} finally {
			setLoadingCart(false);
		}
	}, [token]);

	useEffect(() => {
		if (token) {
			fetchWishList();
			fetchCart();
		}
	}, [token, fetchWishList, fetchCart]);

	// ══════════════════════════════════════════
	//  WISHLIST ACTIONS
	// ══════════════════════════════════════════

	const toggleWishlistItem = useCallback(async (productId, productDoc, currentlyWishlisted) => {
		if (!token) {
			toast.warning("Please login to manage wishlist");
			return;
		}

		// 1. Optimistic update
		if (currentlyWishlisted) {
			setWishlistItems(prev => prev.filter(w => w.product && w.product._id !== productId));
		} else {
			setWishlistItems(prev => [
				...prev,
				{ _id: `optimistic_${productId}`, product: { _id: productId, ...productDoc }, addedAt: new Date().toISOString() },
			]);
		}

		// 2. Real API call
		try {
			if (currentlyWishlisted) {
				await cartWishlistAPI.removeFromWishlist(productId);
				toast.info("Removed from wishlist");
			} else {
				await cartWishlistAPI.addToWishlist(productId);
				toast.success("Added to wishlist");
			}
			await fetchWishList();
		} catch (err) {
			console.error("toggleWishlistItem failed:", err);
			await fetchWishList();
			toast.error("Failed to update wishlist");
		}
	}, [token, fetchWishList]);

	// ══════════════════════════════════════════
	//  CART ACTIONS
	// ══════════════════════════════════════════

	const addCartItem = useCallback(async (productId, productDoc, quantity = 1) => {
		if (!token) {
			toast.warning("Please login to add items to cart");
			return;
		}

		// 1. Optimistic update
		setCartItems(prev => {
			const existing = prev.find(i => i.product && i.product._id === productId);
			if (existing) {
				return prev.map(i =>
					i.product && i.product._id === productId
						? { ...i, quantity: i.quantity + quantity }
						: i
				);
			}
			return [
				...prev,
				{ _id: `optimistic_${productId}`, product: { _id: productId, ...productDoc }, quantity },
			];
		});

		// 2. Real API call
		try {
			await cartWishlistAPI.addToCart(productId, quantity);
			toast.success("Added to cart");
			await fetchCart();
		} catch (err) {
			console.error("addCartItem failed:", err);
			await fetchCart();
			toast.error("Failed to add to cart");
		}
	}, [token, fetchCart]);

	const updateCartQty = useCallback(async (productId, quantity) => {
		if (!token) return;

		// 1. Optimistic update
		setCartItems(prev => {
			if (quantity <= 0) {
				return prev.filter(i => !(i.product && i.product._id === productId));
			}
			return prev.map(i =>
				i.product && i.product._id === productId ? { ...i, quantity } : i
			);
		});

		// 2. Real API call
		try {
			if (quantity <= 0) {
				await cartWishlistAPI.removeFromCart(productId);
			} else {
				await cartWishlistAPI.updateCartItemQuantity(productId, quantity);
			}
			await fetchCart();
		} catch (err) {
			console.error("updateCartQty failed:", err);
			await fetchCart();
			toast.error("Failed to update quantity");
		}
	}, [token, fetchCart]);

	const removeCartItem = useCallback(async (productId) => {
		if (!token) return;

		// 1. Optimistic update
		setCartItems(prev => prev.filter(i => !(i.product && i.product._id === productId)));

		// 2. Real API call
		try {
			await cartWishlistAPI.removeFromCart(productId);
			toast.info("Removed from cart");
			await fetchCart();
		} catch (err) {
			console.error("removeCartItem failed:", err);
			await fetchCart();
		}
	}, [token, fetchCart]);

	const clearCart = useCallback(async () => {
		if (!token) return;

		const result = await Swal.fire({
			title: 'Are you sure?',
			text: "Everything will be removed from your cart!",
			icon: 'warning',
			showCancelButton: true,
			confirmButtonColor: '#0f172a',
			cancelButtonColor: '#94a3b8',
			confirmButtonText: 'Yes, clear it!'
		});

		if (!result.isConfirmed) return;

		// 1. Optimistic update
		const oldItems = [...cartItems];
		setCartItems([]);

		// 2. Real API call
		try {
			await cartWishlistAPI.clearCart();
			toast.success("Cart cleared");
		} catch (err) {
			console.error("clearCart failed:", err);
			setCartItems(oldItems);
			toast.error("Failed to clear cart");
		}
	}, [token, fetchCart, cartItems]);

	// ══════════════════════════════════════════
	//  COMPUTED
	// ══════════════════════════════════════════

	const cartCount = cartItems.reduce((sum, i) => sum + (i.quantity || 0), 0);
	const cartSubtotal = cartItems.reduce((sum, i) => {
		const price = i.product?.price || 0;
		return sum + price * (i.quantity || 0);
	}, 0);

	const contextValue = {
		user,
		setUser,
		token,
		login,
		logout,
		productData,
		setProductData,
		wishlistItems,
		fetchWishList,
		toggleWishlistItem,
		cartItems,
		cartCount,
		cartSubtotal,
		fetchCart,
		addCartItem,
		updateCartQty,
		removeCartItem,
		clearCart,
		loadingCart
	};

	return (
		<storeContext.Provider value={contextValue}>
			{children}
		</storeContext.Provider>
	);
};

export { storeContext };
export default AuthProvider;
