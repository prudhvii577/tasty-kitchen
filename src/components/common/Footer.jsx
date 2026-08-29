import React from "react";
import { Link } from "react-router-dom";
import { UtensilsCrossed, Heart, ShieldCheck, Truck, Headphones, Smartphone } from "lucide-react";

export const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "var(--dark)",
        color: "var(--gray-300)",
        paddingTop: "64px",
        paddingBottom: "40px",
        marginTop: "auto",
        borderTop: "1px solid var(--gray-800)"
      }}
    >
      {/* Features Bar */}
      <div className="container" style={{ marginBottom: "48px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
            padding: "24px",
            backgroundColor: "rgba(255, 255, 255, 0.03)",
            borderRadius: "var(--radius-xl)",
            border: "1px solid rgba(255, 255, 255, 0.06)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "rgba(255, 82, 0, 0.15)",
                color: "var(--primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Truck size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "var(--white)", fontSize: "0.95rem" }}>Lightning Fast</div>
              <div style={{ fontSize: "0.8rem", color: "var(--gray-400)" }}>Average delivery in 30 mins</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "rgba(16, 185, 129, 0.15)",
                color: "var(--success)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <ShieldCheck size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "var(--white)", fontSize: "0.95rem" }}>100% Hygienic</div>
              <div style={{ fontSize: "0.8rem", color: "var(--gray-400)" }}>Verified kitchen standards</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "rgba(245, 158, 11, 0.15)",
                color: "var(--warning)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Headphones size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "var(--white)", fontSize: "0.95rem" }}>Live Support</div>
              <div style={{ fontSize: "0.8rem", color: "var(--gray-400)" }}>24/7 dedicated assistance</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "rgba(59, 130, 246, 0.15)",
                color: "var(--info)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Smartphone size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "var(--white)", fontSize: "0.95rem" }}>Mobile Optimized</div>
              <div style={{ fontSize: "0.8rem", color: "var(--gray-400)" }}>Smooth on any screen</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "36px",
            marginBottom: "48px"
          }}
        >
          {/* Brand Info */}
          <div style={{ gridColumn: "span 1" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  backgroundColor: "var(--primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--white)"
                }}
              >
                <UtensilsCrossed size={20} strokeWidth={2.4} />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.35rem",
                  fontWeight: 900,
                  color: "var(--white)"
                }}
              >
                Tasty<span style={{ color: "var(--primary)" }}>Kitchen</span>
              </span>
            </div>
            <p style={{ fontSize: "0.88rem", color: "var(--gray-400)", lineHeight: 1.6, marginBottom: "16px" }}>
              Tasty Kitchen brings the finest local culinary flavors directly to your home. Fresh, hot, and hygienic meals from the best neighborhood kitchens.
            </p>
            <div style={{ fontSize: "0.82rem", color: "var(--gray-500)" }}>
              A modern frontend demonstration project.
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 style={{ color: "var(--white)", fontSize: "1rem", fontWeight: 700, marginBottom: "16px" }}>
              Explore
            </h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.88rem" }}>
              <li>
                <Link to="/" style={{ color: "var(--gray-400)", transition: "color var(--transition-fast)" }}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/restaurants" style={{ color: "var(--gray-400)", transition: "color var(--transition-fast)" }}>
                  All Restaurants
                </Link>
              </li>
              <li>
                <Link to="/offers" style={{ color: "var(--gray-400)", transition: "color var(--transition-fast)" }}>
                  Discounts & Deals
                </Link>
              </li>
              <li>
                <Link to="/search" style={{ color: "var(--gray-400)", transition: "color var(--transition-fast)" }}>
                  Search Dishes
                </Link>
              </li>
              <li>
                <Link to="/favorites" style={{ color: "var(--gray-400)", transition: "color var(--transition-fast)" }}>
                  Saved Favorites
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Cuisines */}
          <div>
            <h4 style={{ color: "var(--white)", fontSize: "1rem", fontWeight: 700, marginBottom: "16px" }}>
              Popular Cuisines
            </h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.88rem" }}>
              <li>
                <Link to="/restaurants?cuisine=Biryani" style={{ color: "var(--gray-400)" }}>
                  Hyderabadi Biryani
                </Link>
              </li>
              <li>
                <Link to="/restaurants?cuisine=Italian" style={{ color: "var(--gray-400)" }}>
                  Wood-Fired Pizza
                </Link>
              </li>
              <li>
                <Link to="/restaurants?cuisine=South+Indian" style={{ color: "var(--gray-400)" }}>
                  South Indian Dosas
                </Link>
              </li>
              <li>
                <Link to="/restaurants?cuisine=North+Indian" style={{ color: "var(--gray-400)" }}>
                  North Indian Curries
                </Link>
              </li>
              <li>
                <Link to="/restaurants?cuisine=Chinese" style={{ color: "var(--gray-400)" }}>
                  Indo-Chinese Wok
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Locations */}
          <div>
            <h4 style={{ color: "var(--white)", fontSize: "1rem", fontWeight: 700, marginBottom: "16px" }}>
              Delivery Hubs
            </h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.88rem", color: "var(--gray-400)" }}>
              <li>Koramangala, Bangalore</li>
              <li>Indiranagar, Bangalore</li>
              <li>HSR Layout, Bangalore</li>
              <li>Connaught Place, Delhi</li>
              <li>Bandra West, Mumbai</li>
              <li>Banjara Hills, Hyderabad</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div
          style={{
            borderTop: "1px solid var(--gray-800)",
            paddingTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            fontSize: "0.82rem",
            color: "var(--gray-500)"
          }}
        >
          <div>
            © {new Date().getFullYear()} Tasty Kitchen Inc. All rights reserved.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            Crafted with <Heart size={14} color="var(--primary)" fill="var(--primary)" /> for food lovers everywhere.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
