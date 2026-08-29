import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Clock,
  Flame,
  Utensils,
  Plus,
  ArrowLeft,
  Store,
  Sparkles
} from "lucide-react";
import { foods } from "../data/foods";
import { restaurants } from "../data/restaurants";
import { VegBadge } from "../components/common/VegBadge";
import { Rating } from "../components/common/Rating";
import { QuantitySelector } from "../components/common/QuantitySelector";
import { FoodCard } from "../components/cards/FoodCard";
import { EmptyState } from "../components/common/EmptyState";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatCurrency } from "../utils/formatters";

export const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, getItemQuantity, updateQuantity } = useCart();
  const { addToast } = useToast();

  const [quantity, setQuantity] = useState(1);

  const food = foods.find((f) => f.id === id);

  if (!food) {
    return (
      <div className="main-content section-padding">
        <div className="container">
          <EmptyState
            title="Dish Not Found"
            description="The food item you are looking for is no longer available in our menu."
            actionText="Browse Popular Dishes"
            actionLink="/search"
          />
        </div>
      </div>
    );
  }

  const restaurant = restaurants.find((r) => r.id === food.restaurantId);
  const relatedFoods = foods
    .filter((f) => f.categoryId === food.categoryId && f.id !== food.id)
    .slice(0, 4);

  const currentCartQty = getItemQuantity(food.id);

  const handleAddToCart = () => {
    const res = addToCart(food, quantity);
    if (res && res.success) {
      addToast(`Added ${quantity}x "${food.name}" to cart!`, "success");
    }
  };

  return (
    <div className="main-content section-padding-sm">
      <div className="container" style={{ maxWidth: "1000px" }}>
        
        {/* Breadcrumb & Back */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "var(--gray-500)", marginBottom: "24px" }}>
          <button
            onClick={() => navigate(-1)}
            style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--gray-700)", fontWeight: 600 }}
          >
            <ArrowLeft size={16} /> Back
          </button>
          <span>/</span>
          <Link to="/" style={{ color: "var(--gray-500)" }}>Home</Link>
          <ChevronRight size={14} />
          {restaurant && (
            <>
              <Link to={`/restaurants/${restaurant.id}`} style={{ color: "var(--gray-500)" }}>
                {restaurant.name}
              </Link>
              <ChevronRight size={14} />
            </>
          )}
          <span style={{ color: "var(--primary)", fontWeight: 600 }}>{food.name}</span>
        </div>

        {/* Main Dish Details Card */}
        <div
          className="card"
          style={{
            padding: "32px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "36px",
            alignItems: "center",
            marginBottom: "48px"
          }}
        >
          {/* Left Image */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "320px",
              borderRadius: "var(--radius-xl)",
              overflow: "hidden",
              boxShadow: "var(--shadow-md)"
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
                top: "16px",
                left: "16px",
                backgroundColor: "var(--white)",
                padding: "4px 8px",
                borderRadius: "var(--radius-xs)",
                boxShadow: "var(--shadow-sm)"
              }}
            >
              <VegBadge isVeg={food.isVeg} size="md" />
            </div>
            {food.isBestseller && (
              <span
                className="badge badge-warning"
                style={{ position: "absolute", bottom: "16px", left: "16px", fontSize: "0.8rem", padding: "4px 10px" }}
              >
                ★ Bestseller
              </span>
            )}
          </div>

          {/* Right Info & Actions */}
          <div>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "10px", marginBottom: "8px" }}>
              <h1 style={{ fontSize: "1.85rem", fontWeight: 900, color: "var(--gray-900)", lineHeight: 1.2 }}>
                {food.name}
              </h1>
              <Rating value={food.rating} count={food.ratingCount} size="md" />
            </div>

            {restaurant && (
              <Link
                to={`/restaurants/${restaurant.id}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.92rem",
                  fontWeight: 600,
                  color: "var(--primary)",
                  marginBottom: "16px"
                }}
              >
                <Store size={16} /> From {restaurant.name}
              </Link>
            )}

            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "18px" }}>
              <span style={{ fontSize: "1.6rem", fontWeight: 900, color: "var(--gray-900)" }}>
                {formatCurrency(food.price)}
              </span>
              {food.originalPrice && food.originalPrice > food.price && (
                <span style={{ fontSize: "1.1rem", color: "var(--gray-400)", textDecoration: "line-through" }}>
                  {formatCurrency(food.originalPrice)}
                </span>
              )}
            </div>

            <p style={{ fontSize: "0.95rem", color: "var(--gray-600)", lineHeight: 1.6, marginBottom: "20px" }}>
              {food.description}
            </p>

            {/* Quick Meta */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "24px" }}>
              {food.prepTime && (
                <span className="badge badge-primary" style={{ padding: "6px 12px", fontSize: "0.82rem" }}>
                  <Clock size={14} /> {food.prepTime} Preparation
                </span>
              )}
              {food.calories && (
                <span className="badge badge-warning" style={{ padding: "6px 12px", fontSize: "0.82rem" }}>
                  <Flame size={14} /> {food.calories}
                </span>
              )}
            </div>

            {/* Ingredients */}
            {food.ingredients && food.ingredients.length > 0 && (
              <div style={{ marginBottom: "28px" }}>
                <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--gray-800)", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Utensils size={14} color="var(--primary)" />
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

            {/* Quantity Selector & Add to Cart */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "18px",
                paddingTop: "20px",
                borderTop: "1px solid var(--gray-200)"
              }}
            >
              <QuantitySelector
                quantity={quantity}
                onIncrease={() => setQuantity((q) => q + 1)}
                onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                size="lg"
              />

              <button
                className="btn btn-primary btn-lg"
                onClick={handleAddToCart}
                style={{ flex: 1 }}
              >
                Add to Cart ({formatCurrency(food.price * quantity)})
              </button>
            </div>
          </div>
        </div>

        {/* Related Dishes */}
        {relatedFoods.length > 0 && (
          <div>
            <div className="section-header" style={{ marginBottom: "20px" }}>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 800 }}>
                You Might Also Like
              </h3>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: "20px"
              }}
            >
              {relatedFoods.map((rel) => (
                <FoodCard key={rel.id} food={rel} layout="vertical" />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default FoodDetails;
