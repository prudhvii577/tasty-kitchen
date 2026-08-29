import React from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { VegBadge } from "../common/VegBadge";
import { Rating } from "../common/Rating";
import { QuantitySelector } from "../common/QuantitySelector";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { formatCurrency } from "../../utils/formatters";

export const FoodCard = ({ food, onSelectFood, layout = "horizontal" }) => {
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  const { addToast } = useToast();

  if (!food) return null;

  const currentQty = getItemQuantity(food.id);

  const handleAdd = (e) => {
    e.stopPropagation();
    const res = addToCart(food, 1);
    if (res && res.success) {
      addToast(`Added "${food.name}" to cart`, "success");
    }
  };

  const handleIncrease = () => {
    updateQuantity(food.id, currentQty + 1);
  };

  const handleDecrease = () => {
    updateQuantity(food.id, currentQty - 1);
  };

  const handleCardClick = () => {
    if (onSelectFood) {
      onSelectFood(food);
    }
  };

  // Vertical layout for Home Page trending grid
  if (layout === "vertical") {
    return (
      <div
        className="card card-clickable"
        onClick={handleCardClick}
        style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}
      >
        <div style={{ position: "relative", width: "100%", height: "170px", overflow: "hidden" }}>
          <img
            src={food.image}
            alt={food.name}
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div style={{ position: "absolute", top: "10px", left: "10px", backgroundColor: "var(--white)", padding: "3px 6px", borderRadius: "var(--radius-xs)", boxShadow: "var(--shadow-xs)" }}>
            <VegBadge isVeg={food.isVeg} size="sm" />
          </div>
          {food.isBestseller && (
            <span
              className="badge badge-warning"
              style={{ position: "absolute", bottom: "10px", left: "10px", fontSize: "0.72rem", padding: "2px 8px" }}
            >
              ★ Bestseller
            </span>
          )}
        </div>

        <div style={{ padding: "16px", display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "8px", marginBottom: "4px" }}>
            <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--gray-900)", lineHeight: 1.3 }}>
              {food.name}
            </h4>
          </div>

          <p style={{ fontSize: "0.8rem", color: "var(--gray-500)", marginBottom: "8px" }}>
            From {food.restaurantName}
          </p>

          <div style={{ marginBottom: "14px" }}>
            <Rating value={food.rating} count={food.ratingCount} size="sm" />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "auto",
              paddingTop: "10px",
              borderTop: "1px solid var(--gray-100)"
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
              <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--gray-900)" }}>
                {formatCurrency(food.price)}
              </span>
              {food.originalPrice && food.originalPrice > food.price && (
                <span style={{ fontSize: "0.82rem", color: "var(--gray-400)", textDecoration: "line-through" }}>
                  {formatCurrency(food.originalPrice)}
                </span>
              )}
            </div>

            {currentQty > 0 ? (
              <QuantitySelector
                quantity={currentQty}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                size="sm"
              />
            ) : (
              <button
                className="btn btn-primary btn-sm"
                onClick={handleAdd}
                style={{ padding: "6px 14px" }}
              >
                <Plus size={14} /> Add
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Horizontal layout for Menu listings
  return (
    <div
      className="card card-clickable"
      onClick={handleCardClick}
      style={{
        padding: "18px",
        display: "flex",
        justifyContent: "space-between",
        gap: "18px",
        alignItems: "flex-start",
        borderBottom: "1px solid var(--gray-200)"
      }}
    >
      {/* Left Info */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <VegBadge isVeg={food.isVeg} size="md" />
          {food.isBestseller && (
            <span className="badge badge-warning" style={{ fontSize: "0.7rem", padding: "1px 6px" }}>
              ★ Bestseller
            </span>
          )}
        </div>

        <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--gray-900)", marginTop: "2px" }}>
          {food.name}
        </h4>

        <div style={{ display: "flex", alignItems: "baseline", gap: "8px", margin: "2px 0" }}>
          <span style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--gray-900)" }}>
            {formatCurrency(food.price)}
          </span>
          {food.originalPrice && food.originalPrice > food.price && (
            <span style={{ fontSize: "0.85rem", color: "var(--gray-400)", textDecoration: "line-through" }}>
              {formatCurrency(food.originalPrice)}
            </span>
          )}
        </div>

        <div style={{ margin: "2px 0" }}>
          <Rating value={food.rating} count={food.ratingCount} size="sm" />
        </div>

        <p
          style={{
            fontSize: "0.84rem",
            color: "var(--gray-500)",
            lineHeight: 1.5,
            marginTop: "4px",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden"
          }}
        >
          {food.description}
        </p>

        {food.prepTime && (
          <span style={{ fontSize: "0.75rem", color: "var(--gray-400)", marginTop: "2px" }}>
            ⏱ Prep time: {food.prepTime} • {food.calories}
          </span>
        )}
      </div>

      {/* Right Image + Action Button */}
      <div
        style={{
          position: "relative",
          width: "128px",
          height: "110px",
          borderRadius: "var(--radius-md)",
          overflow: "hidden",
          flexShrink: 0,
          boxShadow: "var(--shadow-sm)"
        }}
      >
        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        <div
          style={{
            position: "absolute",
            bottom: "6px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 2,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
          }}
        >
          {currentQty > 0 ? (
            <QuantitySelector
              quantity={currentQty}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              size="sm"
            />
          ) : (
            <button
              className="btn btn-primary btn-sm"
              onClick={handleAdd}
              style={{
                padding: "5px 16px",
                fontSize: "0.82rem",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--white)",
                color: "var(--primary)",
                border: "1.5px solid var(--primary)",
                boxShadow: "none"
              }}
            >
              ADD
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
