import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Filter,
  SlidersHorizontal,
  Search,
  X,
  Star,
  Clock,
  RotateCcw,
  Sparkles
} from "lucide-react";
import { restaurants as allRestaurants } from "../data/restaurants";
import { RestaurantCard } from "../components/cards/RestaurantCard";
import { EmptyState } from "../components/common/EmptyState";
import { RestaurantSkeleton } from "../components/common/Loader";

export const Restaurants = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCuisine = searchParams.get("cuisine") || "All";

  // Filter States
  const [selectedCuisine, setSelectedCuisine] = useState(initialCuisine);
  const [selectedRating, setSelectedRating] = useState("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [selectedDeliveryTime, setSelectedDeliveryTime] = useState("all");
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState("rating-desc");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync with URL search params
  useEffect(() => {
    const cuisineParam = searchParams.get("cuisine");
    if (cuisineParam) {
      setSelectedCuisine(cuisineParam);
    }
  }, [searchParams]);

  // Cuisines list
  const cuisines = [
    "All",
    "Biryani",
    "North Indian",
    "South Indian",
    "Italian",
    "Chinese",
    "Fast Food",
    "Burgers",
    "Desserts",
    "Beverages"
  ];

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCuisine("All");
    setSelectedRating("all");
    setSelectedPriceRange("all");
    setSelectedDeliveryTime("all");
    setIsVegOnly(false);
    setSortBy("rating-desc");
    setSearchQuery("");
    setSearchParams({});
  };

  // Filter & Sort computation
  const filteredRestaurants = useMemo(() => {
    return allRestaurants.filter((rest) => {
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = rest.name.toLowerCase().includes(q);
        const matchesCuisine = rest.cuisines.some((c) => c.toLowerCase().includes(q));
        const matchesLocation = rest.location.toLowerCase().includes(q);
        if (!matchesName && !matchesCuisine && !matchesLocation) {
          return false;
        }
      }

      // Cuisine filter
      if (selectedCuisine !== "All") {
        const matchesCuisine = rest.cuisines.some(
          (c) => c.toLowerCase() === selectedCuisine.toLowerCase()
        );
        if (!matchesCuisine) return false;
      }

      // Rating filter
      if (selectedRating === "4.5" && rest.rating < 4.5) return false;
      if (selectedRating === "4.0" && rest.rating < 4.0) return false;
      if (selectedRating === "3.5" && rest.rating < 3.5) return false;

      // Price Range filter
      if (selectedPriceRange === "under200" && rest.priceForTwo > 200) return false;
      if (selectedPriceRange === "200-400" && (rest.priceForTwo < 200 || rest.priceForTwo > 400)) return false;
      if (selectedPriceRange === "400-600" && (rest.priceForTwo < 400 || rest.priceForTwo > 600)) return false;
      if (selectedPriceRange === "above600" && rest.priceForTwo < 600) return false;

      // Delivery Time filter
      if (selectedDeliveryTime === "under30" && rest.deliveryTime > 30) return false;
      if (selectedDeliveryTime === "under45" && rest.deliveryTime > 45) return false;
      if (selectedDeliveryTime === "under60" && rest.deliveryTime > 60) return false;

      // Veg only
      if (isVegOnly && !rest.isVegOnly) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "rating-desc") return b.rating - a.rating;
      if (sortBy === "price-asc") return a.priceForTwo - b.priceForTwo;
      if (sortBy === "price-desc") return b.priceForTwo - a.priceForTwo;
      if (sortBy === "delivery-asc") return a.deliveryTime - b.deliveryTime;
      return 0;
    });
  }, [
    allRestaurants,
    searchQuery,
    selectedCuisine,
    selectedRating,
    selectedPriceRange,
    selectedDeliveryTime,
    isVegOnly,
    sortBy
  ]);

  const hasActiveFilters =
    selectedCuisine !== "All" ||
    selectedRating !== "all" ||
    selectedPriceRange !== "all" ||
    selectedDeliveryTime !== "all" ||
    isVegOnly ||
    searchQuery.trim() !== "";

  return (
    <div className="main-content section-padding-sm">
      <div className="container">
        
        {/* Page Title & Search Bar */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", marginBottom: "16px" }}>
            <div>
              <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "var(--gray-900)" }}>
                All Restaurants
              </h1>
              <p style={{ color: "var(--gray-500)", fontSize: "0.95rem" }}>
                Showing {filteredRestaurants.length} dining places in your area
              </p>
            </div>

            {/* In-page search & mobile filter trigger */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ position: "relative", minWidth: "260px" }}>
                <Search size={18} color="var(--gray-400)" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Search restaurants or cuisines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ paddingLeft: "42px", height: "42px", borderRadius: "var(--radius-full)" }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--gray-400)" }}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <button
                className="btn btn-outline mobile-only"
                onClick={() => setMobileFilterOpen(true)}
                style={{ height: "42px", padding: "0 16px", borderRadius: "var(--radius-full)" }}
              >
                <Filter size={16} /> Filters
              </button>
            </div>
          </div>

          {/* Quick horizontal Cuisine Pills Scroll */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              overflowX: "auto",
              paddingBottom: "10px",
              scrollbarWidth: "none"
            }}
          >
            {cuisines.map((c) => {
              const active = selectedCuisine.toLowerCase() === c.toLowerCase();
              return (
                <button
                  key={c}
                  onClick={() => {
                    setSelectedCuisine(c);
                    setSearchParams(c === "All" ? {} : { cuisine: c });
                  }}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "var(--radius-full)",
                    fontSize: "0.88rem",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    backgroundColor: active ? "var(--primary)" : "var(--white)",
                    color: active ? "var(--white)" : "var(--gray-700)",
                    border: active ? "1px solid var(--primary)" : "1px solid var(--gray-300)",
                    boxShadow: active ? "0 4px 12px rgba(255, 82, 0, 0.25)" : "none",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)"
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Grid Layout: Filter Sidebar (Left) + Restaurant Cards (Right) */}
        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "32px", alignItems: "flex-start" }} className="restaurants-layout">
          
          {/* DESKTOP FILTER SIDEBAR */}
          <aside
            className="desktop-only"
            style={{
              backgroundColor: "var(--white)",
              borderRadius: "var(--radius-xl)",
              padding: "24px",
              border: "1px solid var(--gray-200)",
              position: "sticky",
              top: "calc(var(--nav-height) + 20px)",
              maxHeight: "calc(100vh - var(--nav-height) - 40px)",
              overflowY: "auto"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px", paddingBottom: "12px", borderBottom: "1px solid var(--gray-100)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 800, fontSize: "1.1rem" }}>
                <SlidersHorizontal size={18} color="var(--primary)" />
                <span>Filters</span>
              </div>
              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--primary)", display: "flex", alignItems: "center", gap: "4px" }}
                >
                  <RotateCcw size={12} /> Clear All
                </button>
              )}
            </div>

            {/* Sort By Dropdown */}
            <div className="form-group">
              <label className="form-label">Sort By</label>
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="rating-desc">Rating: High to Low</option>
                <option value="delivery-asc">Delivery: Fastest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Pure Veg Toggle */}
            <div style={{ marginBottom: "22px", padding: "12px", backgroundColor: "var(--veg-bg)", borderRadius: "var(--radius-md)", border: "1px solid #BBF7D0" }}>
              <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
                <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--veg)" }}>
                  Pure Veg Only
                </span>
                <input
                  type="checkbox"
                  checked={isVegOnly}
                  onChange={(e) => setIsVegOnly(e.target.checked)}
                  style={{ width: "18px", height: "18px", accentColor: "var(--veg)", cursor: "pointer" }}
                />
              </label>
            </div>

            {/* Rating Filter */}
            <div className="form-group">
              <label className="form-label">Minimum Rating</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  { value: "all", label: "Any Rating" },
                  { value: "4.5", label: "4.5+ Star Rating" },
                  { value: "4.0", label: "4.0+ Star Rating" },
                  { value: "3.5", label: "3.5+ Star Rating" }
                ].map((opt) => (
                  <label key={opt.value} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.88rem", cursor: "pointer", color: "var(--gray-700)" }}>
                    <input
                      type="radio"
                      name="rating"
                      value={opt.value}
                      checked={selectedRating === opt.value}
                      onChange={(e) => setSelectedRating(e.target.value)}
                      style={{ accentColor: "var(--primary)" }}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price For Two Filter */}
            <div className="form-group">
              <label className="form-label">Price for Two</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  { value: "all", label: "Any Price" },
                  { value: "under200", label: "Under ₹200" },
                  { value: "200-400", label: "₹200 – ₹400" },
                  { value: "400-600", label: "₹400 – ₹600" },
                  { value: "above600", label: "₹600 and above" }
                ].map((opt) => (
                  <label key={opt.value} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.88rem", cursor: "pointer", color: "var(--gray-700)" }}>
                    <input
                      type="radio"
                      name="price"
                      value={opt.value}
                      checked={selectedPriceRange === opt.value}
                      onChange={(e) => setSelectedPriceRange(e.target.value)}
                      style={{ accentColor: "var(--primary)" }}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Delivery Time */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Delivery Speed</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  { value: "all", label: "Any Time" },
                  { value: "under30", label: "Under 30 mins" },
                  { value: "under45", label: "Under 45 mins" },
                  { value: "under60", label: "Under 60 mins" }
                ].map((opt) => (
                  <label key={opt.value} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.88rem", cursor: "pointer", color: "var(--gray-700)" }}>
                    <input
                      type="radio"
                      name="delivery"
                      value={opt.value}
                      checked={selectedDeliveryTime === opt.value}
                      onChange={(e) => setSelectedDeliveryTime(e.target.value)}
                      style={{ accentColor: "var(--primary)" }}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* RESTAURANTS LISTING (RIGHT) */}
          <main>
            {/* Active filter badges */}
            {hasActiveFilters && (
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
                <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--gray-500)" }}>
                  Active Filters:
                </span>
                {selectedCuisine !== "All" && (
                  <span className="badge badge-primary" style={{ cursor: "pointer" }} onClick={() => setSelectedCuisine("All")}>
                    Cuisine: {selectedCuisine} <X size={12} />
                  </span>
                )}
                {selectedRating !== "all" && (
                  <span className="badge badge-primary" style={{ cursor: "pointer" }} onClick={() => setSelectedRating("all")}>
                    Rating: {selectedRating}+ <X size={12} />
                  </span>
                )}
                {selectedPriceRange !== "all" && (
                  <span className="badge badge-primary" style={{ cursor: "pointer" }} onClick={() => setSelectedPriceRange("all")}>
                    Price: {selectedPriceRange} <X size={12} />
                  </span>
                )}
                {selectedDeliveryTime !== "all" && (
                  <span className="badge badge-primary" style={{ cursor: "pointer" }} onClick={() => setSelectedDeliveryTime("all")}>
                    Delivery: {selectedDeliveryTime} <X size={12} />
                  </span>
                )}
                {isVegOnly && (
                  <span className="badge badge-success" style={{ cursor: "pointer" }} onClick={() => setIsVegOnly(false)}>
                    Pure Veg Only <X size={12} />
                  </span>
                )}
                {searchQuery && (
                  <span className="badge badge-primary" style={{ cursor: "pointer" }} onClick={() => setSearchQuery("")}>
                    Keyword: "{searchQuery}" <X size={12} />
                  </span>
                )}
                <button
                  onClick={handleResetFilters}
                  style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: 700, textDecoration: "underline" }}
                >
                  Reset all
                </button>
              </div>
            )}

            {/* Restaurant Cards Grid */}
            {filteredRestaurants.length > 0 ? (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                  gap: "24px"
                }}
              >
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Search}
                title="No restaurants match your filters"
                description="Try clearing some filters or search for another cuisine to discover more tasty kitchens."
                actionText="Reset All Filters"
                onActionClick={handleResetFilters}
              />
            )}
          </main>
        </div>

        {/* MOBILE FILTER MODAL DRAWER */}
        {mobileFilterOpen && (
          <div className="modal-overlay" onClick={() => setMobileFilterOpen(false)}>
            <div
              className="modal-content"
              style={{ maxWidth: "400px", padding: "24px" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px", paddingBottom: "12px", borderBottom: "1px solid var(--gray-200)" }}>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 800 }}>Filters & Sorting</h3>
                <button onClick={() => setMobileFilterOpen(false)} style={{ color: "var(--gray-600)" }}>
                  <X size={20} />
                </button>
              </div>

              {/* Sort By */}
              <div className="form-group">
                <label className="form-label">Sort By</label>
                <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="rating-desc">Rating: High to Low</option>
                  <option value="delivery-asc">Delivery: Fastest</option>
                  <option value="price-asc">Price: Low to High</option>
                </select>
              </div>

              {/* Pure Veg */}
              <div style={{ marginBottom: "16px", padding: "10px", backgroundColor: "var(--veg-bg)", borderRadius: "var(--radius-md)" }}>
                <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 700, color: "var(--veg)", fontSize: "0.9rem" }}>Pure Veg Only</span>
                  <input
                    type="checkbox"
                    checked={isVegOnly}
                    onChange={(e) => setIsVegOnly(e.target.checked)}
                    style={{ accentColor: "var(--veg)", width: "18px", height: "18px" }}
                  />
                </label>
              </div>

              {/* Rating */}
              <div className="form-group">
                <label className="form-label">Minimum Rating</label>
                <div style={{ display: "flex", gap: "10px" }}>
                  {["all", "4.5", "4.0", "3.5"].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setSelectedRating(r)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "var(--radius-sm)",
                        border: selectedRating === r ? "1.5px solid var(--primary)" : "1px solid var(--gray-300)",
                        backgroundColor: selectedRating === r ? "var(--primary-light)" : "var(--white)",
                        color: selectedRating === r ? "var(--primary)" : "var(--gray-700)",
                        fontSize: "0.85rem",
                        fontWeight: 700
                      }}
                    >
                      {r === "all" ? "Any" : `${r}+ ★`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                <button
                  type="button"
                  className="btn btn-outline-gray btn-block"
                  onClick={() => {
                    handleResetFilters();
                    setMobileFilterOpen(false);
                  }}
                >
                  Reset
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={() => setMobileFilterOpen(false)}
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .restaurants-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Restaurants;
