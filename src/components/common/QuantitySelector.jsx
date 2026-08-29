import React from "react";
import { Plus, Minus } from "lucide-react";

export const QuantitySelector = ({
  quantity = 1,
  onIncrease,
  onDecrease,
  min = 0,
  max = 99,
  size = "md"
}) => {
  const isSm = size === "sm";

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        backgroundColor: "var(--white)",
        border: "1.5px solid var(--primary)",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        boxShadow: "0 2px 6px rgba(255, 82, 0, 0.15)",
        height: isSm ? "30px" : "36px"
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDecrease();
        }}
        disabled={quantity <= min}
        style={{
          width: isSm ? "28px" : "34px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--primary)",
          fontWeight: 700,
          transition: "background var(--transition-fast)"
        }}
        aria-label="Decrease quantity"
      >
        <Minus size={isSm ? 13 : 15} strokeWidth={2.5} />
      </button>

      <span
        style={{
          minWidth: isSm ? "22px" : "28px",
          textAlign: "center",
          fontWeight: 700,
          fontSize: isSm ? "0.85rem" : "0.95rem",
          color: "var(--primary)",
          userSelect: "none"
        }}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onIncrease();
        }}
        disabled={quantity >= max}
        style={{
          width: isSm ? "28px" : "34px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--primary)",
          fontWeight: 700,
          transition: "background var(--transition-fast)"
        }}
        aria-label="Increase quantity"
      >
        <Plus size={isSm ? 13 : 15} strokeWidth={2.5} />
      </button>
    </div>
  );
};

export default QuantitySelector;
