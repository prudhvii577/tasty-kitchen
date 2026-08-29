import React, { useState } from "react";
import { Tag, Check, X, ArrowRight } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { formatCurrency } from "../../utils/formatters";

export const CouponBox = () => {
  const { appliedCoupon, applyCoupon, removeCoupon, subtotal } = useCart();
  const { addToast } = useToast();

  const [inputCode, setInputCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleApply = (e) => {
    e.preventDefault();
    if (!inputCode.trim()) return;

    setErrorMessage("");
    const result = applyCoupon(inputCode);
    if (result.success) {
      addToast(result.message, "success");
      setInputCode("");
    } else {
      setErrorMessage(result.message);
    }
  };

  const handleQuickApply = (code) => {
    setErrorMessage("");
    const result = applyCoupon(code);
    if (result.success) {
      addToast(result.message, "success");
    } else {
      setErrorMessage(result.message);
    }
  };

  const quickCodes = ["TASTY10", "FIRST50", "FREEDEL", "FESTIVE20"];

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "var(--white)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--gray-200)",
        marginBottom: "20px"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
        <Tag size={18} color="var(--primary)" />
        <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-900)" }}>
          Apply Coupons & Deals
        </h4>
      </div>

      {/* Applied State */}
      {appliedCoupon ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 16px",
            backgroundColor: "var(--success-light)",
            borderRadius: "var(--radius-md)",
            border: "1px solid #A7F3D0"
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ fontFamily: "monospace", fontWeight: 800, color: "#065F46", fontSize: "1rem" }}>
                {appliedCoupon.code}
              </span>
              <span style={{ fontSize: "0.78rem", backgroundColor: "#065F46", color: "var(--white)", padding: "1px 6px", borderRadius: "var(--radius-xs)", fontWeight: 700 }}>
                APPLIED
              </span>
            </div>
            <p style={{ fontSize: "0.82rem", color: "#047857", marginTop: "2px" }}>
              {appliedCoupon.title}
            </p>
          </div>

          <button
            onClick={() => {
              removeCoupon();
              addToast("Coupon removed", "info");
            }}
            style={{
              color: "var(--danger)",
              fontSize: "0.85rem",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}
          >
            <X size={15} /> Remove
          </button>
        </div>
      ) : (
        <>
          {/* Coupon Input Form */}
          <form onSubmit={handleApply} style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
            <input
              type="text"
              className={`form-input ${errorMessage ? "input-error" : ""}`}
              placeholder="Enter coupon code (e.g. TASTY10)"
              value={inputCode}
              onChange={(e) => {
                setInputCode(e.target.value.toUpperCase());
                if (errorMessage) setErrorMessage("");
              }}
              style={{ textTransform: "uppercase", letterSpacing: "0.04em", fontSize: "0.9rem" }}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!inputCode.trim()}
              style={{ padding: "0 20px" }}
            >
              Apply
            </button>
          </form>

          {errorMessage && (
            <p className="error-text" style={{ marginBottom: "12px" }}>
              {errorMessage}
            </p>
          )}

          {/* Quick Apply Chips */}
          <div>
            <span style={{ fontSize: "0.76rem", color: "var(--gray-400)", textTransform: "uppercase", fontWeight: 700, display: "block", marginBottom: "6px" }}>
              Popular Coupons
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {quickCodes.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleQuickApply(code)}
                  style={{
                    padding: "4px 10px",
                    borderRadius: "var(--radius-full)",
                    border: "1px dashed var(--primary)",
                    backgroundColor: "var(--primary-light)",
                    color: "var(--primary)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    fontFamily: "monospace"
                  }}
                >
                  +{code}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CouponBox;
