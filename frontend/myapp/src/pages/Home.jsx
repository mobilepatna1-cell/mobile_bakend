import { useState, useEffect, useRef, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { storeContext } from "../contextAPI/AuthContext";
import ProductCard from "../components/ProductCard.jsx";

/* ─── Category tiles (static UI config) ─── */
const CATEGORY_TILES = [
    { label: "Smartphones", icon: "bi-phone", bg: "#0f172a", text: "#facc15", link: "/mobiles" },
    { label: "Cases & Covers", icon: "bi-shield", bg: "#f97316", text: "#fff", link: "/cases" },
    { label: "Earbuds & TWS", icon: "bi-headphones", bg: "#3b82f6", text: "#fff", link: "/accessories" },
    { label: "Chargers", icon: "bi-lightning-charge", bg: "#10b981", text: "#fff", link: "/accessories" },
    { label: "Power Banks", icon: "bi-battery-charging", bg: "#8b5cf6", text: "#fff", link: "/accessories" },
    { label: "Screen Guards", icon: "bi-layers", bg: "#ef4444", text: "#fff", link: "/shop" },
];

/* ─── Brand list (static UI config) ─── */
const BRANDS = [
    { name: "Apple", color: "#1d1d1f" },
    { name: "Samsung", color: "#1428A0" },
    { name: "OnePlus", color: "#F5010C" },
    { name: "Google", color: "#4285F4" },
    { name: "Xiaomi", color: "#FF6900" },
    { name: "OPPO", color: "#1D6739" },
];

const defaultHeroSlides = [
    {
        _id: "hero-1",
        badge: "NEW ARRIVAL",
        headline: "Premium\nSmartphones",
        sub: "Experience cutting-edge technology with the latest flagship devices from top brands.",
        accent: "#3b82f6",
        cta: "Shop Now",
        ctaLink: "/mobiles",
        tag: "Up to 30% Off",
    },
    {
        _id: "hero-2",
        badge: "PROTECTION",
        headline: "Premium\nCases & Covers",
        sub: "Protect your device with stylish and durable cases designed for maximum protection.",
        accent: "#f97316",
        cta: "Explore",
        ctaLink: "/cases",
        tag: "Best Sellers",
    },
    {
        _id: "hero-3",
        badge: "WIRELESS",
        headline: "Latest TWS\nEarbuds",
        sub: "Crystal clear sound and seamless connectivity with the latest wireless earbuds.",
        accent: "#10b981",
        cta: "Discover",
        ctaLink: "/accessories",
        tag: "Premium Quality",
    },
];

export default function HomePage() {
    const navigate = useNavigate();
    const { productData, setProductData } = useContext(storeContext);
    const [current, setCurrent] = useState(0);
    const [prev, setPrev] = useState(null);
    const [heroSlides, setHeroSlides] = useState(defaultHeroSlides);
    const [loading, setLoading] = useState(false);
    const timer = useRef(null);

    // Fetch hero sections
    useEffect(() => {
        const fetchHeroSections = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_API_URL}api/hero`);
                if (response.data && response.data.length > 0) {
                    setHeroSlides(response.data);
                }
            } catch (err) {
                console.error("Failed to fetch hero sections:", err);
            }
        };
        fetchHeroSections();
    }, []);

    // Fetch products and sync with global storeContext
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}api/products/`);
                if (res.data?.data) {
                    setProductData(res.data.data);
                }
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        };
        fetchProducts();
    }, [setProductData]);

    // Slider logic
    useEffect(() => {
        timer.current = setInterval(() => {
            setPrev(current);
            setCurrent((c) => (c + 1) % heroSlides.length);
        }, 6000);
        return () => clearInterval(timer.current);
    }, [current, heroSlides.length]);

    const slide = heroSlides[current];
    const prevSlide = prev !== null ? heroSlides[prev] : null;

    return (
        <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
            
            {/* ═══════════════════ HERO SECTION ═══════════════════ */}
            <section style={{ height: "min(600px, 80vh)", position: "relative", overflow: "hidden", background: "#0f172a" }}>
                {prevSlide && (
                    <div className="position-absolute w-100 h-100 fade-out" style={{ zIndex: 1 }}>
                        <HeroSlideContent slide={prevSlide} active={false} />
                    </div>
                )}
                <div key={current} className="position-absolute w-100 h-100 fade-in" style={{ zIndex: 2 }}>
                    <HeroSlideContent slide={slide} active={true} />
                </div>
                
                {/* Dots */}
                <div className="position-absolute bottom-0 start-0 w-100 d-flex justify-content-center gap-2 pb-4" style={{ zIndex: 10 }}>
                    {heroSlides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => { setPrev(current); setCurrent(i); }}
                            style={{
                                width: i === current ? 24 : 8,
                                height: 8,
                                borderRadius: 4,
                                background: i === current ? "#facc15" : "rgba(255,255,255,0.3)",
                                border: "none",
                                transition: "all 0.3s ease",
                            }}
                        />
                    ))}
                </div>
            </section>

            {/* ═══════════════════ CATEGORIES ═══════════════════ */}
            <section className="container-fluid px-3 px-lg-5 py-5">
                <div className="row g-3">
                    {CATEGORY_TILES.map((cat, i) => (
                        <div key={i} className="col-4 col-md-2">
                            <Link to={cat.link} className="text-decoration-none text-center d-block">
                                <div
                                    className="mx-auto mb-2 d-flex align-items-center justify-content-center"
                                    style={{
                                        width: "min(70px, 15vw)",
                                        height: "min(70px, 15vw)",
                                        borderRadius: "25%",
                                        background: cat.bg,
                                        color: cat.text,
                                        boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
                                        transition: "transform 0.2s",
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
                                    onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                                >
                                    <i className={`bi ${cat.icon}`} style={{ fontSize: "1.5rem" }} />
                                </div>
                                <div style={{ fontSize: 12, fontWeight: 700, color: "#475569" }}>{cat.label}</div>
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* ═══════════════════ FEATURED PRODUCTS ═══════════════════ */}
            <section className="container-fluid px-3 px-lg-5 pb-5">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 2 }}>Featured Picks</h2>
                        <p style={{ color: "#94a3b8", fontSize: 13, margin: 0 }}>Handpicked best-sellers & new arrivals</p>
                    </div>
                    <Link to="/shop" style={{ fontSize: 13, fontWeight: 600, color: "#f97316", textDecoration: "none" }}>
                        View all <i className="bi bi-arrow-right" />
                    </Link>
                </div>

                <div className="row g-3">
                    {productData.slice(0, 12).map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            </section>

            {/* ═══════════════════ PROMO BANNER ═══════════════════ */}
            <section className="container-fluid px-3 px-lg-5 pb-5">
                <div style={{
                    background: "linear-gradient(120deg, #0f172a 60%, #1e293b)",
                    borderRadius: 20, padding: "36px 40px",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    flexWrap: "wrap", gap: 20, overflow: "hidden", position: "relative",
                }}>
                    <div>
                        <div style={{ color: "#facc15", fontSize: 12, fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>Limited Time Offer</div>
                        <h3 style={{ color: "#fff", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, margin: "0 0 8px" }}>Accessories Starting at ₹299</h3>
                        <p style={{ color: "#94a3b8", fontSize: 14, margin: 0 }}>Cases, cables, chargers & more — gear up for less.</p>
                    </div>
                    <Link to="/accessories" className="btn btn-warning fw-bold px-4 py-2" style={{ borderRadius: 10 }}>
                        Shop Now <i className="bi bi-arrow-right" />
                    </Link>
                </div>
            </section>

            {/* ═══════════════════ BRANDS ═══════════════════ */}
            <section className="container-fluid px-3 px-lg-5 pb-5 text-center">
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 20 }}>Top Brands</h2>
                <div className="d-flex justify-content-center flex-wrap gap-3">
                    {BRANDS.map(({ name, color }) => (
                        <Link
                            key={name} to={`/shop?brand=${encodeURIComponent(name)}`}
                            style={{
                                width: 120, height: 50, background: "#fff", border: "1px solid #e2e8f0",
                                borderRadius: 12, fontWeight: 800, color, display: "flex", alignItems: "center",
                                justifyContent: "center", textDecoration: "none"
                            }}
                        >
                            {name}
                        </Link>
                    ))}
                </div>
            </section>

            <style>{`
                .fade-in { animation: fadeIn 0.8s ease-out forwards; }
                .fade-out { animation: fadeOut 0.8s ease-out forwards; }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
            `}</style>
        </div>
    );
}

function HeroSlideContent({ slide, active }) {
    return (
        <div className="container-fluid h-100 d-flex align-items-center px-3 px-lg-5">
            <div className="row w-100 align-items-center">
                <div className="col-12 col-lg-7">
                    <div style={{
                        display: "inline-block", background: (slide.accent || "#f97316") + "22",
                        color: slide.accent || "#f97316", padding: "6px 16px", borderRadius: 8,
                        fontSize: 12, fontWeight: 800, marginBottom: 24, letterSpacing: "0.1em"
                    }}>
                        {slide.badge}
                    </div>
                    <h1 style={{
                        fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900,
                        color: "#fff", lineHeight: 1.05, marginBottom: 24, whiteSpace: "pre-line",
                        letterSpacing: "-0.02em"
                    }}>
                        {slide.headline}
                    </h1>
                    <p style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#94a3b8", marginBottom: 40, lineHeight: 1.6, maxWidth: 500 }}>
                        {slide.sub}
                    </p>
                    <div className="d-flex align-items-center gap-4">
                        <Link 
                            to={slide.ctaLink || "/shop"} 
                            className="btn px-4 py-3" 
                            style={{ 
                                background: slide.accent || "#facc15", 
                                color: "#0f172a", 
                                fontWeight: 800, 
                                borderRadius: 12,
                                fontSize: 15,
                                border: "none"
                            }}
                        >
                            {slide.cta || "Shop Now"}
                        </Link>
                        {slide.tag && (
                            <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
                                <i className="bi bi-patch-check-fill text-warning me-2" />
                                {slide.tag}
                            </div>
                        )}
                    </div>
                </div>
                {(slide.img || slide.image) && (
                    <div className="col-lg-5 d-none d-lg-block text-end">
                        <div style={{ position: "relative", display: "inline-block" }}>
                            <div style={{
                                position: "absolute", inset: -20, borderRadius: "50%",
                                background: `radial-gradient(circle, ${(slide.accent || "#facc15")}22 0%, transparent 70%)`
                            }} />
                            <img 
                                src={slide.img || slide.image} 
                                alt="" 
                                style={{ 
                                    maxWidth: "100%", 
                                    maxHeight: 500, 
                                    objectFit: "contain",
                                    position: "relative",
                                    zIndex: 2,
                                    filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.4))"
                                }} 
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
