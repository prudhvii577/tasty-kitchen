import React from "react";

export const VegBadge = ({ isVeg = true, size = "md" }) => {
  const dimension = size === "sm" ? 14 : size === "lg" ? 18 : 16;

  if (isVeg) {
    return (
      <span
        className="veg-badge"
        style={{ width: `${dimension}px`, height: `${dimension}px` }}
        title="Pure Vegetarian"
        aria-label="Pure Vegetarian"
      >
        <span className="dot" style={{ width: `${dimension / 2}px`, height: `${dimension / 2}px` }} />
      </span>
    );
  }

  return (
    <span
      className="nonveg-badge"
      style={{ width: `${dimension}px`, height: `${dimension}px` }}
      title="Non-Vegetarian"
      aria-label="Non-Vegetarian"
    >
      <span
        className="triangle"
        style={{
          borderBottomWidth: `${dimension * 0.45}px`,
          borderLeftWidth: `${dimension * 0.25}px`,
          borderRightWidth: `${dimension * 0.25}px`
        }}
      />
    </span>
  );
};

export default VegBadge;
