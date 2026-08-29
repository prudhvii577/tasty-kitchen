import React from "react";
import { Star } from "lucide-react";

export const Rating = ({ value = 4.5, count, size = "md", showCount = true }) => {
  const numValue = Number(value) || 0;

  let colorClass = "rating-high";
  if (numValue < 3.8) {
    colorClass = "rating-low";
  } else if (numValue < 4.3) {
    colorClass = "rating-medium";
  }

  const iconSize = size === "sm" ? 12 : size === "lg" ? 16 : 14;

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
      <span
        className={`badge-rating ${colorClass}`}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "3px",
          padding: size === "sm" ? "2px 6px" : size === "lg" ? "4px 10px" : "3px 8px",
          fontSize: size === "sm" ? "0.75rem" : size === "lg" ? "0.95rem" : "0.82rem"
        }}
      >
        <span>{numValue.toFixed(1)}</span>
        <Star size={iconSize} fill="currentColor" stroke="none" />
      </span>
      {showCount && count && (
        <span style={{ color: "var(--gray-500)", fontSize: size === "sm" ? "0.75rem" : "0.85rem" }}>
          ({count > 999 ? `${(count / 1000).toFixed(1)}k+` : count})
        </span>
      )}
    </div>
  );
};

export default Rating;
