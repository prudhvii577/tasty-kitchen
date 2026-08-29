import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Clock, MapPin, Heart, Tag } from "lucide-react";
import { Rating } from "../common/Rating";
import { useFavorites } from "../../context/FavoritesContext";
import { useToast } from "../../context/ToastContext";
import { formatCurrency, formatDeliveryTime } from "../../utils/formatters";

export const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToast } = useToast();

  if (!restaurant) return null;

  const favorited = isFavorite(restaurant.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(restaurant.id);
    if (!favorited) {
      addToast(`Added "${restaurant.name}" to your favorites!`, "success");
    } else {
      addToast(`Removed "${restaurant.name}" from favorites`, "info");
    }
  };

  return (
    <div
      className="card card-clickable"
      onClick={() => navigate(`/restaurants/${restaurant.id}`)}
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        position: "relative"
      }}
    >
      {/* Cover Image Container */}
      <div style={{ position: "relative", width: "100%", height: "190px", overflow: "hidden" }}>
        <img
          src={restaurant.image}
          alt={restaurant.name}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.4s ease"
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />

        {/* Favorite Heart Button */}
        <button
          onClick={handleFavoriteClick}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: favorited ? "var(--danger)" : "var(--gray-600)",
            boxShadow: "var(--shadow-sm)",
            transition: "all var(--transition-fast)",
            zIndex: 2
          }}
          aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart size={18} fill={favorited ? "currentColor" : "none"} />
        </button>

        {/* Promo Offer Ribbon */}
        {restaurant.offer && (
          <div
            className="badge badge-offer"
            style={{
              position: "absolute",
              bottom: "12px",
              left: "12px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              padding: "4px 10px",
              fontWeight: 700,
              fontSize: "0.75rem",
              borderRadius: "var(--radius-sm)"
            }}
          >
            <Tag size={12} />
            <span>{restaurant.offer}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "18px 16px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "8px", marginBottom: "6px" }}>
          <h3
            style={{
              fontSize: "1.15rem",
              fontWeight: 800,
              color: "var(--gray-900)",
              lineHeight: 1.3
            }}
          >
            {restaurant.name}
          </h3>
          <Rating value={restaurant.rating} count={restaurant.reviewsCount} size="sm" showCount={false} />
        </div>

        {/* Cuisines */}
        <p
          style={{
            color: "var(--gray-500)",
            fontSize: "0.85rem",
            marginBottom: "12px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }}
        >
          {restaurant.cuisines.join(" • ")}
        </p>

        {/* Meta details bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "12px",
            borderTop: "1px dashed var(--gray-200)",
            marginTop: "auto",
            fontSize: "0.82rem",
            color: "var(--gray-600)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Clock size={14} color="var(--primary)" />
            <span>{formatDeliveryTime(restaurant.deliveryTime)}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <MapPin size={14} color="var(--gray-400)" />
            <span>{restaurant.distance}</span>
          </div>

          <div style={{ fontWeight: 700, color: "var(--gray-800)" }}>
            {formatCurrency(restaurant.priceForTwo)} for two
          </div>
        </div>

        {/* Action Button */}
        <div style={{ marginTop: "14px" }}>
          <Link
            to={`/restaurants/${restaurant.id}`}
            className="btn btn-outline btn-sm btn-block"
            onClick={(e) => e.stopPropagation()}
          >
            View Menu & Order
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
