import React from "react";
import { formatCurrency } from "../../utils/formatters";
import { Info, Sparkles } from "lucide-react";

export const BillDetails = ({
  subtotal = 0,
  deliveryFee = 40,
  taxes = 0,
  discount = 0,
  grandTotal = 0,
  appliedCoupon = null
}) => {
  return (
    <div
      style={{
        backgroundColor: "var(--white)",
        borderRadius: "var(--radius-lg)",
        padding: "20px",
        border: "1px solid var(--gray-200)",
        display: "flex",
        flexDirection: "column",
        gap: "14px"
      }}
    >
      <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--gray-900)", paddingBottom: "8px", borderBottom: "1px solid var(--gray-100)" }}>
        Bill Details
      </h4>

      {/* Subtotal */}
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", color: "var(--gray-700)" }}>
        <span>Item Total (Subtotal)</span>
        <span style={{ fontWeight: 600 }}>{formatCurrency(subtotal)}</span>
      </div>

      {/* Delivery Fee */}
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", color: "var(--gray-700)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>Delivery Partner Fee</span>
          {subtotal >= 500 && (
            <span style={{ fontSize: "0.72rem", backgroundColor: "var(--success-light)", color: "var(--success)", padding: "1px 6px", borderRadius: "var(--radius-xs)", fontWeight: 700 }}>
              FREE
            </span>
          )}
        </div>
        <span style={{ fontWeight: 600, color: deliveryFee === 0 ? "var(--success)" : "inherit" }}>
          {deliveryFee === 0 ? "FREE" : formatCurrency(deliveryFee)}
        </span>
      </div>

      {/* Taxes (GST) */}
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", color: "var(--gray-700)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>Taxes & Restaurant Charges (5%)</span>
        </div>
        <span style={{ fontWeight: 600 }}>{formatCurrency(taxes)}</span>
      </div>

      {/* Discount if any */}
      {discount > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.9rem",
            color: "var(--success)",
            fontWeight: 700
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Sparkles size={14} />
            <span>Coupon Discount ({appliedCoupon?.code})</span>
          </div>
          <span>-{formatCurrency(discount)}</span>
        </div>
      )}

      {/* Grand Total Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: "14px",
          borderTop: "2px solid var(--gray-200)",
          marginTop: "4px"
        }}
      >
        <div>
          <div style={{ fontSize: "1.1rem", fontWeight: 900, color: "var(--gray-900)" }}>
            To Pay
          </div>
          <div style={{ fontSize: "0.76rem", color: "var(--gray-400)" }}>
            Inclusive of all taxes
          </div>
        </div>

        <div style={{ fontSize: "1.45rem", fontWeight: 900, color: "var(--primary)" }}>
          {formatCurrency(grandTotal)}
        </div>
      </div>
    </div>
  );
};

export default BillDetails;
