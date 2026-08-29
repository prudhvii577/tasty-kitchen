import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  UtensilsCrossed,
  Search,
  ShoppingBag,
  Heart,
  User,
  Percent,
  MapPin,
  Menu,
  X,
  ChevronDown,
  LogOut
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { useAuth } from "../../context/AuthContext";

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { itemCount } = useCart();
  const { favorites } = useFavorites();
  const { user, isAuthenticated, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("Koramangala, Bangalore");
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const locations = [
    "Koramangala, Bangalore",
    "Indiranagar, Bangalore",
    "HSR Layout, Bangalore",
    "Whitefield, Bangalore",
    "Jayanagar, Bangalore",
    "Connaught Place, New Delhi",
    "Bandra West, Mumbai",
    "Banjara Hills, Hyderabad"
  ];

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    setLocationDropdownOpen(false);
  }, [location.pathname]);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 900,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--gray-200)",
        boxShadow: "var(--shadow-xs)"
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", height: "var(--nav-height)", justifyContent: "space-between" }}>
        
        {/* Left: Brand Logo & Location */}
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "12px",
                backgroundColor: "var(--primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--white)",
                boxShadow: "0 4px 12px rgba(255, 82, 0, 0.35)"
              }}
            >
              <UtensilsCrossed size={24} strokeWidth={2.4} />
            </div>
            <div>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.45rem",
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                  color: "var(--gray-900)",
                  display: "block",
                  lineHeight: 1.1
                }}
              >
                Tasty<span style={{ color: "var(--primary)" }}>Kitchen</span>
              </span>
              <span style={{ fontSize: "0.72rem", color: "var(--gray-500)", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                Food Delivery
              </span>
            </div>
          </Link>

          {/* Location Selector (Desktop) */}
          <div className="desktop-only" style={{ position: "relative" }}>
            <button
              onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                borderRadius: "var(--radius-full)",
                backgroundColor: "var(--gray-100)",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "var(--gray-700)",
                transition: "background var(--transition-fast)"
              }}
            >
              <MapPin size={15} color="var(--primary)" />
              <span style={{ maxWidth: "160px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {selectedLocation}
              </span>
              <ChevronDown size={14} color="var(--gray-500)" />
            </button>

            {locationDropdownOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  marginTop: "8px",
                  backgroundColor: "var(--white)",
                  borderRadius: "var(--radius-md)",
                  boxShadow: "var(--shadow-xl)",
                  border: "1px solid var(--gray-200)",
                  width: "220px",
                  zIndex: 100,
                  overflow: "hidden",
                  animation: "scaleUp 0.15s ease-out"
                }}
              >
                <div style={{ padding: "8px 12px", fontSize: "0.75rem", fontWeight: 700, color: "var(--gray-400)", textTransform: "uppercase" }}>
                  Select Delivery Location
                </div>
                {locations.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      setSelectedLocation(loc);
                      setLocationDropdownOpen(false);
                    }}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "10px 14px",
                      fontSize: "0.85rem",
                      color: selectedLocation === loc ? "var(--primary)" : "var(--gray-700)",
                      fontWeight: selectedLocation === loc ? 700 : 500,
                      backgroundColor: selectedLocation === loc ? "var(--primary-light)" : "transparent",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px"
                    }}
                  >
                    <MapPin size={13} />
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center/Right Nav Links (Desktop) */}
        <nav className="desktop-only" style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          <NavLink
            to="/"
            style={({ isActive }) => ({
              fontWeight: 600,
              fontSize: "0.95rem",
              color: isActive ? "var(--primary)" : "var(--gray-700)"
            })}
          >
            Home
          </NavLink>

          <NavLink
            to="/restaurants"
            style={({ isActive }) => ({
              fontWeight: 600,
              fontSize: "0.95rem",
              color: isActive ? "var(--primary)" : "var(--gray-700)"
            })}
          >
            Restaurants
          </NavLink>

          <NavLink
            to="/offers"
            style={({ isActive }) => ({
              fontWeight: 600,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              color: isActive ? "var(--primary)" : "var(--gray-700)"
            })}
          >
            <Percent size={15} color="var(--primary)" />
            Offers
          </NavLink>

          <NavLink
            to="/search"
            style={({ isActive }) => ({
              fontWeight: 600,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: isActive ? "var(--primary)" : "var(--gray-700)"
            })}
          >
            <Search size={16} />
            Search
          </NavLink>
        </nav>

        {/* Right Action Icons (Desktop) */}
        <div className="desktop-only" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* Favorites link */}
          <Link
            to="/favorites"
            className="btn-icon"
            style={{
              backgroundColor: "var(--gray-100)",
              position: "relative",
              color: favorites.length > 0 ? "var(--danger)" : "var(--gray-700)"
            }}
            title="Favorite Restaurants"
            aria-label="Favorites"
          >
            <Heart size={19} fill={favorites.length > 0 ? "currentColor" : "none"} />
            {favorites.length > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-3px",
                  right: "-3px",
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  backgroundColor: "var(--danger)",
                  color: "var(--white)",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {favorites.length}
              </span>
            )}
          </Link>

          {/* Cart link */}
          <Link
            to="/cart"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "var(--radius-full)",
              backgroundColor: itemCount > 0 ? "var(--primary)" : "var(--gray-100)",
              color: itemCount > 0 ? "var(--white)" : "var(--gray-800)",
              fontWeight: 700,
              fontSize: "0.9rem",
              boxShadow: itemCount > 0 ? "0 4px 14px rgba(255, 82, 0, 0.35)" : "none",
              transition: "all var(--transition-fast)"
            }}
          >
            <ShoppingBag size={18} />
            <span>Cart</span>
            {itemCount > 0 && (
              <span
                style={{
                  backgroundColor: "var(--white)",
                  color: "var(--primary)",
                  borderRadius: "var(--radius-full)",
                  padding: "2px 7px",
                  fontSize: "0.78rem",
                  fontWeight: 800
                }}
              >
                {itemCount}
              </span>
            )}
          </Link>

          {/* User Profile / Login */}
          {isAuthenticated ? (
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "4px 8px 4px 4px",
                  borderRadius: "var(--radius-full)",
                  backgroundColor: "var(--gray-100)",
                  fontWeight: 600,
                  fontSize: "0.88rem",
                  color: "var(--gray-800)"
                }}
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover" }}
                />
                <span style={{ maxWidth: "100px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {user.name.split(" ")[0]}
                </span>
                <ChevronDown size={14} color="var(--gray-500)" />
              </button>

              {userDropdownOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    right: 0,
                    marginTop: "8px",
                    backgroundColor: "var(--white)",
                    borderRadius: "var(--radius-md)",
                    boxShadow: "var(--shadow-xl)",
                    border: "1px solid var(--gray-200)",
                    width: "200px",
                    zIndex: 100,
                    overflow: "hidden",
                    animation: "scaleUp 0.15s ease-out"
                  }}
                >
                  <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--gray-100)" }}>
                    <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--gray-900)" }}>{user.name}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--gray-500)", overflow: "hidden", textOverflow: "ellipsis" }}>{user.email}</div>
                  </div>
                  <Link
                    to="/profile"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 14px",
                      fontSize: "0.88rem",
                      color: "var(--gray-700)"
                    }}
                  >
                    <User size={16} /> My Profile & Addresses
                  </Link>
                  <Link
                    to="/orders"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 14px",
                      fontSize: "0.88rem",
                      color: "var(--gray-700)"
                    }}
                  >
                    <ShoppingBag size={16} /> My Orders
                  </Link>
                  <Link
                    to="/favorites"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 14px",
                      fontSize: "0.88rem",
                      color: "var(--gray-700)"
                    }}
                  >
                    <Heart size={16} /> Saved Restaurants
                  </Link>
                  <div style={{ borderTop: "1px solid var(--gray-100)" }} />
                  <button
                    onClick={() => {
                      logout();
                      setUserDropdownOpen(false);
                    }}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 14px",
                      fontSize: "0.88rem",
                      color: "var(--danger)"
                    }}
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              <User size={16} /> Login
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="mobile-only" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Link
            to="/cart"
            style={{
              position: "relative",
              padding: "8px",
              color: "var(--gray-800)"
            }}
            aria-label="Cart"
          >
            <ShoppingBag size={22} />
            {itemCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "2px",
                  right: "2px",
                  backgroundColor: "var(--primary)",
                  color: "var(--white)",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {itemCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              padding: "8px",
              color: "var(--gray-800)"
            }}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="mobile-only"
          style={{
            position: "fixed",
            top: "var(--nav-height)",
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(11, 15, 25, 0.5)",
            zIndex: 999
          }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            style={{
              backgroundColor: "var(--white)",
              padding: "24px 20px",
              boxShadow: "var(--shadow-xl)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              maxHeight: "80vh",
              overflowY: "auto"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", paddingBottom: "12px", borderBottom: "1px solid var(--gray-200)" }}>
              <MapPin size={16} color="var(--primary)" />
              <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--gray-800)" }}>{selectedLocation}</span>
            </div>

            <Link to="/" style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--gray-800)", padding: "8px 0" }}>
              Home
            </Link>
            <Link to="/restaurants" style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--gray-800)", padding: "8px 0" }}>
              All Restaurants
            </Link>
            <Link to="/offers" style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--gray-800)", padding: "8px 0", display: "flex", alignItems: "center", gap: "6px" }}>
              <Percent size={18} color="var(--primary)" /> Offers & Deals
            </Link>
            <Link to="/search" style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--gray-800)", padding: "8px 0", display: "flex", alignItems: "center", gap: "6px" }}>
              <Search size={18} /> Search Food & Places
            </Link>
            <Link to="/favorites" style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--gray-800)", padding: "8px 0", display: "flex", alignItems: "center", gap: "6px" }}>
              <Heart size={18} color="var(--danger)" /> Favorite Restaurants ({favorites.length})
            </Link>
            <Link to="/orders" style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--gray-800)", padding: "8px 0", display: "flex", alignItems: "center", gap: "6px" }}>
              <ShoppingBag size={18} /> My Orders
            </Link>
            <Link to="/profile" style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--gray-800)", padding: "8px 0", display: "flex", alignItems: "center", gap: "6px" }}>
              <User size={18} /> My Profile & Addresses
            </Link>

            <div style={{ paddingTop: "12px", borderTop: "1px solid var(--gray-200)" }}>
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="btn btn-outline-gray btn-block"
                >
                  <LogOut size={16} /> Sign Out ({user.name})
                </button>
              ) : (
                <div style={{ display: "flex", gap: "10px" }}>
                  <Link to="/login" className="btn btn-primary btn-block">
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-outline btn-block">
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Global CSS for desktop-only and mobile-only display helpers */}
      <style>{`
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
