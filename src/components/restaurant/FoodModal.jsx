import React, { useState } from "react";
import { Modal } from "../common/Modal";
import { VegBadge } from "../common/VegBadge";
import { Rating } from "../common/Rating";
import { QuantitySelector } from "../common/QuantitySelector";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { formatCurrency } from "../../utils/formatters";
import { Plus, Clock, Flame, Utensils } from "lucide-react";

export const FoodModal = ({ food, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const { addToast } = useToast();
  const [quantity, setQuantity] = useState(1);

  if (!food) return null;

  const handleAddToCart = () => {
    const res = addToCart(food, quantity);
    if (res && res.success) {
      addToast(`Added ${quantity}x "${food.name}" to cart!`, "success");
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="600px">
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {/* Large Image Header */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "240px",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden"
          }}
        >
          <img
            src={food.image}
            alt={food.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              top: "14px",
              left: "14px",
              backgroundColor: "var(--white)",
              padding: "4px 8px",
              borderRadius: "var(--radius-xs)",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            <VegBadge isVeg={food.isVeg} size="md" />
          </div>
        </div>

        {/* Title & Metadata */}
        <div>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "10px", marginBottom: "6px" }}>
            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--gray-900)" }}>
              {food.name}
            </h2>
            <Rating value={food.rating} count={food.ratingCount} size="md" />
          </div>

          <div style={{ fontSize: "0.88rem", color: "var(--gray-500)", marginBottom: "12px" }}>
            By <strong style={{ color: "var(--gray-800)" }}>{food.restaurantName}</strong>
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "14px" }}>
            <span style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--primary)" }}>
              {formatCurrency(food.price)}
            </span>
            {food.originalPrice && food.originalPrice > food.price && (
              <span style={{ fontSize: "1rem", color: "var(--gray-400)", textDecoration: "line-through" }}>
                {formatCurrency(food.originalPrice)}
              </span>
            )}
          </div>

          <p style={{ fontSize: "0.92rem", color: "var(--gray-600)", lineHeight: 1.6, marginBottom: "16px" }}>
            {food.description}
          </p>

          {/* Quick Badges */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
            {food.prepTime && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 12px",
                  backgroundColor: "var(--gray-100)",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.82rem",
                  color: "var(--gray-700)",
                  fontWeight: 600
                }}
              >
                <Clock size={14} color="var(--primary)" />
                <span>{food.prepTime} prep</span>
              </div>
            )}
            {food.calories && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 12px",
                  backgroundColor: "var(--gray-100)",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.82rem",
                  color: "var(--gray-700)",
                  fontWeight: 600
                }}
              >
                <Flame size={14} color="var(--danger)" />
                <span>{food.calories}</span>
              </div>
            )}
          </div>

          {/* Ingredients list */}
          {food.ingredients && food.ingredients.length > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.9rem", fontWeight: 700, color: "var(--gray-800)", marginBottom: "8px" }}>
                <Utensils size={15} color="var(--primary)" />
                <span>Key Ingredients</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {food.ingredients.map((ing, idx) => (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: "var(--gray-100)",
                      padding: "4px 10px",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.8rem",
                      color: "var(--gray-700)"
                    }}
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Add Action */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: "16px",
              borderTop: "1px solid var(--gray-200)",
              gap: "16px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--gray-700)" }}>
                Quantity:
              </span>
              <QuantitySelector
                quantity={quantity}
                onIncrease={() => setQuantity((q) => q + 1)}
                onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
              />
            </div>

            <button
              className="btn btn-primary btn-lg"
              onClick={handleAddToCart}
              style={{ flex: 1, maxWidth: "240px" }}
            >
              Add {formatCurrency(food.price * quantity)}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default FoodModal;
