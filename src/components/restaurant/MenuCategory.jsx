import React from "react";
import { FoodCard } from "../cards/FoodCard";

export const MenuCategory = ({ title, items = [], onSelectFood }) => {
  if (!items || items.length === 0) return null;

  return (
    <div style={{ marginBottom: "36px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "16px",
          paddingBottom: "8px",
          borderBottom: "2px solid var(--gray-200)"
        }}
      >
        <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--gray-900)" }}>
          {title}
        </h3>
        <span
          style={{
            backgroundColor: "var(--gray-100)",
            color: "var(--gray-600)",
            padding: "2px 8px",
            borderRadius: "var(--radius-full)",
            fontSize: "0.78rem",
            fontWeight: 700
          }}
        >
          {items.length}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {items.map((food) => (
          <FoodCard key={food.id} food={food} onSelectFood={onSelectFood} layout="horizontal" />
        ))}
      </div>
    </div>
  );
};

export default MenuCategory;
