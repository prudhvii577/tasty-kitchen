import React from "react";
import { Star, CheckCircle2 } from "lucide-react";

export const ReviewCard = ({ review }) => {
  if (!review) return null;

  return (
    <div
      className="card"
      style={{
        padding: "18px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        backgroundColor: "var(--white)",
        border: "1px solid var(--gray-200)"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img
            src={review.userAvatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"}
            alt={review.userName}
            style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }}
          />
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--gray-900)" }}>
                {review.userName}
              </span>
              {review.isVerified && (
                <span title="Verified Diner" style={{ display: "inline-flex", color: "var(--success)" }}>
                  <CheckCircle2 size={15} />
                </span>
              )}
            </div>
            <span style={{ fontSize: "0.78rem", color: "var(--gray-400)" }}>
              {review.date}
            </span>
          </div>
        </div>

        {/* Rating Stars */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2px",
            backgroundColor: "var(--success-light)",
            padding: "3px 8px",
            borderRadius: "var(--radius-xs)",
            color: "var(--success)",
            fontWeight: 800,
            fontSize: "0.85rem"
          }}
        >
          <span>{review.rating}</span>
          <Star size={13} fill="currentColor" stroke="none" />
        </div>
      </div>

      <p style={{ fontSize: "0.88rem", color: "var(--gray-700)", lineHeight: 1.5 }}>
        "{review.comment}"
      </p>
    </div>
  );
};

export default ReviewCard;
