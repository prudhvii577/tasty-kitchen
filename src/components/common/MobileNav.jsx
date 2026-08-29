import React from "react";
import { NavLink } from "react-router-dom";
import { Home, UtensilsCrossed, Search, ShoppingBag, User } from "lucide-react";
import { useCart } from "../../context/CartContext";

export const MobileNav = () => {
  const { itemCount } = useCart();

  return (
    <div
      className="mobile-only"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        height: "var(--mobile-nav-height)",
        backgroundColor: "rgba(255, 255, 255, 0.98)",
        backdropFilter: "blur(10px)",
        borderTop: "1px solid var(--gray-200)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        zIndex: 850,
        boxShadow: "0 -2px 10px rgba(0, 0, 0, 0.05)"
      }}
    >
      <NavLink
        to="/"
        style={({ isActive }) => ({
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "3px",
          color: isActive ? "var(--primary)" : "var(--gray-500)",
          fontSize: "0.72rem",
          fontWeight: isActive ? 700 : 500
        })}
      >
        <Home size={20} />
        <span>Home</span>
      </NavLink>

      <NavLink
        to="/restaurants"
        style={({ isActive }) => ({
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "3px",
          color: isActive ? "var(--primary)" : "var(--gray-500)",
          fontSize: "0.72rem",
          fontWeight: isActive ? 700 : 500
        })}
      >
        <UtensilsCrossed size={20} />
        <span>Restaurants</span>
      </NavLink>

      <NavLink
        to="/search"
        style={({ isActive }) => ({
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "3px",
          color: isActive ? "var(--primary)" : "var(--gray-500)",
          fontSize: "0.72rem",
          fontWeight: isActive ? 700 : 500
        })}
      >
        <Search size={20} />
        <span>Search</span>
      </NavLink>

      <NavLink
        to="/cart"
        style={({ isActive }) => ({
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "3px",
          position: "relative",
          color: isActive ? "var(--primary)" : "var(--gray-500)",
          fontSize: "0.72rem",
          fontWeight: isActive ? 700 : 500
        })}
      >
        <div style={{ position: "relative" }}>
          <ShoppingBag size={20} />
          {itemCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-4px",
                right: "-8px",
                backgroundColor: "var(--primary)",
                color: "var(--white)",
                borderRadius: "50%",
                width: "16px",
                height: "16px",
                fontSize: "0.65rem",
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              {itemCount}
            </span>
          )}
        </div>
        <span>Cart</span>
      </NavLink>

      <NavLink
        to="/profile"
        style={({ isActive }) => ({
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "3px",
          color: isActive ? "var(--primary)" : "var(--gray-500)",
          fontSize: "0.72rem",
          fontWeight: isActive ? 700 : 500
        })}
      >
        <User size={20} />
        <span>Profile</span>
      </NavLink>
    </div>
  );
};

export default MobileNav;
