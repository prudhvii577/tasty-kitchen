import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { restaurants } from "../data/restaurants";
import { RestaurantCard } from "../components/cards/RestaurantCard";
import { EmptyState } from "../components/common/EmptyState";
import { useFavorites } from "../context/FavoritesContext";

export const Favorites = () => {
  const { favorites } = useFavorites();

  const favoriteRestaurants = restaurants.filter((r) =>
    favorites.includes(r.id)
  );

  return (
    <div className="main-content section-padding-sm">
      <div className="container">
        
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <Heart size={26} color="var(--danger)" fill="var(--danger)" />
            <h1 style={{ fontSize: "1.85rem", fontWeight: 800, color: "var(--gray-900)" }}>
              Saved Favorite Restaurants
            </h1>
          </div>
          <p style={{ color: "var(--gray-500)", fontSize: "0.95rem" }}>
            Quickly order from your most-loved dining spots ({favoriteRestaurants.length} saved)
          </p>
        </div>

        {favoriteRestaurants.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "28px"
            }}
          >
            {favoriteRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Heart}
            title="No favorite restaurants yet"
            description="Tap the heart icon on any restaurant card to bookmark your favorite places for quick access here."
            actionText="Discover Restaurants"
            actionLink="/restaurants"
          />
        )}

      </div>
    </div>
  );
};

export default Favorites;
