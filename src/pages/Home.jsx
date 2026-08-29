import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award,
  ShieldCheck,
  Zap,
  Tag,
  Star,
  ChevronRight
} from "lucide-react";
import { categories } from "../data/categories";
import { restaurants } from "../data/restaurants";
import { foods } from "../data/foods";
import { offers } from "../data/offers";
import { reviews } from "../data/reviews";
import { CategoryCard } from "../components/cards/CategoryCard";
import { RestaurantCard } from "../components/cards/RestaurantCard";
import { FoodCard } from "../components/cards/FoodCard";
import { OfferCard } from "../components/cards/OfferCard";
import { ReviewCard } from "../components/cards/ReviewCard";
import { FoodModal } from "../components/restaurant/FoodModal";

export const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFood, setSelectedFood] = useState(null);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/restaurants");
    }
  };

  // Filter top rated & popular items
  const popularRestaurants = restaurants.filter((r) => r.isPopular).slice(0, 8);
  const trendingDishes = foods.filter((f) => f.isBestseller).slice(0, 8);
  const featuredOffers = offers.slice(0, 3);
  const featuredReviews = reviews.slice(0, 3);

  return (
    <div className="main-content">
      {/* 1. HERO SECTION */}
      <section
        style={{
          position: "relative",
          background: "linear-gradient(135deg, #0B0F19 0%, #1A2234 100%)",
          color: "var(--white)",
          paddingTop: "72px",
          paddingBottom: "88px",
          overflow: "hidden"
        }}
      >
        {/* Ambient Glows */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255, 82, 0, 0.3) 0%, rgba(255, 82, 0, 0) 70%)",
            filter: "blur(50px)",
            pointerEvents: "none"
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              alignItems: "center",
              gap: "48px"
            }}
          >
            {/* Left Content */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  backgroundColor: "rgba(255, 82, 0, 0.15)",
                  border: "1px solid rgba(255, 82, 0, 0.3)",
                  color: "#FFA07A",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  marginBottom: "20px"
                }}
              >
                <Sparkles size={16} />
                <span>#1 Food Delivery Experience</span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(2.4rem, 5vw, 3.6rem)",
                  fontWeight: 900,
                  color: "var(--white)",
                  lineHeight: 1.15,
                  marginBottom: "20px",
                  letterSpacing: "-0.03em"
                }}
              >
                Discover the <span style={{ color: "var(--primary)" }}>Best Food</span> Near You
              </h1>

              <p
                style={{
                  fontSize: "1.1rem",
                  color: "var(--gray-300)",
                  lineHeight: 1.6,
                  marginBottom: "36px",
                  maxWidth: "520px"
                }}
              >
                Order fresh, piping-hot meals from your city's highest-rated kitchens with instant delivery to your doorstep.
              </p>

              {/* Search Form Bar */}
              <form
                onSubmit={handleHeroSearch}
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "var(--white)",
                  borderRadius: "var(--radius-xl)",
                  padding: "6px 8px 6px 16px",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.35)",
                  maxWidth: "560px",
                  gap: "10px"
                }}
              >
                <Search size={22} color="var(--primary)" />
                <input
                  type="text"
                  placeholder="Search for 'Biryani', 'Pizza', 'Dosa' or restaurants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    flex: 1,
                    fontSize: "0.95rem",
                    color: "var(--gray-900)",
                    backgroundColor: "transparent"
                  }}
                />
                <button type="submit" className="btn btn-primary" style={{ borderRadius: "var(--radius-lg)" }}>
                  Search
                </button>
              </form>

              {/* Quick Suggestion Pills */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "16px",
                  fontSize: "0.82rem",
                  color: "var(--gray-400)",
                  flexWrap: "wrap"
                }}
              >
                <span>Popular:</span>
                {["Biryani", "Pizza", "Dosa", "Burger", "Butter Chicken"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => navigate(`/search?q=${encodeURIComponent(term)}`)}
                    style={{
                      color: "var(--white)",
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                      padding: "3px 10px",
                      borderRadius: "var(--radius-full)",
                      fontSize: "0.78rem"
                    }}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Hero Visual Collage */}
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: "440px",
                  height: "380px",
                  borderRadius: "var(--radius-2xl)",
                  overflow: "hidden",
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                  border: "2px solid rgba(255, 255, 255, 0.1)"
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80"
                  alt="Delicious food feast"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(11, 15, 25, 0.8) 0%, transparent 60%)"
                  }}
                />

                {/* Floating Rating Pill */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "20px",
                    left: "20px",
                    right: "20px",
                    padding: "14px 18px",
                    backgroundColor: "rgba(255, 255, 255, 0.92)",
                    backdropFilter: "blur(8px)",
                    borderRadius: "var(--radius-lg)",
                    color: "var(--gray-900)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "0.95rem" }}>Over 50+ Top Restaurants</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--gray-600)" }}>Delivered within 30 minutes</div>
                  </div>
                  <Link to="/restaurants" className="btn btn-primary btn-sm">
                    Explore
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOOD CATEGORIES SECTION */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Inspiration for Your First Order</h2>
              <p className="section-subtitle">Explore dishes by your favorite food category</p>
            </div>
            <Link to="/restaurants" className="section-action-link">
              <span>View all categories</span>
              <ChevronRight size={18} />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))",
              gap: "20px",
              justifyItems: "center"
            }}
          >
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROMOTIONAL OFFERS BANNER */}
      <section style={{ backgroundColor: "var(--gray-100)", padding: "48px 0" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--primary)", fontWeight: 700, fontSize: "0.85rem", marginBottom: "4px" }}>
                <Tag size={15} />
                <span>EXCLUSIVE SAVINGS</span>
              </div>
              <h2 className="section-title">Best Offers for You</h2>
            </div>
            <Link to="/offers" className="section-action-link">
              <span>See all 10+ offers</span>
              <ChevronRight size={18} />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px"
            }}
          >
            {featuredOffers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. POPULAR RESTAURANTS */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--primary)", fontWeight: 700, fontSize: "0.85rem", marginBottom: "4px" }}>
                <Award size={15} />
                <span>TOP RATED</span>
              </div>
              <h2 className="section-title">Popular Restaurants in Your City</h2>
              <p className="section-subtitle">Handpicked neighborhood favorites loved by foodies</p>
            </div>
            <Link to="/restaurants" className="section-action-link">
              <span>Explore all {restaurants.length} restaurants</span>
              <ChevronRight size={18} />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "28px"
            }}
          >
            {popularRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRENDING DISHES (INSTANT ORDER) */}
      <section style={{ backgroundColor: "var(--gray-50)", padding: "56px 0", borderTop: "1px solid var(--gray-200)" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--primary)", fontWeight: 700, fontSize: "0.85rem", marginBottom: "4px" }}>
                <TrendingUp size={15} />
                <span>MOST ORDERED</span>
              </div>
              <h2 className="section-title">Trending Dishes This Week</h2>
              <p className="section-subtitle">Delicious dishes ordered repeatedly by hundreds of customers</p>
            </div>
            <Link to="/search" className="section-action-link">
              <span>Search more dishes</span>
              <ChevronRight size={18} />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "24px"
            }}
          >
            {trendingDishes.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                layout="vertical"
                onSelectFood={(f) => setSelectedFood(f)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY TASTY KITCHEN */}
      <section className="section-padding" style={{ backgroundColor: "var(--white)" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 48px auto" }}>
            <h2 className="section-title" style={{ marginBottom: "8px" }}>
              Why Food Lovers Choose Tasty Kitchen
            </h2>
            <p className="section-subtitle">
              We make every meal special with top tier hygiene, super fast deliveries, and zero compromises on flavor.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "32px"
            }}
          >
            <div
              className="card"
              style={{ padding: "32px 24px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255, 82, 0, 0.1)",
                  color: "var(--primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px"
                }}
              >
                <Zap size={32} />
              </div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: "8px" }}>
                Superfast 30-Min Delivery
              </h3>
              <p style={{ color: "var(--gray-600)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                Hot and fresh food delivered right from the tandoor and wok straight to your dining table.
              </p>
            </div>

            <div
              className="card"
              style={{ padding: "32px 24px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(16, 185, 129, 0.1)",
                  color: "var(--success)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px"
                }}
              >
                <ShieldCheck size={32} />
              </div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: "8px" }}>
                100% Quality Checked
              </h3>
              <p style={{ color: "var(--gray-600)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                Partnered only with certified kitchens maintaining the highest hygiene and packaging standards.
              </p>
            </div>

            <div
              className="card"
              style={{ padding: "32px 24px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(245, 158, 11, 0.1)",
                  color: "var(--warning)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px"
                }}
              >
                <Tag size={32} />
              </div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: "8px" }}>
                Pocket-Friendly Prices
              </h3>
              <p style={{ color: "var(--gray-600)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                Daily discounts, flat cashbacks, free deliveries, and exciting combo coupons on every order.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS */}
      <section style={{ backgroundColor: "var(--gray-100)", padding: "56px 0" }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: "center", display: "block", marginBottom: "40px" }}>
            <h2 className="section-title" style={{ marginBottom: "8px" }}>
              Loved by Foodies Everywhere
            </h2>
            <p className="section-subtitle">
              Read real customer experiences from daily Tasty Kitchen diners
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px"
            }}
          >
            {featuredReviews.map((rev) => (
              <ReviewCard key={rev.id} review={rev} />
            ))}
          </div>
        </div>
      </section>

      {/* Food Details Modal */}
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

export default Home;
