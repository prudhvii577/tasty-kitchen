import React from "react";
import { Link } from "react-router-dom";

export const CategoryCard = ({ category }) => {
  if (!category) return null;

  return (
    <Link
      to={`/restaurants?cuisine=${encodeURIComponent(category.name)}`}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: "10px",
        padding: "12px",
        borderRadius: "var(--radius-lg)",
        transition: "all var(--transition-normal)"
      }}
      className="category-pill"
    >
      <div
        style={{
          width: "90px",
          height: "90px",
          borderRadius: "50%",
          overflow: "hidden",
          border: "3px solid var(--white)",
          boxShadow: "0 6px 16px rgba(0, 0, 0, 0.08)",
          position: "relative",
          backgroundColor: "var(--gray-100)"
        }}
      >
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.3s ease"
          }}
        />
      </div>

      <div>
        <h4
          style={{
            fontSize: "0.95rem",
            fontWeight: 700,
            color: "var(--gray-800)",
            lineHeight: 1.2
          }}
        >
          {category.name}
        </h4>
        {category.itemCount && (
          <span style={{ fontSize: "0.75rem", color: "var(--gray-400)", fontWeight: 500 }}>
            {category.itemCount}+ options
          </span>
        )}
      </div>

      <style>{`
        .category-pill:hover img {
          transform: scale(1.1);
        }
        .category-pill:hover h4 {
          color: var(--primary);
        }
      `}</style>
    </Link>
  );
};

export default CategoryCard;
