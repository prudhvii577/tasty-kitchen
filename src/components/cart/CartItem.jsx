import React from "react";
import { VegBadge } from "../common/VegBadge";
import { QuantitySelector } from "../common/QuantitySelector";
import { Trash2 } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

export const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  if (!item) return null;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 0",
        borderBottom: "1px solid var(--gray-100)",
        gap: "16px"
      }}
    >
      {/* Left Thumbnail & Title */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
        <img
          src={item.image}
          alt={item.name}
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "var(--radius-md)",
            objectFit: "cover",
            flexShrink: 0
          }}
        />

        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "2px" }}>
            <VegBadge isVeg={item.isVeg} size="sm" />
            <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--gray-900)" }}>
              {item.name}
            </h4>
          </div>
          <span style={{ fontSize: "0.82rem", color: "var(--gray-500)" }}>
            {formatCurrency(item.price)} each
          </span>
        </div>
      </div>

      {/* Right Quantity & Total Price */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <QuantitySelector
          quantity={item.quantity}
          onIncrease={() => onUpdateQuantity(item.id, item.quantity + 1)}
          onDecrease={() => onUpdateQuantity(item.id, item.quantity - 1)}
          size="sm"
        />

        <span style={{ minWidth: "60px", textAlign: "right", fontWeight: 800, fontSize: "0.95rem", color: "var(--gray-900)" }}>
          {formatCurrency(item.price * item.quantity)}
        </span>

        <button
          onClick={() => onRemove(item.id)}
          style={{ color: "var(--gray-400)", padding: "4px", transition: "color var(--transition-fast)" }}
          aria-label="Remove item"
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--danger)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--gray-400)")}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
