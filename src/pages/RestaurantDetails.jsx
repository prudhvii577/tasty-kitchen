import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Clock,
  MapPin,
  Heart,
  Tag,
  Star,
  Search,
  MessageSquarePlus,
  Share2,
  Info,
  ChevronRight
} from "lucide-react";
import { restaurants } from "../data/restaurants";
import { foods } from "../data/foods";
import { reviews as defaultReviews } from "../data/reviews";
import { Rating } from "../components/common/Rating";
import { MenuCategory } from "../components/restaurant/MenuCategory";
import { FoodModal } from "../components/restaurant/FoodModal";
import { ReviewModal } from "../components/restaurant/ReviewModal";
import { ReviewCard } from "../components/cards/ReviewCard";
import { EmptyState } from "../components/common/EmptyState";
import { useFavorites } from "../context/FavoritesContext";
import { useToast } from "../context/ToastContext";
import { formatCurrency, formatDeliveryTime } from "../utils/formatters";

export const RestaurantDetails = () => {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState("all");
  const [menuSearch, setMenuSearch] = useState("");
  const [selectedFood, setSelectedFood] = useState(null);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [vegOnlyFilter, setVegOnlyFilter] = useState(false);

  // Retrieve custom submitted reviews from localStorage
  const [customReviews, setCustomReviews] = useState(() => {
    try {
      const saved = localStorage.getItem("tasty_kitchen_custom_reviews");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const restaurant = restaurants.find((r) => r.id === id);

  if (!restaurant) {
    return (
      <div className="main-content section-padding">
        <div className="container">
          <EmptyState
            title="Restaurant Not Found"
            description="The restaurant you're looking for doesn't exist or is currently unavailable."
            actionText="Browse All Restaurants"
            actionLink="/restaurants"
          />
        </div>
      </div>
    );
  }

  const favorited = isFavorite(restaurant.id);

  const handleFavoriteToggle = () => {
    toggleFavorite(restaurant.id);
    if (!favorited) {
      addToast(`Added "${restaurant.name}" to favorites!`, "success");
    } else {
      addToast(`Removed "${restaurant.name}" from favorites`, "info");
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: restaurant.name,
        text: `Check out ${restaurant.name} on Tasty Kitchen!`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      addToast("Restaurant link copied to clipboard!", "success");
    }
  };

  // Get restaurant foods
  const restaurantFoods = foods.filter((f) => f.restaurantId === restaurant.id);

  // Group foods into categories
  const categoriesList = useMemo(() => {
    const set = new Set();
    restaurantFoods.forEach((f) => {
      if (f.menuSection) set.add(f.menuSection);
    });
    return Array.from(set);
  }, [restaurantFoods]);

  // Filtered menu items
  const filteredFoods = useMemo(() => {
    return restaurantFoods.filter((item) => {
      if (vegOnlyFilter && !item.isVeg) return false;
      if (activeTab !== "all" && item.menuSection !== activeTab) return false;
      if (menuSearch.trim()) {
        const q = menuSearch.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        return matchesName || matchesDesc;
      }
      return true;
    });
  }, [restaurantFoods, activeTab, menuSearch, vegOnlyFilter]);

  // Combine static reviews with user-submitted reviews
  const restaurantReviews = useMemo(() => {
    const staticList = defaultReviews.filter((r) => r.restaurantId === restaurant.id);
    const customList = customReviews.filter((r) => r.restaurantId === restaurant.id);
    return [...customList, ...staticList];
  }, [restaurant.id, customReviews]);

  return (
    <div className="main-content" style={{ paddingBottom: "64px" }}>
      
      {/* 1. RESTAURANT HEADER BANNER */}
      <section
        style={{
          position: "relative",
          backgroundColor: "var(--dark)",
          color: "var(--white)",
          padding: "40px 0 32px 0",
          backgroundImage: `linear-gradient(to bottom, rgba(11, 15, 25, 0.85), rgba(11, 15, 25, 0.95)), url(${restaurant.coverImage || restaurant.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="container">
          
          {/* Breadcrumbs */}
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", color: "var(--gray-400)", marginBottom: "20px" }}>
            <Link to="/" style={{ color: "var(--gray-300)" }}>Home</Link>
            <ChevronRight size={14} />
            <Link to="/restaurants" style={{ color: "var(--gray-300)" }}>Restaurants</Link>
            <ChevronRight size={14} />
            <span style={{ color: "var(--primary)" }}>{restaurant.name}</span>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
            
            {/* Left Info & Cover Avatar */}
            <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
              <img
                src={restaurant.image}
                alt={restaurant.name}
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "var(--radius-xl)",
                  objectFit: "cover",
                  border: "3px solid var(--white)",
                  boxShadow: "var(--shadow-lg)"
                }}
              />

              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "6px" }}>
                  <h1 style={{ fontSize: "1.85rem", fontWeight: 900, color: "var(--white)" }}>
                    {restaurant.name}
                  </h1>
                  {restaurant.isVegOnly && (
                    <span className="badge badge-success" style={{ fontSize: "0.75rem" }}>
                      🌱 Pure Veg
                    </span>
                  )}
                </div>

                <p style={{ color: "var(--gray-300)", fontSize: "0.92rem", marginBottom: "8px" }}>
                  {restaurant.cuisines.join(" • ")}
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.85rem", color: "var(--gray-400)" }}>
                  <MapPin size={15} color="var(--primary)" />
                  <span>{restaurant.address}</span>
                </div>
              </div>
            </div>

            {/* Right Quick Actions (Favorites & Share) */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <button
                onClick={handleFavoriteToggle}
                className="btn btn-icon"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(6px)",
                  color: favorited ? "var(--danger)" : "var(--white)"
                }}
                title={favorited ? "Remove from favorites" : "Add to favorites"}
              >
                <Heart size={20} fill={favorited ? "currentColor" : "none"} />
              </button>

              <button
                onClick={handleShare}
                className="btn btn-icon"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(6px)",
                  color: "var(--white)"
                }}
                title="Share Restaurant"
              >
                <Share2 size={20} />
              </button>
            </div>
          </div>

          {/* Key Stats Bar */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "16px",
              marginTop: "28px",
              padding: "16px 20px",
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              borderRadius: "var(--radius-lg)",
              backdropFilter: "blur(8px)"
            }}
          >
            <div>
              <div style={{ fontSize: "0.75rem", color: "var(--gray-400)", textTransform: "uppercase", fontWeight: 700 }}>
                Rating
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "2px" }}>
                <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "#22C55E" }}>★ {restaurant.rating}</span>
                <span style={{ fontSize: "0.8rem", color: "var(--gray-300)" }}>({restaurant.reviewsCount}+ ratings)</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.75rem", color: "var(--gray-400)", textTransform: "uppercase", fontWeight: 700 }}>
                Delivery Time
              </div>
              <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--white)", marginTop: "2px" }}>
                {formatDeliveryTime(restaurant.deliveryTime)}
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.75rem", color: "var(--gray-400)", textTransform: "uppercase", fontWeight: 700 }}>
                Cost for Two
              </div>
              <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--white)", marginTop: "2px" }}>
                {formatCurrency(restaurant.priceForTwo)}
              </div>
            </div>

            {restaurant.offer && (
              <div>
                <div style={{ fontSize: "0.75rem", color: "var(--gray-400)", textTransform: "uppercase", fontWeight: 700 }}>
                  Special Promo
                </div>
                <div style={{ fontSize: "0.95rem", fontWeight: 800, color: "var(--primary)", marginTop: "2px" }}>
                  {restaurant.offer}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. MENU CONTENT & SEARCH BAR */}
      <section className="section-padding-sm">
        <div className="container">
          
          {/* Menu Search & Category Tabs */}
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
            {/* Search within Menu */}
            <div style={{ position: "relative", minWidth: "280px" }}>
              <Search size={18} color="var(--gray-400)" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
              <input
                type="text"
                className="form-input"
                placeholder="Search menu items..."
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
                style={{ paddingLeft: "42px", height: "40px", borderRadius: "var(--radius-full)" }}
              />
            </div>

            {/* Veg Only Toggle */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  backgroundColor: vegOnlyFilter ? "var(--veg-bg)" : "var(--white)",
                  border: vegOnlyFilter ? "1.5px solid var(--veg)" : "1px solid var(--gray-300)"
                }}
              >
                <span style={{ fontSize: "0.85rem", fontWeight: 700, color: vegOnlyFilter ? "var(--veg)" : "var(--gray-700)" }}>
                  Veg Only
                </span>
                <input
                  type="checkbox"
                  checked={vegOnlyFilter}
                  onChange={(e) => setVegOnlyFilter(e.target.checked)}
                  style={{ accentColor: "var(--veg)" }}
                />
              </label>
            </div>
          </div>

          {/* Category Tabs Scroll */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              overflowX: "auto",
              paddingBottom: "12px",
              marginBottom: "28px",
              scrollbarWidth: "none"
            }}
          >
            <button
              onClick={() => setActiveTab("all")}
              style={{
                padding: "8px 18px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.88rem",
                fontWeight: 700,
                whiteSpace: "nowrap",
                backgroundColor: activeTab === "all" ? "var(--primary)" : "var(--white)",
                color: activeTab === "all" ? "var(--white)" : "var(--gray-700)",
                border: activeTab === "all" ? "1px solid var(--primary)" : "1px solid var(--gray-300)"
              }}
            >
              Full Menu ({restaurantFoods.length})
            </button>
            {categoriesList.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  backgroundColor: activeTab === cat ? "var(--primary)" : "var(--white)",
                  color: activeTab === cat ? "var(--white)" : "var(--gray-700)",
                  border: activeTab === cat ? "1px solid var(--primary)" : "1px solid var(--gray-300)"
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 3. MENU DISHES LIST */}
          <div style={{ maxWidth: "840px" }}>
            {activeTab === "all" ? (
              categoriesList.map((cat) => {
                const sectionItems = filteredFoods.filter((f) => f.menuSection === cat);
                if (sectionItems.length === 0) return null;
                return (
                  <MenuCategory
                    key={cat}
                    title={cat}
                    items={sectionItems}
                    onSelectFood={(f) => setSelectedFood(f)}
                  />
                );
              })
            ) : (
              <MenuCategory
                title={activeTab}
                items={filteredFoods}
                onSelectFood={(f) => setSelectedFood(f)}
              />
            )}

            {filteredFoods.length === 0 && (
              <EmptyState
                icon={Search}
                title="No dishes found"
                description="We couldn't find any dishes matching your search criteria. Try a different query or toggle off the Veg-only filter."
                actionText="Show All Menu Items"
                onActionClick={() => {
                  setMenuSearch("");
                  setVegOnlyFilter(false);
                  setActiveTab("all");
                }}
              />
            )}
          </div>

          {/* 4. RESTAURANT REVIEWS SECTION */}
          <div style={{ marginTop: "64px", paddingTop: "40px", borderTop: "2px solid var(--gray-200)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", marginBottom: "28px" }}>
              <div>
                <h3 style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--gray-900)" }}>
                  Customer Reviews ({restaurantReviews.length})
                </h3>
                <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>
                  Verified experiences from diners who ordered from {restaurant.name}
                </p>
              </div>

              <button
                className="btn btn-primary btn-sm"
                onClick={() => setReviewModalOpen(true)}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <MessageSquarePlus size={16} /> Write a Review
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "20px"
              }}
            >
              {restaurantReviews.map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Food Details Modal Popup */}
      {selectedFood && (
        <FoodModal
          food={selectedFood}
          isOpen={Boolean(selectedFood)}
          onClose={() => setSelectedFood(null)}
        />
      )}

      {/* Submit Customer Review Modal */}
      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        restaurantId={restaurant.id}
        restaurantName={restaurant.name}
        onReviewAdded={(newRev) => setCustomReviews((prev) => [newRev, ...prev])}
      />
    </div>
  );
};

export default RestaurantDetails;
