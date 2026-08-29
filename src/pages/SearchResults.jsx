import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Search, X, UtensilsCrossed, Pizza, Sparkles } from "lucide-react";
import { restaurants } from "../data/restaurants";
import { foods } from "../data/foods";
import { RestaurantCard } from "../components/cards/RestaurantCard";
import { FoodCard } from "../components/cards/FoodCard";
import { FoodModal } from "../components/restaurant/FoodModal";
import { EmptyState } from "../components/common/EmptyState";

export const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const queryParam = searchParams.get("q") || "";
  const [query, setQuery] = useState(queryParam);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedFood, setSelectedFood] = useState(null);

  useEffect(() => {
    setQuery(queryParam);
  }, [queryParam]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    } else {
      setSearchParams({});
    }
  };

  // Search calculations
  const { matchingRestaurants, matchingFoods } = useMemo(() => {
    if (!query.trim()) {
      return { matchingRestaurants: [], matchingFoods: [] };
    }

    const q = query.trim().toLowerCase();

    const matchedRests = restaurants.filter((r) => {
      const nameMatch = r.name.toLowerCase().includes(q);
      const cuisineMatch = r.cuisines.some((c) => c.toLowerCase().includes(q));
      const locationMatch = r.location.toLowerCase().includes(q);
      return nameMatch || cuisineMatch || locationMatch;
    });

    const matchedFoods = foods.filter((f) => {
      const nameMatch = f.name.toLowerCase().includes(q);
      const descMatch = f.description.toLowerCase().includes(q);
      const catMatch = f.categoryId.toLowerCase().includes(q);
      const ingMatch = f.ingredients && f.ingredients.some((i) => i.toLowerCase().includes(q));
      const restMatch = f.restaurantName.toLowerCase().includes(q);
      return nameMatch || descMatch || catMatch || ingMatch || restMatch;
    });

    return { matchingRestaurants: matchedRests, matchingFoods: matchedFoods };
  }, [query]);

  const totalResults = matchingRestaurants.length + matchingFoods.length;

  const popularKeywords = [
    "Biryani",
    "Pizza",
    "Burger",
    "Dosa",
    "Butter Chicken",
    "Brownie",
    "Noodles",
    "Rolls",
    "Chai"
  ];

  return (
    <div className="main-content section-padding-sm">
      <div className="container">
        
        {/* Search Header Form */}
        <div style={{ maxWidth: "720px", margin: "0 auto 36px auto" }}>
          <form
            onSubmit={handleSearchSubmit}
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "var(--white)",
              borderRadius: "var(--radius-full)",
              padding: "6px 8px 6px 20px",
              boxShadow: "var(--shadow-md)",
              border: "1.5px solid var(--gray-200)",
              gap: "12px"
            }}
          >
            <Search size={22} color="var(--primary)" />
            <input
              type="text"
              placeholder="Search for dishes, restaurants, or cuisines..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value.trim()) {
                  setSearchParams({ q: e.target.value.trim() });
                }
              }}
              style={{
                flex: 1,
                fontSize: "1rem",
                color: "var(--gray-900)",
                backgroundColor: "transparent"
              }}
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSearchParams({});
                }}
                style={{ color: "var(--gray-400)", padding: "4px" }}
              >
                <X size={18} />
              </button>
            )}
            <button type="submit" className="btn btn-primary" style={{ borderRadius: "var(--radius-full)" }}>
              Search
            </button>
          </form>

          {/* Quick Keywords */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "16px",
              fontSize: "0.82rem",
              color: "var(--gray-500)",
              flexWrap: "wrap",
              justifyContent: "center"
            }}
          >
            <Sparkles size={14} color="var(--primary)" />
            <span>Try searching:</span>
            {popularKeywords.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => {
                  setQuery(kw);
                  setSearchParams({ q: kw });
                }}
                style={{
                  padding: "4px 12px",
                  borderRadius: "var(--radius-full)",
                  backgroundColor: "var(--gray-100)",
                  color: "var(--gray-700)",
                  fontSize: "0.8rem",
                  fontWeight: 600
                }}
              >
                {kw}
              </button>
            ))}
          </div>
        </div>

        {/* Results Info & Tabs */}
        {query.trim() ? (
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
                marginBottom: "24px",
                paddingBottom: "16px",
                borderBottom: "1px solid var(--gray-200)"
              }}
            >
              <div>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--gray-900)" }}>
                  Results for <span style={{ color: "var(--primary)" }}>"{query}"</span>
                </h2>
                <p style={{ color: "var(--gray-500)", fontSize: "0.88rem" }}>
                  Found {totalResults} matches ({matchingRestaurants.length} restaurants, {matchingFoods.length} dishes)
                </p>
              </div>

              {/* Tab Selector */}
              {totalResults > 0 && (
                <div style={{ display: "flex", gap: "8px", backgroundColor: "var(--gray-100)", padding: "4px", borderRadius: "var(--radius-md)" }}>
                  <button
                    onClick={() => setActiveTab("all")}
                    style={{
                      padding: "6px 14px",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      backgroundColor: activeTab === "all" ? "var(--white)" : "transparent",
                      color: activeTab === "all" ? "var(--primary)" : "var(--gray-700)",
                      boxShadow: activeTab === "all" ? "var(--shadow-xs)" : "none"
                    }}
                  >
                    All ({totalResults})
                  </button>

                  <button
                    onClick={() => setActiveTab("restaurants")}
                    style={{
                      padding: "6px 14px",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      backgroundColor: activeTab === "restaurants" ? "var(--white)" : "transparent",
                      color: activeTab === "restaurants" ? "var(--primary)" : "var(--gray-700)",
                      boxShadow: activeTab === "restaurants" ? "var(--shadow-xs)" : "none"
                    }}
                  >
                    Restaurants ({matchingRestaurants.length})
                  </button>

                  <button
                    onClick={() => setActiveTab("dishes")}
                    style={{
                      padding: "6px 14px",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      backgroundColor: activeTab === "dishes" ? "var(--white)" : "transparent",
                      color: activeTab === "dishes" ? "var(--primary)" : "var(--gray-700)",
                      boxShadow: activeTab === "dishes" ? "var(--shadow-xs)" : "none"
                    }}
                  >
                    Dishes ({matchingFoods.length})
                  </button>
                </div>
              )}
            </div>

            {totalResults > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
                
                {/* 1. RESTAURANTS MATCHES */}
                {(activeTab === "all" || activeTab === "restaurants") && matchingRestaurants.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "18px", color: "var(--gray-900)" }}>
                      Matching Restaurants ({matchingRestaurants.length})
                    </h3>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                        gap: "24px"
                      }}
                    >
                      {matchingRestaurants.map((restaurant) => (
                        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. DISHES MATCHES */}
                {(activeTab === "all" || activeTab === "dishes") && matchingFoods.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "18px", color: "var(--gray-900)" }}>
                      Matching Dishes ({matchingFoods.length})
                    </h3>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: "20px"
                      }}
                    >
                      {matchingFoods.map((food) => (
                        <FoodCard
                          key={food.id}
                          food={food}
                          layout="vertical"
                          onSelectFood={(f) => setSelectedFood(f)}
                        />
                      ))}
                    </div>
                  </div>
                )}

              </div>
            ) : (
              <EmptyState
                icon={Search}
                title="No results found"
                description={`We couldn't find anything matching "${query}". Please check for spelling mistakes or explore our full restaurant collection.`}
                actionText="Explore All Restaurants"
                actionLink="/restaurants"
              />
            )}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "48px 20px" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--gray-700)", marginBottom: "8px" }}>
              What are you craving today?
            </h3>
            <p style={{ color: "var(--gray-500)", fontSize: "0.95rem" }}>
              Type any dish, cuisine, or restaurant name in the search bar above.
            </p>
          </div>
        )}

      </div>

      {/* Dish details modal */}
      {selectedFood && (
        <FoodModal
          food={selectedFood}
          isOpen={Boolean(selectedFood)}
          onClose={() => setSelectedFood(null)}
        />
      )}
    </div>
  );
};

export default SearchResults;
