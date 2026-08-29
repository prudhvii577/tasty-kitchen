import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Package, Clock, ArrowRight, RotateCcw, CheckCircle2 } from "lucide-react";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

export const OrderCard = ({ order }) => {
  const navigate = useNavigate();
  const { addToCart, clearCart } = useCart();
  const { addToast } = useToast();

  if (!order) return null;

  const getStatusBadge = (status) => {
    switch (status) {
      case "Delivered":
        return <span className="badge badge-success">✓ Delivered</span>;
      case "Out for Delivery":
        return <span className="badge badge-warning">🚚 Out for Delivery</span>;
      case "Preparing":
        return <span className="badge badge-warning">👨‍🍳 Preparing</span>;
      case "Confirmed":
        return <span className="badge badge-primary">👍 Confirmed</span>;
      default:
        return <span className="badge badge-primary">⏱ Order Placed</span>;
    }
  };

  const handleReorder = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (order.items && order.items.length > 0) {
      clearCart();
      order.items.forEach((item, index) => {
        addToCart(item, item.quantity, index === 0);
      });
      addToast(`Reordered ${order.items.length} items from "${order.restaurantName}"`, "success");
      navigate("/cart");
    }
  };

  return (
    <div
      className="card"
      style={{
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        border: "1px solid var(--gray-200)"
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "10px",
          paddingBottom: "14px",
          borderBottom: "1px solid var(--gray-100)"
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <span style={{ fontFamily: "monospace", fontWeight: 800, fontSize: "0.95rem", color: "var(--gray-900)" }}>
              {order.id}
            </span>
            {getStatusBadge(order.status)}
          </div>
          <h4 style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--gray-900)" }}>
            {order.restaurantName}
          </h4>
          <span style={{ fontSize: "0.8rem", color: "var(--gray-400)" }}>
            Placed on {formatDate(order.date)}
          </span>
        </div>

        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--gray-900)" }}>
            {formatCurrency(order.grandTotal)}
          </div>
          <div style={{ fontSize: "0.78rem", color: "var(--gray-500)" }}>
            Paid via {order.paymentMethod || "UPI"}
          </div>
        </div>
      </div>

      {/* Items List Summary */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {order.items &&
          order.items.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: "0.88rem",
                color: "var(--gray-700)"
              }}
            >
              <span>
                <strong style={{ color: "var(--primary)" }}>{item.quantity}x</strong> {item.name}
              </span>
              <span style={{ fontWeight: 600 }}>{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
      </div>

      {/* Footer Actions */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "14px",
          borderTop: "1px solid var(--gray-100)",
          flexWrap: "wrap",
          gap: "10px"
        }}
      >
        <button
          onClick={handleReorder}
          className="btn btn-outline btn-sm"
          style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          <RotateCcw size={14} /> Reorder
        </button>

        <Link
          to={`/orders/${order.id}`}
          className="btn btn-primary btn-sm"
          style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          <span>Track Order</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default OrderCard;
