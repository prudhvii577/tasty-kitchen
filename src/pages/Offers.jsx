import React, { useState } from "react";
import { Tag, Sparkles, HelpCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { offers } from "../data/offers";
import { OfferCard } from "../components/cards/OfferCard";

export const Offers = () => {
  const [filterType, setFilterType] = useState("all");

  const filteredOffers = offers.filter((o) => {
    if (filterType === "all") return true;
    if (filterType === "percentage") return o.discountType === "percentage";
    if (filterType === "fixed") return o.discountType === "fixed";
    if (filterType === "freedelivery") return o.discountType === "freedelivery";
    return true;
  });

  return (
    <div className="main-content section-padding-sm">
      <div className="container">
        
        {/* Page Header */}
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 36px auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 14px",
              borderRadius: "var(--radius-full)",
              backgroundColor: "var(--primary-light)",
              color: "var(--primary)",
              fontSize: "0.85rem",
              fontWeight: 700,
              marginBottom: "12px"
            }}
          >
            <Tag size={16} />
            <span>Tasty Deals & Promo Codes</span>
          </div>

          <h1 style={{ fontSize: "2.2rem", fontWeight: 900, color: "var(--gray-900)", marginBottom: "8px" }}>
            Discounts, Coupons & Offers
          </h1>
          <p style={{ color: "var(--gray-600)", fontSize: "0.98rem" }}>
            Save extra on every food order with these verified promo coupons. Click "Copy" and paste at checkout!
          </p>

          {/* Filter Pills */}
          <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "24px", flexWrap: "wrap" }}>
            {[
              { id: "all", label: "All Offers" },
              { id: "percentage", label: "Percentage % Off" },
              { id: "fixed", label: "Flat ₹ Cashbacks" },
              { id: "freedelivery", label: "Free Delivery" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterType(tab.id)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  backgroundColor: filterType === tab.id ? "var(--primary)" : "var(--white)",
                  color: filterType === tab.id ? "var(--white)" : "var(--gray-700)",
                  border: filterType === tab.id ? "1px solid var(--primary)" : "1px solid var(--gray-300)",
                  boxShadow: filterType === tab.id ? "0 4px 12px rgba(255, 82, 0, 0.25)" : "none",
                  transition: "all var(--transition-fast)"
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Offers Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "24px",
            marginBottom: "48px"
          }}
        >
          {filteredOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>

        {/* How to Redeem Coupon Explainer */}
        <div
          className="card"
          style={{
            padding: "32px",
            backgroundColor: "var(--white)",
            borderRadius: "var(--radius-xl)",
            border: "1px solid var(--gray-200)"
          }}
        >
          <h3 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
            <HelpCircle size={20} color="var(--primary)" />
            <span>How to Redeem Coupons on Tasty Kitchen</span>
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "24px"
            }}
          >
            <div>
              <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: "var(--primary-light)", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, marginBottom: "10px" }}>
                1
              </div>
              <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "4px" }}>Choose an Offer</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--gray-600)" }}>
                Browse the coupons above and click the <strong>Copy</strong> button on your preferred deal.
              </p>
            </div>

            <div>
              <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: "var(--primary-light)", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, marginBottom: "10px" }}>
                2
              </div>
              <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "4px" }}>Add Food to Cart</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--gray-600)" }}>
                Select delicious dishes from any participating restaurant that meet the minimum order value.
              </p>
            </div>

            <div>
              <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: "var(--primary-light)", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, marginBottom: "10px" }}>
                3
              </div>
              <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "4px" }}>Paste & Save</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--gray-600)" }}>
                Paste the copied code in the <strong>Cart</strong> coupon box to see your instant discount!
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Offers;
