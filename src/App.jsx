import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// Layout & Common Components
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import MobileNav from "./components/common/MobileNav";
import Toast from "./components/common/Toast";
import Modal from "./components/common/Modal";

// Contexts
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { CartProvider, useCart } from "./context/CartContext";

// Pages
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import RestaurantDetails from "./pages/RestaurantDetails";
import SearchResults from "./pages/SearchResults";
import FoodDetails from "./pages/FoodDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import Favorites from "./pages/Favorites";
import Offers from "./pages/Offers";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Scroll to top helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Global Cart Conflict Modal Listener
function CartConflictModal() {
  const { conflictModalData, setConflictModalData, addToCart } = useCart();

  if (!conflictModalData) return null;

  const handleConfirmReplace = () => {
    addToCart(conflictModalData.newItem, conflictModalData.newQuantity, true);
  };

  return (
    <Modal
      isOpen={Boolean(conflictModalData)}
      onClose={() => setConflictModalData(null)}
      title="Replace Cart Items?"
      maxWidth="460px"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <p style={{ fontSize: "0.95rem", color: "var(--gray-700)", lineHeight: 1.5 }}>
          Your cart contains items from{" "}
          <strong style={{ color: "var(--gray-900)" }}>
            {conflictModalData.currentRestaurantName}
          </strong>
          . Do you want to discard your current cart and add dishes from{" "}
          <strong style={{ color: "var(--primary)" }}>
            {conflictModalData.newRestaurantName}
          </strong>
          ?
        </p>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "10px" }}>
          <button
            type="button"
            className="btn btn-outline-gray"
            onClick={() => setConflictModalData(null)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleConfirmReplace}
          >
            Discard & Add
          </button>
        </div>
      </div>
    </Modal>
  );
}

function AppContent() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/restaurants/:id" element={<RestaurantDetails />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/food/:id" element={<FoodDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:id" element={<OrderDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <MobileNav />
      <Toast />
      <CartConflictModal />
    </>
  );
}

export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <FavoritesProvider>
          <CartProvider>
            <AppContent />
          </CartProvider>
        </FavoritesProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
