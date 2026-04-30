import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useContext, useState } from "react";
import { storeContext } from "../../contextAPI/AuthContext";
import cartWishlistAPI from "../../services/cartWishlistApi";

function StarRating({ val }) {
  return (
    <span style={{ color: "#facc15", fontSize: 12 }}>
      {"★".repeat(Math.round(val))}
      {"☆".repeat(5 - Math.round(val))}
    </span>
  );
}

export default function ProductCard({ products = [] }) {
  const { token, toggleWishlistItem, wishlistItems } = useContext(storeContext);
  const navigate = useNavigate();
  const { add: addToCart } = useCart();
  const [togglingIds, setTogglingIds] = useState(new Set());

  // Is product in DB wishlist?
  const wishHas = (productId) =>
    Boolean(wishlistItems && wishlistItems.some(w => w.product && w.product._id === productId));

  // Toggle with optimistic update
  const handleWishToggle = async (e, productId, product) => {
    e.stopPropagation();
    if (!token) return navigate("/login");
    if (togglingIds.has(productId)) return;
    setTogglingIds(prev => new Set([...prev, productId]));
    try {
      await toggleWishlistItem(productId, product, wishHas(productId));
    } catch (err) {
      console.error("Wishlist toggle failed:", err);
    } finally {
      setTogglingIds(prev => {
        const next = new Set(prev);
        next.delete(productId);
        return next;
      });
    }
  };

  // ✅ Properly defined inside the component
  const handleAddToCart = async (productId) => {
    try {
      if (!token) return navigate("/login");
      await cartWishlistAPI.addToCart(productId, 1);
      console.log("Product added to cart");
    } catch (error) {
      console.log("Error adding to cart", error);
    }
  };

  const getBadge = (product) => {
    if (product.discountPercentage >= 50) return { text: "Sale", color: "#ef4444" };
    if (product.discountPercentage >= 30) return { text: "Hot", color: "#f97316" };
    return { text: "New", color: "#8b5cf6" };
  };

  return (
    <div className="row g-3">
      {products.map((product) => {
        const productId = product._id;
        const productName = product.title;
        const productImage = product.image1;
        const productPrice = product.price;
        const originalPrice = product.mrp;
        const inStock = product.stock > 0;
        const rating = product.ratingsAverage || 4.5;
        const reviewCount = product.ratingsCount || 0;
        const badge = getBadge(product);

        if (!productImage) return null;

        return (
          <div key={productId} className="col-6 col-md-4 col-lg-3">
            <div
              className="bg-white h-100"
              style={{
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid #e2e8f0",
                cursor: "pointer",
                transition: "0.2s",
              }}
              onClick={() => navigate(`/product/${productId}`)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Image Section */}
              <div
                style={{
                  position: "relative",
                  background: "#f8fafc",
                  padding: "20px 0",
                }}
              >
                <img
                  src={productImage}
                  alt={productName}
                  style={{ width: "100%", height: 150, objectFit: "contain" }}
                />

                {/* Badge */}
                <span
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    background: badge.color,
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: 6,
                  }}
                >
                  {badge.text}
                </span>

                {/* Wishlist */}
                <button
                  onClick={(e) => handleWishToggle(e, productId, product)}
                  disabled={togglingIds.has(productId)}
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    border: "1px solid #e2e8f0",
                    background: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: togglingIds.has(productId) ? "not-allowed" : "pointer",
                    color: wishHas(productId) ? "#ef4444" : "#94a3b8",
                  }}
                >
                  {togglingIds.has(productId) ? (
                    <span className="spinner-border spinner-border-sm" role="status" />
                  ) : (
                    <i className={wishHas(productId) ? "bi bi-heart-fill" : "bi bi-heart"} />
                  )}
                </button>

                {/* Out of Stock overlay */}
                {!inStock && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(255,255,255,0.7)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      color: "#ef4444",
                    }}
                  >
                    Out of Stock
                  </div>
                )}
              </div>

              {/* Info */}
              <div style={{ padding: "12px" }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    marginBottom: 5,
                    lineHeight: 1.3,
                  }}
                >
                  {productName}
                </div>

                <div style={{ marginBottom: 6 }}>
                  <StarRating val={rating} />
                  {reviewCount > 0 && (
                    <span
                      style={{ fontSize: 11, color: "#94a3b8", marginLeft: 4 }}
                    >
                      ({reviewCount})
                    </span>
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 6,
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <span style={{ fontWeight: 800, fontSize: 15 }}>
                    ₹{productPrice}
                  </span>
                  <span
                    style={{
                      textDecoration: "line-through",
                      fontSize: 12,
                      color: "#94a3b8",
                    }}
                  >
                    ₹{originalPrice}
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (inStock) handleAddToCart(productId);
                  }}
                  disabled={!inStock}
                  className="btn btn-dark w-100"
                  style={{
                    fontSize: 12,
                    borderRadius: 8,
                    opacity: !inStock ? 0.5 : 1,
                  }}
                >
                  {inStock ? "Add to Cart" : "Notify Me"}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
