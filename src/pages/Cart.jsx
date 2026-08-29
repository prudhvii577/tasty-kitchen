import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  ArrowRight,
  Trash2,
  Store,
  FileText,
  ShieldCheck,
  Sparkles,
  AlertTriangle
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { CartItem } from "../components/cart/CartItem";
import { CouponBox } from "../components/cart/CouponBox";
import { BillDetails } from "../components/cart/BillDetails";
import { EmptyState } from "../components/common/EmptyState";
import { formatCurrency } from "../utils/formatters";

export const Cart = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    restaurant,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    taxes,
    discount,
    grandTotal,
    appliedCoupon
  } = useCart();
  const { addToast } = useToast();

  const [cookingNote, setCookingNote] = useState("");

  if (cartItems.length === 0) {
    return (
      <div className="main-content section-padding">
        <div className="container">
          <EmptyState
            icon={ShoppingBag}
            title="Your Cart is Empty"
            description="Looks like you haven't added any mouth-watering dishes yet. Explore our top-rated restaurants and fill up your cart!"
            actionText="Explore Restaurants"
            actionLink="/restaurants"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="main-content section-padding-sm">
      <div className="container">
        
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h1 style={{ fontSize: "1.85rem", fontWeight: 800, color: "var(--gray-900)" }}>
              Your Food Cart
            </h1>
            <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>
              Ordering {cartItems.length} {cartItems.length === 1 ? "item" : "items"} from{" "}
              <strong style={{ color: "var(--gray-800)" }}>{restaurant?.name}</strong>
            </p>
          </div>

          <button
            onClick={() => {
              clearCart();
              addToast("Cart cleared", "info");
            }}
            className="btn btn-outline-gray btn-sm"
            style={{ color: "var(--danger)", borderColor: "#FECACA" }}
          >
            <Trash2 size={14} /> Clear Cart
          </button>
        </div>

        {/* 2-Column Grid: Items & Notes (Left) + Coupons & Bill Summary (Right) */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "32px", alignItems: "flex-start" }} className="cart-layout">
          
          {/* LEFT COLUMN: Items List & Cooking Notes */}
          <div>
            {/* Restaurant Info Bar */}
            {restaurant && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 20px",
                  backgroundColor: "var(--white)",
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid var(--gray-200)",
                  marginBottom: "20px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "8px",
                      backgroundColor: "var(--primary-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--primary)"
                    }}
                  >
                    <Store size={18} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--gray-900)" }}>
                      {restaurant.name}
                    </h3>
                    <span style={{ fontSize: "0.78rem", color: "var(--gray-400)" }}>
                      Live kitchen order
                    </span>
                  </div>
                </div>

                <Link
                  to={`/restaurants/${restaurant.id}`}
                  className="btn btn-ghost btn-sm"
                  style={{ color: "var(--primary)", fontWeight: 700 }}
                >
                  + Add More Items
                </Link>
              </div>
            )}

            {/* Cart Items Card */}
            <div
              className="card"
              style={{
                padding: "20px 24px",
                marginBottom: "20px",
                border: "1px solid var(--gray-200)"
              }}
            >
              <h4 style={{ fontSize: "1.05rem", fontWeight: 800, marginBottom: "8px", color: "var(--gray-900)" }}>
                Selected Dishes
              </h4>

              <div>
                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </div>
            </div>

            {/* Cooking & Delivery Note */}
            <div
              className="card"
              style={{
                padding: "20px 24px",
                border: "1px solid var(--gray-200)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                <FileText size={18} color="var(--primary)" />
                <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-900)" }}>
                  Cooking or Delivery Instructions (Optional)
                </h4>
              </div>
              <textarea
                className="form-textarea"
                rows={2}
                placeholder="e.g. Please make it less spicy, leave at door, don't ring bell..."
                value={cookingNote}
                onChange={(e) => setCookingNote(e.target.value)}
                style={{ fontSize: "0.88rem", minHeight: "70px" }}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Coupon Box & Bill Details & Checkout Button */}
          <div>
            {/* Promo Coupons */}
            <CouponBox />

            {/* Itemized Bill */}
            <BillDetails
              subtotal={subtotal}
              deliveryFee={deliveryFee}
              taxes={taxes}
              discount={discount}
              grandTotal={grandTotal}
              appliedCoupon={appliedCoupon}
            />

            {/* Checkout Action Button */}
            <div style={{ marginTop: "20px" }}>
              <button
                className="btn btn-primary btn-lg btn-block"
                onClick={() => navigate("/checkout")}
                style={{
                  padding: "16px",
                  fontSize: "1.05rem",
                  boxShadow: "0 6px 20px rgba(255, 82, 0, 0.4)"
                }}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Safe Delivery Promise */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px",
                backgroundColor: "var(--white)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--gray-200)",
                marginTop: "16px",
                fontSize: "0.82rem",
                color: "var(--gray-600)"
              }}
            >
              <ShieldCheck size={20} color="var(--success)" style={{ flexShrink: 0 }} />
              <span>Safe, contactless delivery with sanitized packaging protocols.</span>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .cart-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Cart;
