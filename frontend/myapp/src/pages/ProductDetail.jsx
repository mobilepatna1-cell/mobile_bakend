import { useMemo, useState, useEffect, useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import api from "../services/api";
import { getRelatedProducts } from "../data/productData";
import { ZoomIn, ZoomOut, X } from "lucide-react";
import { storeContext } from "../contextAPI/AuthContext";

function StarRating({ val }) {
    return (
        <span style={{ color: "#facc15", fontSize: 14, letterSpacing: 1 }}>
            {"★".repeat(Math.round(val))}
            {"☆".repeat(5 - Math.round(val))}
        </span>
    );
}

function formatLabel(key) {
    return String(key)
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/([a-z])([0-9])/gi, "$1 $2")
        .replace(/^./, (s) => s.toUpperCase());
}

function formatCellValue(v) {
    if (v === null || v === undefined) return "—";
    if (typeof v === "boolean") return v ? "Yes" : "No";
    if (Array.isArray(v)) {
        if (v.length === 0) return "—";
        if (typeof v[0] === "object" && v[0] !== null) {
            return v.map((item, i) => (
                <div key={i} style={{ marginBottom: i < v.length - 1 ? 6 : 0 }}>
                    {typeof item === "object" && item !== null
                        ? Object.entries(item).map(([ik, iv]) => (
                              <div key={ik} style={{ fontSize: 12 }}>
                                  <strong>{formatLabel(ik)}:</strong>{" "}
                                  {formatCellValue(iv)}
                              </div>
                          ))
                        : String(item)}
                </div>
            ));
        }
        return v.join(", ");
    }
    if (typeof v === "object") {
        return (
            <div>
                {Object.entries(v).map(([k, v2], i) => (
                    <div
                        key={k}
                        style={{
                            marginBottom:
                                i < Object.entries(v).length - 1 ? 4 : 0,
                        }}
                    >
                        <strong>{formatLabel(k)}:</strong> {formatCellValue(v2)}
                    </div>
                ))}
            </div>
        );
    }
    return String(v);
}

/** Table rows for one nested spec object (recursive for deep trees) */
function flattenObjectToRows(obj, prefix = "") {
    const rows = [];
    for (const [k, v] of Object.entries(obj)) {
        if (v === null || v === undefined) continue;
        const label = prefix ? `${prefix} — ${formatLabel(k)}` : formatLabel(k);
        if (Array.isArray(v)) {
            if (v.length === 0) continue;
            if (typeof v[0] === "object" && v[0] !== null) {
                v.forEach((item, i) => {
                    rows.push([`${label} (${i + 1})`, formatCellValue(item)]);
                });
            } else {
                rows.push([label, formatCellValue(v)]);
            }
        } else if (typeof v === "object") {
            rows.push(...flattenObjectToRows(v, label));
        } else {
            rows.push([label, formatCellValue(v)]);
        }
    }
    return rows;
}

function buildSpecificationSections(details) {
    const sections = [];
    const overviewRows = [];

    for (const [key, value] of Object.entries(details)) {
        if (value === null || value === undefined) continue;
        if (typeof value === "object" && !Array.isArray(value)) {
            sections.push({
                title: formatLabel(key),
                rows: flattenObjectToRows(value),
            });
        } else {
            overviewRows.push([formatLabel(key), formatCellValue(value)]);
        }
    }

    if (overviewRows.length) {
        sections.unshift({ title: "Overview", rows: overviewRows });
    }
    return sections;
}

function ProductSpecifications({ productKey, productName, productDetails }) {
    const sections = useMemo(
        () => buildSpecificationSections(productDetails),
        [productKey, productDetails],
    );

    return (
        <section
            style={{
                marginTop: 28,
                background: "#fff",
                borderRadius: 12,
                border: "1px solid #e2e8f0",
                overflow: "hidden",
            }}
        >
            <style>{`
        .spec-header {
          padding: 16px;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .spec-header h2 {
          margin: 0;
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
        }

        .spec-section {
          padding: 16px;
          border-bottom: 1px solid #f1f5f9;
        }

        .spec-section:last-child {
          border-bottom: none;
        }

        .spec-section-title {
          font-size: 13px;
          font-weight: 600;
          color: #0f172a;
          margin: 0 0 12px 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .spec-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .spec-item {
          padding: 10px;
          background: #f8fafc;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
        }

        .spec-item-label {
          font-size: 11px;
          color: #64748b;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
          display: block;
        }

        .spec-item-value {
          font-size: 13px;
          color: #0f172a;
          font-weight: 500;
          line-height: 1.4;
        }

        .spec-item-value strong {
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .spec-grid {
            grid-template-columns: 1fr;
          }

          .spec-section {
            padding: 12px;
          }

          .spec-item {
            padding: 8px;
          }

          .spec-item-label {
            font-size: 10px;
          }

          .spec-item-value {
            font-size: 12px;
          }
        }
      `}</style>

            <div className="spec-header">
                <h2>Specifications</h2>
            </div>

            <div>
                {sections.map((sec, si) => (
                    <div key={sec.title + si} className="spec-section">
                        <h3 className="spec-section-title">{sec.title}</h3>
                        <div className="spec-grid">
                            {sec.rows.map(([label, val], ri) => (
                                <div
                                    key={`${sec.title}-${ri}`}
                                    className="spec-item"
                                >
                                    <span className="spec-item-label">
                                        {label}
                                    </span>
                                    <div className="spec-item-value">{val}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

// Helper to calculate discount percentage
function calculateDiscount(product) {
    if (!product || !product.price || !product.mrp) return 0;
    return Math.round(((product.mrp - product.price) / product.mrp) * 100);
}

function RelatedProducts({ current, items }) {
    const navigate = useNavigate();
    if (!items.length) return null;

    return (
        <section style={{ marginTop: 28 }}>
            <h2
                style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: "#0f172a",
                    marginBottom: 16,
                }}
            >
                Related products
            </h2>
            <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>
                More you may like based on <strong>{current.brand}</strong> and
                category.
            </p>
            <div className="row g-3">
                {items.map((p) => {
                    const disc = calculateDiscount(p);
                    return (
                        <div key={p.id} className="col-6 col-md-3">
                            <div
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        navigate(`/product/${p.productSlug}`);
                                    }
                                }}
                                className="bg-white h-100"
                                style={{
                                    borderRadius: 16,
                                    overflow: "hidden",
                                    border: "1px solid #e2e8f0",
                                    cursor: "pointer",
                                    transition: "box-shadow .2s, transform .2s",
                                }}
                                onClick={() =>
                                    navigate(`/product/${p.productSlug}`)
                                }
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.boxShadow =
                                        "0 8px 28px rgba(0,0,0,.1)";
                                    e.currentTarget.style.transform =
                                        "translateY(-2px)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = "none";
                                    e.currentTarget.style.transform = "none";
                                }}
                            >
                                <div
                                    style={{
                                        background: "#f8fafc",
                                        padding: "16px 12px 8px",
                                    }}
                                >
                                    <img
                                        src={p.productImage.main}
                                        alt={p.productName}
                                        style={{
                                            width: "100%",
                                            height: 120,
                                            objectFit: "contain",
                                            display: "block",
                                        }}
                                    />
                                </div>
                                <div style={{ padding: "12px 14px 16px" }}>
                                    <div
                                        style={{
                                            fontSize: 11,
                                            color: "#94a3b8",
                                            fontWeight: 600,
                                            textTransform: "uppercase",
                                            marginBottom: 4,
                                        }}
                                    >
                                        {p.brand}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: 13,
                                            fontWeight: 700,
                                            color: "#0f172a",
                                            marginBottom: 8,
                                            lineHeight: 1.35,
                                            minHeight: 36,
                                            overflow: "hidden",
                                            display: "-webkit-box",
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: "vertical",
                                        }}
                                    >
                                        {p.productName}
                                    </div>
                                    <div className="d-flex align-items-baseline gap-2 flex-wrap">
                                        <span
                                            style={{
                                                fontSize: 15,
                                                fontWeight: 800,
                                                color: "#0f172a",
                                            }}
                                        >
                                            ₹{(p.price || 0).toLocaleString()}
                                        </span>
                                        <span
                                            style={{
                                                fontSize: 11,
                                                color: "#10b981",
                                                fontWeight: 700,
                                            }}
                                        >
                                            {disc}% off
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

// Helper function to check if user is logged in
function isUserLoggedIn() {
    try {
        const user = localStorage.getItem("user");
        return user !== null && user !== "" && user !== "undefined";
    } catch {
        return false;
    }
}

// Zoom Modal Component
function ZoomModal({ src, productName, onClose }) {
    const [zoom, setZoom] = useState(100);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

    const handleZoomIn = () => {
        if (zoom < 300) setZoom(zoom + 20);
    };

    const handleZoomOut = () => {
        if (zoom > 100) setZoom(zoom - 20);
    };

    const handleMouseDown = (e) => {
        if (zoom > 100) {
            setIsDragging(true);
            setDragStart({
                x: e.clientX - position.x,
                y: e.clientY - position.y,
            });
        }
    };

    const handleMouseMove = (e) => {
        if (isDragging && zoom > 100) {
            setPosition({
                x: e.clientX - dragStart.x,
                y: e.clientY - dragStart.y,
            });
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const maxX = (zoom - 100) * 2;
    const maxY = (zoom - 100) * 2;
    const boundedX = Math.min(Math.max(position.x, -maxX), maxX);
    const boundedY = Math.min(Math.max(position.y, -maxY), maxY);

    return (
        <>
            <style>{`
        @keyframes zoomFadeIn {
          from {
            opacity: 0;
            backdrop-filter: blur(0px);
          }
          to {
            opacity: 1;
            backdrop-filter: blur(4px);
          }
        }

        .zoom-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: zoomFadeIn 0.3s ease-out;
        }

        .zoom-modal-content {
          position: relative;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          max-width: 90vw;
          max-height: 90vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .zoom-image-container {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8fafc;
          overflow: hidden;
          position: relative;
          user-select: none;
        }

        .zoom-image {
          transition: transform 0.15s ease-out;
          cursor: grab;
        }

        .zoom-image.dragging {
          cursor: grabbing;
        }

        .zoom-controls {
          display: flex;
          gap: 12px;
          align-items: center;
          justify-content: center;
          padding: 16px;
          border-top: 1px solid #e2e8f0;
          background: #f8fafc;
          flex-wrap: wrap;
        }

        .zoom-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          background: #fff;
          cursor: pointer;
          transition: all 0.2s ease;
          color: #64748b;
        }

        .zoom-btn:hover:not(:disabled) {
          background: #f97316;
          color: #fff;
          border-color: #f97316;
          transform: scale(1.05);
        }

        .zoom-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .zoom-close-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: none;
          background: rgba(255, 255, 255, 0.95);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          color: #0f172a;
          z-index: 10000;
        }

        .zoom-close-btn:hover {
          background: #fff;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          transform: scale(1.1);
        }

        .zoom-info {
          display: flex;
          gap: 12px;
          align-items: center;
          justify-content: space-between;
          padding: 0 16px;
          font-size: 13px;
          color: #64748b;
          font-weight: 500;
        }
      `}</style>

            <div
                className="zoom-modal-overlay"
                onClick={onClose}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            >
                <div
                    className="zoom-modal-content"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        className="zoom-close-btn"
                        onClick={onClose}
                        title="Close zoom (Esc)"
                        aria-label="Close zoom modal"
                    >
                        <X size={18} />
                    </button>

                    <div className="zoom-image-container">
                        <img
                            src={src}
                            alt={productName}
                            className={`zoom-image ${isDragging ? "dragging" : ""}`}
                            style={{
                                maxWidth: "100%",
                                maxHeight: "100%",
                                transform: `scale(${zoom / 100}) translate(${boundedX}px, ${boundedY}px)`,
                            }}
                            onMouseDown={handleMouseDown}
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUp}
                            onMouseLeave={handleMouseUp}
                            draggable="false"
                        />
                    </div>

                    <div className="zoom-info">
                        <div>
                            <strong style={{ color: "#0f172a" }}>
                                {zoom}%
                            </strong>
                            <span style={{ marginLeft: 6 }}>Zoom level</span>
                        </div>
                    </div>

                    <div className="zoom-controls">
                        <button
                            className="zoom-btn"
                            onClick={handleZoomOut}
                            disabled={zoom <= 100}
                            title="Zoom out"
                            aria-label="Zoom out"
                        >
                            <ZoomOut size={18} />
                        </button>

                        <div
                            style={{
                                fontSize: 13,
                                fontWeight: 600,
                                color: "#0f172a",
                                minWidth: 50,
                                textAlign: "center",
                            }}
                        >
                            {zoom}%
                        </div>

                        <button
                            className="zoom-btn"
                            onClick={handleZoomIn}
                            disabled={zoom >= 300}
                            title="Zoom in"
                            aria-label="Zoom in"
                        >
                            <ZoomIn size={18} />
                        </button>

                        <div
                            style={{
                                width: 1,
                                height: 24,
                                background: "#e2e8f0",
                            }}
                        />

                        <button
                            className="zoom-btn"
                            onClick={() => {
                                setZoom(100);
                                setPosition({ x: 0, y: 0 });
                            }}
                            title="Reset zoom"
                            aria-label="Reset zoom"
                        >
                            <span style={{ fontSize: 12, fontWeight: 700 }}>
                                Reset
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, productData, wishlistItems, toggleWishlistItem, addCartItem } = useContext(storeContext);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [imgIndex, setImgIndex] = useState(0);
    const [zoomModalOpen, setZoomModalOpen] = useState(false);
    const [cartLoading, setCartLoading] = useState(false);
    const [wishlistLoading, setWishlistLoading] = useState(false);

    const loggedIn = !!user;


    // Is this product in the DB wishlist?
    const isWishlisted = product
        ? Boolean(wishlistItems && wishlistItems.some(w => w.product && w.product._id === product._id))
        : false;

    // Helper to transform API product data to component format
    const transformProduct = (apiProduct) => {
        if (!apiProduct) return null;

        return {
            ...apiProduct,
            // Map API fields to component fields
            rating: apiProduct.ratingsAverage || 0,
            reviewCount: apiProduct.ratingsCount || 0,
            price: apiProduct.price || 0,
            originalPrice: apiProduct.mrp || apiProduct.price || 0,
            mrp: apiProduct.mrp || apiProduct.price || 0,
            inStock: (apiProduct.stock || 0) > 0,
            stockCount: apiProduct.stock || 0,
            badge: null,
            productType:
                apiProduct.category === "smartphones" ||
                apiProduct.category === "tablets"
                    ? "mobile"
                    : "accessory",
            accessoryType: apiProduct.category || "Accessory",
            // Ensure images are available
            image1: apiProduct.image1 || "",
            image2: apiProduct.image2 || "",
            image3: apiProduct.image3 || "",
            image4: apiProduct.image4 || "",
            // Map specifications to productDetails for the component
            productDetails: apiProduct.specifications || {},
            productImage: {
                gallery: [
                    apiProduct.image1,
                    apiProduct.image2,
                    apiProduct.image3,
                    apiProduct.image4,
                ].filter(Boolean),
            },
        };
    };

    // Get product from context by ID, with API fallback for direct page load
    useEffect(() => {
        const fetchProductData = async () => {
            try {
                setLoading(true);
                
                // First, try to find product in context
                if (productData && productData.length > 0 && id) {
                    const found = productData.find((p) => p._id === id);
                    if (found) {
                        const transformedProduct = transformProduct(found);
                        setProduct(transformedProduct);
                        return;
                    }
                }
                
                // If not found in context, fetch from API (for direct page load/refresh)
                if (id) {
                    const response = await axios.get(
                        api(`products/${id}`)
                    );
                    
                    if (response.data?.product) {
                        const transformedProduct = transformProduct(response.data.product);
                        setProduct(transformedProduct);
                    } else {
                        setProduct(null);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch product:", error);
                setProduct(null);
            } finally {
                setLoading(false);
            }
        };

        fetchProductData();
    }, [id, productData]);

    const handleAddToCart = async () => {
        if (!loggedIn) {
            navigate("/login");
            return;
        }
        if (!product?._id || !product?.stock) return;
        try {
            setCartLoading(true);
            await addCartItem(product._id, product, 1);
        } catch (error) {
            console.error("Failed to add to cart:", error);
        } finally {
            setCartLoading(false);
        }
    };

    const handlePlaceOrder = () => {
        if (!loggedIn) {
            navigate("/login");
            return;
        }
        navigate("/checkout", { state: { product } });
    };

    const handleToggleWishlist = async () => {
        if (!loggedIn) {
            navigate("/login");
            return;
        }
        if (!product?._id) return;
        try {
            setWishlistLoading(true);
            // Uses optimistic update via AuthContext
            await toggleWishlistItem(product._id, product, isWishlisted);
        } catch (error) {
            console.error("Failed to toggle wishlist:", error);
        } finally {
            setWishlistLoading(false);
        }
    };

    const related = useMemo(
        () =>
            product
                ? getRelatedProducts(
                      { brand: product.brand, category: product.category },
                      4,
                  )
                : [],
        [product],
    );

    // Keyboard shortcuts for zoom
    const handleKeyDown = (e) => {
        if (!zoomModalOpen) return;
        if (e.key === "Escape") setZoomModalOpen(false);
    };

    if (loading) {
        return (
            <div
                style={{
                    minHeight: "60vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#f8fafc",
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    padding: 24,
                }}
            >
                <div
                    style={{ fontSize: 18, fontWeight: 600, color: "#0f172a" }}
                >
                    Loading product...
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div
                style={{
                    minHeight: "60vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#f8fafc",
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    padding: 24,
                }}
            >
                <h1 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>
                    Product not found
                </h1>
                <p style={{ color: "#64748b", marginBottom: 20 }}>
                    This item may have been removed.
                </p>
                <Link to="/" style={{ color: "#f97316", fontWeight: 700 }}>
                    Back to home
                </Link>
            </div>
        );
    }

    const gallery = product.productImage?.gallery?.length
        ? product.productImage.gallery
        : [
              product.image1,
              product.image2,
              product.image3,
              product.image4,
          ].filter(Boolean);
    const mainSrc = gallery[imgIndex] ?? product.image1;
    const disc =
        product.price && product.mrp
            ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
            : 0;
    const badgeColor = "#f97316";

    return (
        <div
            style={{
                background: "#f8fafc",
                minHeight: "100vh",
                fontFamily: "'DM Sans', system-ui, sans-serif",
                paddingBottom: 48,
            }}
            onKeyDown={handleKeyDown}
        >
            <div
                className="container-fluid px-3 px-lg-5 py-4"
                style={{ maxWidth: 1200 }}
            >
                <nav
                    style={{ fontSize: 13, color: "#64748b", marginBottom: 20 }}
                >
                    <Link
                        to="/"
                        style={{
                            color: "#f97316",
                            textDecoration: "none",
                            fontWeight: 600,
                        }}
                    >
                        Home
                    </Link>
                    <span className="mx-2">/</span>
                    <Link
                        to="/shop"
                        style={{
                            color: "#f97316",
                            textDecoration: "none",
                            fontWeight: 600,
                        }}
                    >
                        Shop
                    </Link>
                    <span className="mx-2">/</span>
                    <span style={{ color: "#0f172a" }}>{product.title}</span>
                </nav>

                {/* Main product — single visual block */}
                <div
                    style={{
                        background: "#fff",
                        borderRadius: 20,
                        border: "1px solid #e2e8f0",
                        overflow: "hidden",
                        marginBottom: 0,
                    }}
                >
                    <div className="row g-0">
                        <div
                            className="col-lg-6"
                            style={{ borderRight: "1px solid #e2e8f0" }}
                        >
                            <div
                                style={{
                                    padding: 24,
                                    position: "sticky",
                                    top: 16,
                                }}
                            >
                                <div
                                    style={{
                                        background: "#f8fafc",
                                        borderRadius: 16,
                                        minHeight: 360,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        padding: 16,
                                        position: "relative",
                                        cursor: "zoom-in",
                                        overflow: "hidden",
                                        transition: "box-shadow 0.2s ease",
                                    }}
                                    onClick={() => setZoomModalOpen(true)}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.boxShadow =
                                            "0 8px 24px rgba(0, 0, 0, 0.1)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.boxShadow =
                                            "none";
                                    }}
                                    role="button"
                                    tabIndex={0}
                                    title="Click to zoom"
                                    aria-label="Product image zoom viewer"
                                >
                                    <img
                                        src={mainSrc}
                                        alt={product.title}
                                        style={{
                                            maxWidth: "100%",
                                            maxHeight: 420,
                                            objectFit: "contain",
                                        }}
                                        draggable="false"
                                    />

                                    {/* Zoom indicator badge */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            bottom: 12,
                                            right: 12,
                                            background: "rgba(0, 0, 0, 0.7)",
                                            color: "#fff",
                                            padding: "6px 12px",
                                            borderRadius: 8,
                                            fontSize: 11,
                                            fontWeight: 600,
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 6,
                                            backdropFilter: "blur(4px)",
                                        }}
                                    >
                                        <ZoomIn size={14} />
                                        Click to zoom
                                    </div>
                                </div>

                                {gallery.length > 1 && (
                                    <div className="d-flex gap-2 mt-3 flex-wrap justify-content-center">
                                        {gallery.map((src, i) => (
                                            <button
                                                key={i}
                                                type="button"
                                                onClick={() => setImgIndex(i)}
                                                style={{
                                                    width: 72,
                                                    height: 72,
                                                    padding: 4,
                                                    borderRadius: 10,
                                                    border:
                                                        i === imgIndex
                                                            ? "2px solid #f97316"
                                                            : "1px solid #e2e8f0",
                                                    background: "#fff",
                                                    cursor: "pointer",
                                                    overflow: "hidden",
                                                    transition: "all 0.2s ease",
                                                }}
                                                onMouseEnter={(e) => {
                                                    if (i !== imgIndex) {
                                                        e.currentTarget.style.borderColor =
                                                            "#cbd5e1";
                                                        e.currentTarget.style.boxShadow =
                                                            "0 4px 12px rgba(0, 0, 0, 0.08)";
                                                    }
                                                }}
                                                onMouseLeave={(e) => {
                                                    if (i !== imgIndex) {
                                                        e.currentTarget.style.borderColor =
                                                            "#e2e8f0";
                                                        e.currentTarget.style.boxShadow =
                                                            "none";
                                                    }
                                                }}
                                            >
                                                <img
                                                    src={src}
                                                    alt=""
                                                    style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "contain",
                                                    }}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div style={{ padding: "28px 28px 32px" }}>
                                <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                                    <span
                                        style={{
                                            fontSize: 11,
                                            fontWeight: 700,
                                            color: "#94a3b8",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.08em",
                                        }}
                                    >
                                        {product.brand}
                                    </span>
                                    {product.badge && (
                                        <span
                                            style={{
                                                background: badgeColor,
                                                color: "#fff",
                                                fontSize: 10,
                                                fontWeight: 700,
                                                padding: "2px 8px",
                                                borderRadius: 6,
                                            }}
                                        >
                                            {product.badge}
                                        </span>
                                    )}
                                    <span
                                        style={{
                                            fontSize: 10,
                                            fontWeight: 700,
                                            textTransform: "uppercase",
                                            color:
                                                product.productType === "mobile"
                                                    ? "#3b82f6"
                                                    : "#8b5cf6",
                                            background:
                                                product.productType === "mobile"
                                                    ? "#eff6ff"
                                                    : "#f5f3ff",
                                            padding: "2px 8px",
                                            borderRadius: 6,
                                        }}
                                    >
                                        {product.productType === "mobile"
                                            ? "Mobile"
                                            : (product.accessoryType ??
                                              "Accessory")}
                                    </span>
                                </div>

                                <h1
                                    style={{
                                        fontSize: "clamp(1.5rem, 4vw, 2rem)",
                                        fontWeight: 800,
                                        color: "#0f172a",
                                        marginBottom: 12,
                                        lineHeight: 1.2,
                                    }}
                                >
                                    {product.title}
                                </h1>

                                <div className="d-flex align-items-center gap-2 mb-3">
                                    <StarRating val={product.rating || 0} />
                                    <span
                                        style={{
                                            fontSize: 13,
                                            color: "#64748b",
                                        }}
                                    >
                                        {product.rating || 0} (
                                        {(
                                            product.reviewCount || 0
                                        ).toLocaleString()}{" "}
                                        reviews)
                                    </span>
                                </div>

                                <div className="d-flex align-items-baseline gap-2 flex-wrap mb-3">
                                    <span
                                        style={{
                                            fontSize: 28,
                                            fontWeight: 800,
                                            color: "#0f172a",
                                        }}
                                    >
                                        ₹{(product.price || 0).toLocaleString()}
                                    </span>
                                    <span
                                        style={{
                                            fontSize: 16,
                                            color: "#94a3b8",
                                            textDecoration: "line-through",
                                        }}
                                    >
                                        ₹
                                        {(
                                            product.originalPrice ||
                                            product.price ||
                                            0
                                        ).toLocaleString()}
                                    </span>
                                    <span
                                        style={{
                                            fontSize: 14,
                                            color: "#10b981",
                                            fontWeight: 700,
                                        }}
                                    >
                                        {disc}% off
                                    </span>
                                </div>

                                <p
                                    style={{
                                        fontSize: 13,
                                        color: product.inStock
                                            ? "#10b981"
                                            : "#ef4444",
                                        fontWeight: 600,
                                        marginBottom: 20,
                                    }}
                                >
                                    {product.inStock
                                        ? `In stock (${product.stockCount || 0} left)`
                                        : "Out of stock"}
                                </p>

                                {product.highlights?.length > 0 && (
                                    <div style={{ marginBottom: 24 }}>
                                        <h2
                                            style={{
                                                fontSize: 14,
                                                fontWeight: 800,
                                                color: "#0f172a",
                                                marginBottom: 10,
                                            }}
                                        >
                                            Highlights
                                        </h2>
                                        <ul
                                            style={{
                                                margin: 0,
                                                paddingLeft: 18,
                                                color: "#475569",
                                                fontSize: 14,
                                                lineHeight: 1.65,
                                            }}
                                        >
                                            {product.highlights.map((h, i) => (
                                                <li key={i}>{h}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <div className="d-flex gap-2 flex-wrap">
                                    <button
                                        type="button"
                                        disabled={!product.inStock}
                                        className="btn btn-dark flex-grow-1"
                                        style={{
                                            fontWeight: 700,
                                            borderRadius: 10,
                                            padding: "12px 20px",
                                        }}
                                        onClick={handleAddToCart}
                                        title={
                                            !loggedIn
                                                ? "Login to add to cart"
                                                : ""
                                        }
                                    >
                                        <i className="bi bi-cart-plus me-2" />
                                        {product.inStock
                                            ? "Add to Cart"
                                            : "Notify Me"}
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-success flex-grow-1"
                                        style={{
                                            fontWeight: 700,
                                            borderRadius: 10,
                                            padding: "12px 20px",
                                        }}
                                        onClick={handlePlaceOrder}
                                        title={
                                            !loggedIn
                                                ? "Login to place order"
                                                : ""
                                        }
                                    >
                                        <i className="bi bi-box-seam me-2" />
                                        Place Order
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        style={{
                                            borderRadius: 10,
                                            fontWeight: 600,
                                            color:
                                                isWishlisted
                                                    ? "#ef4444"
                                                    : undefined,
                                        }}
                                        onClick={handleToggleWishlist}
                                        aria-label="Wishlist"
                                        title={
                                            !loggedIn
                                                ? "Login to add to wishlist"
                                                : ""
                                        }
                                    >
                                        <i
                                            className={
                                                isWishlisted
                                                    ? "bi bi-heart-fill"
                                                    : "bi bi-heart"
                                            }
                                        />
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => navigate(-1)}
                                    className="btn btn-link text-decoration-none p-0 mt-3"
                                    style={{ fontSize: 13, color: "#64748b" }}
                                >
                                    <i className="bi bi-arrow-left me-1" /> Back
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <ProductSpecifications
                    productKey={product._id}
                    productName={product.title}
                    productDetails={product.productDetails || {}}
                />

                {product.compatibleWith?.length > 0 && (
                    <section
                        style={{
                            marginTop: 20,
                            background: "#fff",
                            borderRadius: 12,
                            border: "1px solid #e2e8f0",
                            padding: "16px",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: 14,
                                fontWeight: 700,
                                color: "#0f172a",
                                marginBottom: 10,
                            }}
                        >
                            Compatible with
                        </h2>
                        <p
                            style={{
                                margin: 0,
                                color: "#475569",
                                fontSize: 13,
                                lineHeight: 1.5,
                            }}
                        >
                            {product.compatibleWith.join(" • ")}
                        </p>
                    </section>
                )}

                <RelatedProducts current={product} items={related} />
            </div>

            {/* Zoom Modal */}
            {zoomModalOpen && (
                <ZoomModal
                    src={mainSrc}
                    productName={product.title}
                    onClose={() => setZoomModalOpen(false)}
                />
            )}
        </div>
    );
}
