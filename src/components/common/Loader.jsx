import React from "react";

export const Spinner = ({ message = "Loading tasty food...", size = "md" }) => {
  const dimension = size === "sm" ? 24 : size === "lg" ? 48 : 36;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 20px",
        gap: "16px"
      }}
    >
      <div
        className="spinner"
        style={{ width: `${dimension}px`, height: `${dimension}px` }}
      />
      {message && (
        <p style={{ color: "var(--gray-600)", fontWeight: 500, fontSize: "0.95rem" }}>
          {message}
        </p>
      )}
    </div>
  );
};

export const RestaurantSkeleton = ({ count = 6 }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "24px"
      }}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="card"
          style={{ padding: "0", overflow: "hidden" }}
        >
          <div className="skeleton" style={{ height: "180px", width: "100%", borderRadius: "0" }} />
          <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div className="skeleton" style={{ height: "20px", width: "70%" }} />
            <div className="skeleton" style={{ height: "14px", width: "50%" }} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
              <div className="skeleton" style={{ height: "18px", width: "30%" }} />
              <div className="skeleton" style={{ height: "18px", width: "35%" }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const DishSkeleton = ({ count = 4 }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "20px"
      }}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="card"
          style={{ padding: "16px", display: "flex", gap: "16px" }}
        >
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
            <div className="skeleton" style={{ height: "16px", width: "30%" }} />
            <div className="skeleton" style={{ height: "20px", width: "80%" }} />
            <div className="skeleton" style={{ height: "16px", width: "40%" }} />
            <div className="skeleton" style={{ height: "12px", width: "100%" }} />
          </div>
          <div className="skeleton" style={{ width: "100px", height: "100px", borderRadius: "12px", flexShrink: 0 }} />
        </div>
      ))}
    </div>
  );
};

export default Spinner;
