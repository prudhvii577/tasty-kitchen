import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

export const EmptyState = ({
  icon: Icon = ShoppingBag,
  title = "Nothing here yet",
  description = "Explore our wide variety of restaurants and delicious dishes.",
  actionText = "Explore Food",
  actionLink = "/restaurants",
  onActionClick
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "64px 20px",
        maxWidth: "480px",
        margin: "0 auto"
      }}
    >
      <div
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          backgroundColor: "var(--primary-light)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--primary)",
          marginBottom: "20px",
          boxShadow: "0 4px 14px rgba(255, 82, 0, 0.15)"
        }}
      >
        <Icon size={38} strokeWidth={1.8} />
      </div>

      <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "8px", color: "var(--gray-900)" }}>
        {title}
      </h3>

      <p style={{ color: "var(--gray-500)", fontSize: "0.95rem", marginBottom: "24px", lineHeight: 1.5 }}>
        {description}
      </p>

      {onActionClick ? (
        <button className="btn btn-primary" onClick={onActionClick}>
          {actionText}
        </button>
      ) : actionLink ? (
        <Link to={actionLink} className="btn btn-primary">
          {actionText}
        </Link>
      ) : null}
    </div>
  );
};

export default EmptyState;
