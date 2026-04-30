import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppProviders from "./context/AppProviders";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ShopPage from "./pages/ShopPage";
import MobilesPage from "./pages/MobilesPage";
import AccessoriesPage from "./pages/AccessoriesPage";
import CasesListingPage from "./pages/CasesListingPage";
import SearchPage from "./pages/SearchPage";
import ProductDetail from "./pages/ProductDetail";
import CaseDetail from "./pages/CaseDetail";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/WishlistPage";
import CheckoutPage from "./pages/CheckoutPage";
import LoginPage from "./pages/LoginPage";
import OrdersPage from "./pages/OrdersPage";
import ProfilePage from "./pages/ProfilePage";
import HomePage from "./admin/pages/HomePage";
import { useContext, useEffect } from "react";
import { storeContext } from "./contextAPI/AuthContext";
import AuthGuard from "./routes/AuthGuard";


// 404 Component
function NotFound() {
  return (
    <div
      style={{
        minHeight: "70vh",
        fontFamily: "'DM Sans', system-ui, sans-serif",
        background: "#f8fafc",
      }}
      className="d-flex flex-column align-items-center justify-content-center px-3"
    >
      <h1 style={{ fontSize: 72, fontWeight: 800, color: "#e2e8f0" }}>404</h1>
      <p style={{ color: "#64748b", marginBottom: 20 }}>
        This page does not exist.
      </p>
      <Link
        to="/"
        className="btn btn-dark"
        style={{ borderRadius: 10, fontWeight: 600 }}
      >
        Back to home
      </Link>
    </div>
  );
}

// Main App Layout Logic
function AppShell() {
  const location = useLocation();
  const { user } = useContext(storeContext);

  // FIXED: Defined the hideNavbar variable properly
  const hideNavbar = location.pathname.startsWith("/admin");

  useEffect(() => {
    if (user) console.log("Current user role:", user.role);
  }, [user]);

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/mobiles" element={<MobilesPage />} />
        <Route path="/accessories" element={<AccessoriesPage />} />
        <Route path="/cases" element={<CasesListingPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/case/:id" element={<CaseDetail />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route
          path="/login"
          element={
            <AuthGuard>
              <LoginPage />
            </AuthGuard>
          }
        />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        {/* ADMIN ROUTES */}
        <Route path="/admin/*" element={<HomePage />} />

        {/* Redirects & Fallbacks */}
        <Route
          path="/category/electronics"
          element={<Navigate to="/shop" replace />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

// Root Component
export default function App() {
  return (
    <AppProviders>
      <AppShell />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </AppProviders>
  );
}
