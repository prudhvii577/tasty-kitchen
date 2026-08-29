import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Heart,
  ShoppingBag,
  LogOut,
  Home,
  Briefcase,
  ShieldCheck
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import { useToast } from "../context/ToastContext";
import { Modal } from "../components/common/Modal";
import { isValidPhone, isValidPincode } from "../utils/validators";

export const Profile = () => {
  const navigate = useNavigate();
  const { user, updateProfile, savedAddresses, addAddress, updateAddress, deleteAddress, setDefaultAddress, logout } = useAuth();
  const { favorites } = useFavorites();
  const { addToast } = useToast();

  const [ordersCount] = useState(() => {
    try {
      const saved = localStorage.getItem("tasty_kitchen_orders");
      return saved ? JSON.parse(saved).length : 0;
    } catch {
      return 0;
    }
  });

  // Edit Profile Modal
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profileFormData, setProfileFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || ""
  });

  // Address Modal (Add / Edit)
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addressFormData, setAddressFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    house: "",
    street: "",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560095",
    type: "Home",
    isDefault: false
  });
  const [addressErrors, setAddressErrors] = useState({});

  // Profile update submit
  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (!profileFormData.name.trim()) return;

    updateProfile({
      name: profileFormData.name.trim(),
      phone: profileFormData.phone.trim()
    });
    addToast("Profile updated successfully!", "success");
    setProfileModalOpen(false);
  };

  // Open address modal for add or edit
  const handleOpenAddAddress = () => {
    setEditingAddressId(null);
    setAddressFormData({
      name: user?.name || "",
      phone: user?.phone ? user.phone.replace(/[^0-9]/g, "").slice(-10) : "",
      house: "",
      street: "",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560095",
      type: "Home",
      isDefault: savedAddresses.length === 0
    });
    setAddressErrors({});
    setAddressModalOpen(true);
  };

  const handleOpenEditAddress = (addr) => {
    setEditingAddressId(addr.id);
    setAddressFormData({ ...addr });
    setAddressErrors({});
    setAddressModalOpen(true);
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!addressFormData.name.trim()) errs.name = "Name is required";
    if (!addressFormData.house.trim()) errs.house = "House/Flat number is required";
    if (!addressFormData.street.trim()) errs.street = "Street/Area is required";
    if (!isValidPhone(addressFormData.phone)) errs.phone = "Enter a valid 10-digit mobile number";
    if (!isValidPincode(addressFormData.pincode)) errs.pincode = "Enter a valid 6-digit PIN code";

    setAddressErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (editingAddressId) {
      updateAddress(editingAddressId, addressFormData);
      addToast("Address updated successfully!", "success");
    } else {
      addAddress(addressFormData);
      addToast("New address saved successfully!", "success");
    }
    setAddressModalOpen(false);
  };

  return (
    <div className="main-content section-padding-sm">
      <div className="container" style={{ maxWidth: "920px" }}>
        
        {/* User Info Header Card */}
        <div
          className="card"
          style={{
            padding: "32px",
            marginBottom: "32px",
            border: "1px solid var(--gray-200)",
            background: "linear-gradient(135deg, #FFFFFF 0%, #FFF9F5 100%)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
            
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80"}
                alt={user?.name}
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "3px solid var(--white)",
                  boxShadow: "var(--shadow-md)"
                }}
              />
              <div>
                <h1 style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--gray-900)" }}>
                  {user?.name}
                </h1>
                <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap", marginTop: "4px", fontSize: "0.85rem", color: "var(--gray-600)" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <Mail size={14} color="var(--primary)" /> {user?.email}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <Phone size={14} color="var(--primary)" /> {user?.phone}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setProfileFormData({ name: user?.name || "", phone: user?.phone || "" });
                  setProfileModalOpen(true);
                }}
              >
                <Edit2 size={14} /> Edit Profile
              </button>

              <button
                className="btn btn-outline-gray btn-sm"
                onClick={() => {
                  logout();
                  addToast("Signed out successfully", "info");
                  navigate("/login");
                }}
                style={{ color: "var(--danger)" }}
              >
                <LogOut size={14} /> Logout
              </button>
            </div>

          </div>

          {/* Quick Stats Counter Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "16px",
              marginTop: "28px",
              paddingTop: "20px",
              borderTop: "1px solid var(--gray-200)",
              textAlign: "center"
            }}
          >
            <Link to="/orders" style={{ padding: "10px", backgroundColor: "var(--white)", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-200)" }}>
              <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--primary)" }}>{ordersCount}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--gray-500)", fontWeight: 600 }}>Total Orders</div>
            </Link>

            <Link to="/favorites" style={{ padding: "10px", backgroundColor: "var(--white)", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-200)" }}>
              <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--danger)" }}>{favorites.length}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--gray-500)", fontWeight: 600 }}>Saved Favorites</div>
            </Link>

            <div style={{ padding: "10px", backgroundColor: "var(--white)", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-200)" }}>
              <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--success)" }}>{savedAddresses.length}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--gray-500)", fontWeight: 600 }}>Saved Addresses</div>
            </div>
          </div>
        </div>

        {/* Saved Addresses Section */}
        <div style={{ marginBottom: "36px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" }}>
            <div>
              <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--gray-900)" }}>
                Saved Addresses
              </h2>
              <p style={{ color: "var(--gray-500)", fontSize: "0.88rem" }}>
                Manage your home, office, and other delivery drop locations
              </p>
            </div>

            <button className="btn btn-primary btn-sm" onClick={handleOpenAddAddress}>
              <Plus size={16} /> Add Address
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "18px" }}>
            {savedAddresses.map((addr) => (
              <div
                key={addr.id}
                className="card"
                style={{
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  border: addr.isDefault ? "2px solid var(--primary)" : "1px solid var(--gray-200)",
                  position: "relative"
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", fontWeight: 800, fontSize: "1rem" }}>
                      {addr.type === "Work" ? <Briefcase size={16} color="var(--primary)" /> : <Home size={16} color="var(--primary)" />}
                      <span>{addr.type}</span>
                    </div>

                    {addr.isDefault && (
                      <span className="badge badge-primary" style={{ fontSize: "0.72rem" }}>
                        DEFAULT
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--gray-800)", marginBottom: "4px" }}>
                    {addr.name}
                  </p>
                  <p style={{ fontSize: "0.85rem", color: "var(--gray-600)", lineHeight: 1.4, marginBottom: "8px" }}>
                    {addr.house}, {addr.street}, {addr.city} - {addr.pincode}
                  </p>
                  <p style={{ fontSize: "0.8rem", color: "var(--gray-500)" }}>
                    Phone: {addr.phone}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: "16px",
                    paddingTop: "12px",
                    borderTop: "1px solid var(--gray-100)"
                  }}
                >
                  {!addr.isDefault ? (
                    <button
                      onClick={() => setDefaultAddress(addr.id)}
                      style={{ fontSize: "0.78rem", color: "var(--primary)", fontWeight: 700 }}
                    >
                      Set as Default
                    </button>
                  ) : <div />}

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => handleOpenEditAddress(addr)}
                      style={{ color: "var(--gray-600)", padding: "4px" }}
                      aria-label="Edit address"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => {
                        deleteAddress(addr.id);
                        addToast("Address deleted", "info");
                      }}
                      style={{ color: "var(--danger)", padding: "4px" }}
                      aria-label="Delete address"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Edit Profile Modal */}
      <Modal isOpen={profileModalOpen} onClose={() => setProfileModalOpen(false)} title="Edit Profile Details" maxWidth="450px">
        <form onSubmit={handleProfileSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              value={profileFormData.name}
              onChange={(e) => setProfileFormData({ ...profileFormData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Mobile Number</label>
            <input
              type="tel"
              className="form-input"
              value={profileFormData.phone}
              onChange={(e) => setProfileFormData({ ...profileFormData, phone: e.target.value })}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" }}>
            <button type="button" className="btn btn-ghost" onClick={() => setProfileModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </Modal>

      {/* Add / Edit Address Modal */}
      <Modal isOpen={addressModalOpen} onClose={() => setAddressModalOpen(false)} title={editingAddressId ? "Edit Address" : "Add New Delivery Address"} maxWidth="500px">
        <form onSubmit={handleAddressSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          
          <div style={{ display: "flex", gap: "10px", marginBottom: "4px" }}>
            {["Home", "Work", "Other"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setAddressFormData({ ...addressFormData, type: t })}
                style={{
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  border: addressFormData.type === t ? "1.5px solid var(--primary)" : "1px solid var(--gray-300)",
                  backgroundColor: addressFormData.type === t ? "var(--primary-light)" : "var(--white)",
                  color: addressFormData.type === t ? "var(--primary)" : "var(--gray-700)"
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Recipient Name *</label>
              <input
                type="text"
                className={`form-input ${addressErrors.name ? "input-error" : ""}`}
                value={addressFormData.name}
                onChange={(e) => setAddressFormData({ ...addressFormData, name: e.target.value })}
              />
              {addressErrors.name && <span className="error-text">{addressErrors.name}</span>}
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Phone Number *</label>
              <input
                type="tel"
                className={`form-input ${addressErrors.phone ? "input-error" : ""}`}
                value={addressFormData.phone}
                onChange={(e) => setAddressFormData({ ...addressFormData, phone: e.target.value })}
                maxLength={10}
              />
              {addressErrors.phone && <span className="error-text">{addressErrors.phone}</span>}
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Flat / House / Floor *</label>
            <input
              type="text"
              className={`form-input ${addressErrors.house ? "input-error" : ""}`}
              value={addressFormData.house}
              onChange={(e) => setAddressFormData({ ...addressFormData, house: e.target.value })}
            />
            {addressErrors.house && <span className="error-text">{addressErrors.house}</span>}
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Street / Area *</label>
            <input
              type="text"
              className={`form-input ${addressErrors.street ? "input-error" : ""}`}
              value={addressFormData.street}
              onChange={(e) => setAddressFormData({ ...addressFormData, street: e.target.value })}
            />
            {addressErrors.street && <span className="error-text">{addressErrors.street}</span>}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">City</label>
              <input
                type="text"
                className="form-input"
                value={addressFormData.city}
                onChange={(e) => setAddressFormData({ ...addressFormData, city: e.target.value })}
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">PIN Code *</label>
              <input
                type="text"
                className={`form-input ${addressErrors.pincode ? "input-error" : ""}`}
                value={addressFormData.pincode}
                onChange={(e) => setAddressFormData({ ...addressFormData, pincode: e.target.value })}
                maxLength={6}
              />
              {addressErrors.pincode && <span className="error-text">{addressErrors.pincode}</span>}
            </div>
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", marginTop: "6px", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={addressFormData.isDefault}
              onChange={(e) => setAddressFormData({ ...addressFormData, isDefault: e.target.checked })}
              style={{ accentColor: "var(--primary)" }}
            />
            <span>Make this my default delivery address</span>
          </label>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "12px" }}>
            <button type="button" className="btn btn-ghost" onClick={() => setAddressModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingAddressId ? "Save Changes" : "Save Address"}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default Profile;
