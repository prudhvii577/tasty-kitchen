import React from "react";
import { Link } from "react-router-dom";
import { UtensilsCrossed, Home, Search } from "lucide-react";

export const NotFound = () => {
  return (
    <div className="main-content section-padding" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "65vh" }}>
      <div className="container" style={{ textAlign: "center", maxWidth: "520px" }}>
        
        <div
          style={{
            width: "90px",
            height: "90px",
            borderRadius: "50%",
            backgroundColor: "var(--primary-light)",
            color: "var(--primary)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "24px",
            boxShadow: "0 8px 20px rgba(255, 82, 0, 0.2)"
          }}
        >
          <UtensilsCrossed size={44} strokeWidth={2.2} />
        </div>

        <h1 style={{ fontSize: "4rem", fontWeight: 900, color: "var(--primary)", lineHeight: 1 }}>
          404
        </h1>

        <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--gray-900)", margin: "12px 0" }}>
          Oops! Recipe Not Found
        </h2>

        <p style={{ color: "var(--gray-600)", fontSize: "0.98rem", lineHeight: 1.6, marginBottom: "32px" }}>
          The page or dish you're searching for seems to have left the kitchen. Let's get you back to browsing delicious food.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
          <Link to="/" className="btn btn-primary btn-lg" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Home size={18} /> Return Home
          </Link>
          <Link to="/restaurants" className="btn btn-outline btn-lg" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Search size={18} /> Browse Restaurants
          </Link>
        </div>

      </div>
    </div>
  );
};

export default NotFound;
