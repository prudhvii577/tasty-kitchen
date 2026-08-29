import React, { useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Bike,
  Store,
  ArrowRight,
  ShoppingBag,
  Sparkles
} from "lucide-react";
import { formatCurrency, formatDate } from "../utils/formatters";

export const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  // If no order found in route state, try loading the most recent order from localStorage
  const displayOrder =
    order ||
    (() => {
      try {
        const list = JSON.parse(localStorage.getItem("tasty_kitchen_orders") || "[]");
        return list[0] || null;
      } catch {
        return null;
      }
    })();

  if (!displayOrder) {
    return (
      <div className="main-content section-padding">
        <div className="container" style={{ textAlign: "center" }}>
          <h2>No recent order found</h2>
          <Link to="/" className="btn btn-primary" style={{ marginTop: "16px" }}>
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content section-padding-sm">
      <div className="container" style={{ maxWidth: "760px" }}>
        
        {/* Top Celebration Card */}
        <div
          className="card"
          style={{
            padding: "40px 24px",
            textAlign: "center",
            marginBottom: "28px",
            border: "1.5px solid #BBF7D0",
            background: "linear-gradient(180deg, #F0FDF4 0%, #FFFFFF 100%)",
            boxShadow: "var(--shadow-md)"
          }}
        >
          {/* Animated Success Badge */}
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              backgroundColor: "var(--success)",
              color: "var(--white)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px auto",
              boxShadow: "0 10px 25px rgba(16, 185, 129, 0.4)",
              animation: "scaleUp 0.4s ease-out"
            }}
          >
            <CheckCircle2 size={44} strokeWidth={2.4} />
          </div>

          <span
            className="badge badge-success"
            style={{ marginBottom: "12px", fontSize: "0.82rem", padding: "4px 12px" }}
          >
            ✓ ORDER CONFIRMED
          </span>

          <h1 style={{ fontSize: "2rem", fontWeight: 900, color: "var(--gray-900)", marginBottom: "8px" }}>
            Order Placed Successfully!
          </h1>

          <p style={{ color: "var(--gray-600)", fontSize: "0.98rem", maxWidth: "480px", margin: "0 auto 16px auto" }}>
            Thank you for ordering with Tasty Kitchen. The kitchen has received your order and is getting ready to prepare your meal.
          </p>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              backgroundColor: "var(--white)",
              borderRadius: "var(--radius-full)",
              border: "1px dashed var(--success)",
              fontWeight: 800,
              fontSize: "0.95rem",
              fontFamily: "monospace",
              color: "#065F46"
            }}
          >
            <span>Order ID:</span>
            <span>{displayOrder.id}</span>
          </div>
        </div>

        {/* Order Details & Tracking Preview */}
        <div
          className="card"
          style={{
            padding: "28px",
            border: "1px solid var(--gray-200)",
            marginBottom: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}
        >
          {/* Estimated Delivery Time */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "16px 20px",
              backgroundColor: "var(--primary-light)",
              borderRadius: "var(--radius-lg)",
              border: "1px solid #FFEDD5"
            }}
          >
            <Clock size={24} color="var(--primary)" />
            <div>
              <div style={{ fontWeight: 800, color: "var(--gray-900)", fontSize: "1rem" }}>
                Estimated Delivery: 30–40 mins
              </div>
              <div style={{ fontSize: "0.82rem", color: "var(--gray-600)" }}>
                Our delivery partner will reach your location shortly
              </div>
            </div>
          </div>

          {/* Restaurant & Address Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }} className="confirmation-grid">
            {/* Restaurant */}
            <div style={{ padding: "16px", backgroundColor: "var(--gray-50)", borderRadius: "var(--radius-md)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-400)", textTransform: "uppercase", marginBottom: "6px" }}>
                <Store size={14} color="var(--primary)" />
                <span>Restaurant</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.05rem", color: "var(--gray-900)" }}>
                {displayOrder.restaurantName}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--gray-500)", marginTop: "2px" }}>
                Order placed on {formatDate(displayOrder.date)}
              </div>
            </div>

            {/* Delivery Address */}
            <div style={{ padding: "16px", backgroundColor: "var(--gray-50)", borderRadius: "var(--radius-md)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-400)", textTransform: "uppercase", marginBottom: "6px" }}>
                <MapPin size={14} color="var(--primary)" />
                <span>Delivery Address</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--gray-900)" }}>
                {displayOrder.deliveryAddress?.name} ({displayOrder.deliveryAddress?.type || "Home"})
              </div>
              <div style={{ fontSize: "0.82rem", color: "var(--gray-600)", marginTop: "2px", lineHeight: 1.4 }}>
                {displayOrder.deliveryAddress?.house}, {displayOrder.deliveryAddress?.street}, {displayOrder.deliveryAddress?.city}
              </div>
            </div>
          </div>

          {/* Itemized Order List */}
          <div>
            <h4 style={{ fontSize: "1rem", fontWeight: 800, marginBottom: "12px", color: "var(--gray-900)" }}>
              Ordered Items ({displayOrder.items?.length})
            </h4>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {displayOrder.items?.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: "1px solid var(--gray-100)",
                    fontSize: "0.9rem"
                  }}
                >
                  <div>
                    <strong style={{ color: "var(--primary)" }}>{item.quantity}x</strong> {item.name}
                  </div>
                  <div style={{ fontWeight: 700, color: "var(--gray-900)" }}>
                    {formatCurrency(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: "14px",
                marginTop: "10px",
                borderTop: "2px solid var(--gray-200)"
              }}
            >
              <div>
                <span style={{ fontSize: "1rem", fontWeight: 800 }}>Grand Total Paid</span>
                <span style={{ display: "block", fontSize: "0.76rem", color: "var(--gray-500)" }}>
                  Via {displayOrder.paymentMethod}
                </span>
              </div>
              <span style={{ fontSize: "1.35rem", fontWeight: 900, color: "var(--primary)" }}>
                {formatCurrency(displayOrder.grandTotal)}
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: "flex", gap: "14px", marginTop: "8px", flexWrap: "wrap" }}>
            <Link
              to={`/orders/${displayOrder.id}`}
              className="btn btn-primary btn-lg"
              style={{ flex: 1, minWidth: "220px" }}
            >
              <Bike size={20} />
              <span>Track Order Live</span>
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/restaurants"
              className="btn btn-outline-gray btn-lg"
              style={{ flex: 1, minWidth: "200px" }}
            >
              <ShoppingBag size={18} />
              <span>Continue Browsing</span>
            </Link>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 600px) {
          .confirmation-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default OrderConfirmation;
