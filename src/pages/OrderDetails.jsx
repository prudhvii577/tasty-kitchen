import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Store,
  MapPin,
  Clock,
  Phone,
  ShieldCheck,
  Bike,
  RotateCcw,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { OrderTimeline } from "../components/tracking/OrderTimeline";
import { EmptyState } from "../components/common/EmptyState";
import { formatCurrency, formatDate } from "../utils/formatters";
import { useToast } from "../context/ToastContext";

export const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("tasty_kitchen_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const order = orders.find((o) => o.id === id);

  // Status simulation progression
  const stageMap = {
    "Order Placed": 0,
    "Confirmed": 1,
    "Preparing": 2,
    "Out for Delivery": 3,
    "Delivered": 4
  };

  const [currentStep, setCurrentStep] = useState(
    order?.status ? stageMap[order.status] ?? 2 : 2
  );

  const stageNames = [
    "Order Placed",
    "Confirmed",
    "Preparing",
    "Out for Delivery",
    "Delivered"
  ];

  const handleAdvanceStep = () => {
    if (currentStep < 4) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      const newStatus = stageNames[nextStep];

      // Update in localStorage
      const updatedOrders = orders.map((o) =>
        o.id === id ? { ...o, status: newStatus } : o
      );
      setOrders(updatedOrders);
      localStorage.setItem("tasty_kitchen_orders", JSON.stringify(updatedOrders));

      addToast(`Order status updated to: "${newStatus}"`, "success");
    }
  };

  if (!order) {
    return (
      <div className="main-content section-padding">
        <div className="container">
          <EmptyState
            icon={AlertCircle}
            title="Order Not Found"
            description="We couldn't locate this order in your history."
            actionText="View All Orders"
            actionLink="/orders"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="main-content section-padding-sm">
      <div className="container" style={{ maxWidth: "880px" }}>
        
        {/* Top Navigation */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "24px" }}>
          <button
            onClick={() => navigate("/orders")}
            style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--gray-700)", fontWeight: 600, fontSize: "0.9rem" }}
          >
            <ArrowLeft size={18} /> Back to Orders
          </button>
        </div>

        {/* Order Header Card */}
        <div
          className="card"
          style={{
            padding: "24px",
            border: "1px solid var(--gray-200)",
            marginBottom: "28px"
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--gray-900)" }}>
                  Order #{order.id}
                </h1>
                <span className="badge badge-primary">{stageNames[currentStep]}</span>
              </div>
              <p style={{ color: "var(--gray-500)", fontSize: "0.85rem" }}>
                Placed on {formatDate(order.date)}
              </p>
            </div>

            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "1.35rem", fontWeight: 900, color: "var(--primary)" }}>
                {formatCurrency(order.grandTotal)}
              </div>
              <div style={{ fontSize: "0.78rem", color: "var(--gray-500)" }}>
                Payment: {order.paymentMethod}
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column: Live Tracking Timeline (Left) + Delivery & Items Details (Right) */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px" }} className="tracking-layout">
          
          {/* LEFT: Timeline */}
          <div>
            <OrderTimeline
              currentStep={currentStep}
              onAdvanceStep={currentStep < 4 ? handleAdvanceStep : null}
            />

            {/* Delivery Executive Card */}
            {currentStep >= 3 && (
              <div
                className="card"
                style={{
                  padding: "20px",
                  marginTop: "20px",
                  border: "1px solid #BBF7D0",
                  backgroundColor: "var(--success-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                    alt="Delivery partner"
                    style={{ width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover" }}
                  />
                  <div>
                    <div style={{ fontWeight: 800, color: "#065F46", fontSize: "0.95rem" }}>
                      Suresh Kumar
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "#047857" }}>
                      Tasty Delivery Partner • ★ 4.9
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => addToast("Calling Suresh Kumar (+91 98450 12345)...", "info")}
                  className="btn btn-sm"
                  style={{
                    backgroundColor: "var(--success)",
                    color: "var(--white)",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  <Phone size={14} /> Call
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: Restaurant & Items & Address */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            
            {/* Restaurant Recap */}
            <div className="card" style={{ padding: "20px", border: "1px solid var(--gray-200)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <Store size={18} color="var(--primary)" />
                <h4 style={{ fontSize: "1.05rem", fontWeight: 800 }}>{order.restaurantName}</h4>
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--gray-500)" }}>
                Kitchen confirmed order and assigned delivery hub.
              </p>
            </div>

            {/* Delivery Address */}
            <div className="card" style={{ padding: "20px", border: "1px solid var(--gray-200)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <MapPin size={18} color="var(--primary)" />
                <h4 style={{ fontSize: "1.05rem", fontWeight: 800 }}>Delivery Location</h4>
              </div>
              <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--gray-800)" }}>
                {order.deliveryAddress?.name} ({order.deliveryAddress?.type || "Home"})
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--gray-600)", marginTop: "2px", lineHeight: 1.4 }}>
                {order.deliveryAddress?.house}, {order.deliveryAddress?.street}, {order.deliveryAddress?.city} - {order.deliveryAddress?.pincode}
              </p>
              <div style={{ fontSize: "0.78rem", color: "var(--gray-500)", marginTop: "4px" }}>
                Phone: {order.deliveryAddress?.phone}
              </div>
            </div>

            {/* Items Summary */}
            <div className="card" style={{ padding: "20px", border: "1px solid var(--gray-200)" }}>
              <h4 style={{ fontSize: "1.05rem", fontWeight: 800, marginBottom: "12px" }}>
                Order Items ({order.items?.length})
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {order.items?.map((item, idx) => (
                  <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem" }}>
                    <span><strong style={{ color: "var(--primary)" }}>{item.quantity}x</strong> {item.name}</span>
                    <span style={{ fontWeight: 600 }}>{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid var(--gray-100)", paddingTop: "12px", marginTop: "12px", display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "0.95rem" }}>
                <span>Total Paid</span>
                <span style={{ color: "var(--primary)" }}>{formatCurrency(order.grandTotal)}</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .tracking-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default OrderDetails;
