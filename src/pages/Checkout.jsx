import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  MapPin,
  CreditCard,
  Smartphone,
  Banknote,
  CheckCircle2,
  Plus,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Home,
  Briefcase
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { formatCurrency, generateOrderId } from "../utils/formatters";
import { isValidPhone, isValidPincode, isValidEmail } from "../utils/validators";

export const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, restaurant, subtotal, deliveryFee, taxes, discount, grandTotal, clearCart } = useCart();
  const { user, savedAddresses, addAddress } = useAuth();
  const { addToast } = useToast();

  // If cart is empty, redirect
  if (cartItems.length === 0) {
    navigate("/cart");
    return null;
  }

  // Selected address state
  const defaultAddr = savedAddresses.find((a) => a.isDefault) || savedAddresses[0] || null;
  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddr?.id || "new");
  const [showNewAddressForm, setShowNewAddressForm] = useState(!defaultAddr);

  // New address form fields
  const [newAddr, setNewAddr] = useState({
    name: user?.name || "",
    phone: user?.phone ? user.phone.replace(/[^0-9]/g, "").slice(-10) : "",
    house: "",
    street: "",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560095",
    type: "Home"
  });
  const [addressErrors, setAddressErrors] = useState({});

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("user@okaxis");
  const [cardDetails, setCardDetails] = useState({
    number: "4532 •••• •••• 8892",
    name: user?.name || "Rahul Sharma",
    expiry: "12/28",
    cvv: "•••"
  });

  const [isProcessing, setIsProcessing] = useState(false);

  // Validate new address form
  const validateAddress = () => {
    const errs = {};
    if (!newAddr.name.trim()) errs.name = "Full Name is required";
    if (!newAddr.house.trim()) errs.house = "House / Flat number is required";
    if (!newAddr.street.trim()) errs.street = "Street / Area is required";
    if (!isValidPhone(newAddr.phone)) errs.phone = "Enter a valid 10-digit mobile number";
    if (!isValidPincode(newAddr.pincode)) errs.pincode = "Enter a valid 6-digit PIN code";

    setAddressErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    let deliveryAddress = null;

    if (showNewAddressForm || selectedAddressId === "new") {
      if (!validateAddress()) {
        addToast("Please fill all required address fields correctly", "error");
        return;
      }
      deliveryAddress = addAddress(newAddr);
    } else {
      deliveryAddress = savedAddresses.find((a) => a.id === selectedAddressId);
    }

    if (!deliveryAddress) {
      addToast("Please select a delivery address", "error");
      return;
    }

    setIsProcessing(true);

    // Simulate order placement
    setTimeout(() => {
      const orderId = generateOrderId();
      const newOrder = {
        id: orderId,
        restaurantId: restaurant?.id,
        restaurantName: restaurant?.name || "Tasty Kitchen Partner",
        date: new Date().toISOString(),
        items: [...cartItems],
        subtotal,
        deliveryFee,
        taxes,
        discount,
        grandTotal,
        paymentMethod:
          paymentMethod === "cod"
            ? "Cash on Delivery"
            : paymentMethod === "upi"
            ? `UPI (${upiId})`
            : "Credit / Debit Card",
        deliveryAddress,
        status: "Order Placed",
        estimatedTime: "30-40 mins"
      };

      // Save order to localStorage
      try {
        const existing = localStorage.getItem("tasty_kitchen_orders");
        const list = existing ? JSON.parse(existing) : [];
        list.unshift(newOrder);
        localStorage.setItem("tasty_kitchen_orders", JSON.stringify(list));
      } catch (err) {
        console.error(err);
      }

      // Clear cart
      clearCart();
      setIsProcessing(false);

      // Navigate to order confirmation
      navigate("/order-confirmation", { state: { order: newOrder } });
    }, 1200);
  };

  return (
    <div className="main-content section-padding-sm">
      <div className="container">
        
        <h1 style={{ fontSize: "1.85rem", fontWeight: 800, color: "var(--gray-900)", marginBottom: "24px" }}>
          Checkout & Place Order
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "32px", alignItems: "flex-start" }} className="checkout-layout">
          
          {/* LEFT: Address & Payment */}
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            
            {/* 1. DELIVERY ADDRESS SECTION */}
            <div
              className="card"
              style={{
                padding: "24px",
                border: "1px solid var(--gray-200)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: "var(--primary)", color: "var(--white)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>
                    1
                  </div>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--gray-900)" }}>
                    Delivery Address
                  </h3>
                </div>

                {savedAddresses.length > 0 && !showNewAddressForm && (
                  <button
                    type="button"
                    onClick={() => setShowNewAddressForm(true)}
                    className="btn btn-outline btn-sm"
                    style={{ display: "flex", alignItems: "center", gap: "4px" }}
                  >
                    <Plus size={14} /> Add New Address
                  </button>
                )}
              </div>

              {/* Saved Address Cards */}
              {!showNewAddressForm && savedAddresses.length > 0 && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "14px" }}>
                  {savedAddresses.map((addr) => {
                    const isSelected = selectedAddressId === addr.id;
                    return (
                      <div
                        key={addr.id}
                        onClick={() => setSelectedAddressId(addr.id)}
                        style={{
                          padding: "16px",
                          borderRadius: "var(--radius-md)",
                          border: isSelected ? "2px solid var(--primary)" : "1.5px solid var(--gray-200)",
                          backgroundColor: isSelected ? "var(--primary-50)" : "var(--white)",
                          cursor: "pointer",
                          transition: "all var(--transition-fast)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                          position: "relative"
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <span style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--gray-900)", display: "flex", alignItems: "center", gap: "6px" }}>
                            {addr.type === "Work" ? <Briefcase size={15} color="var(--primary)" /> : <Home size={15} color="var(--primary)" />}
                            {addr.type} ({addr.name})
                          </span>
                          {isSelected && <CheckCircle2 size={18} color="var(--primary)" />}
                        </div>
                        <p style={{ fontSize: "0.85rem", color: "var(--gray-600)", lineHeight: 1.4 }}>
                          {addr.house}, {addr.street}, {addr.city} - {addr.pincode}
                        </p>
                        <span style={{ fontSize: "0.78rem", color: "var(--gray-500)" }}>
                          Phone: {addr.phone}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* New Address Form */}
              {showNewAddressForm && (
                <div style={{ marginTop: "10px", padding: "18px", backgroundColor: "var(--gray-50)", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-200)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                    <h4 style={{ fontSize: "0.95rem", fontWeight: 700 }}>Enter Delivery Details</h4>
                    {savedAddresses.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowNewAddressForm(false)}
                        style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: 700 }}
                      >
                        Use Saved Address
                      </button>
                    )}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div className="form-group" style={{ marginBottom: "10px" }}>
                      <label className="form-label">Recipient Name *</label>
                      <input
                        type="text"
                        className={`form-input ${addressErrors.name ? "input-error" : ""}`}
                        value={newAddr.name}
                        onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                      />
                      {addressErrors.name && <span className="error-text">{addressErrors.name}</span>}
                    </div>

                    <div className="form-group" style={{ marginBottom: "10px" }}>
                      <label className="form-label">10-Digit Mobile Number *</label>
                      <input
                        type="tel"
                        className={`form-input ${addressErrors.phone ? "input-error" : ""}`}
                        value={newAddr.phone}
                        onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                        placeholder="e.g. 9876543210"
                        maxLength={10}
                      />
                      {addressErrors.phone && <span className="error-text">{addressErrors.phone}</span>}
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: "10px" }}>
                    <label className="form-label">Flat / House / Floor No. *</label>
                    <input
                      type="text"
                      className={`form-input ${addressErrors.house ? "input-error" : ""}`}
                      value={newAddr.house}
                      onChange={(e) => setNewAddr({ ...newAddr, house: e.target.value })}
                      placeholder="e.g. Flat 402, Block B"
                    />
                    {addressErrors.house && <span className="error-text">{addressErrors.house}</span>}
                  </div>

                  <div className="form-group" style={{ marginBottom: "10px" }}>
                    <label className="form-label">Street / Colony / Landmark *</label>
                    <input
                      type="text"
                      className={`form-input ${addressErrors.street ? "input-error" : ""}`}
                      value={newAddr.street}
                      onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                      placeholder="e.g. 80ft Road, Near Sony Signal"
                    />
                    {addressErrors.street && <span className="error-text">{addressErrors.street}</span>}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className="form-input"
                        value={newAddr.city}
                        onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">State</label>
                      <input
                        type="text"
                        className="form-input"
                        value={newAddr.state}
                        onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">PIN Code *</label>
                      <input
                        type="text"
                        className={`form-input ${addressErrors.pincode ? "input-error" : ""}`}
                        value={newAddr.pincode}
                        onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                        maxLength={6}
                      />
                      {addressErrors.pincode && <span className="error-text">{addressErrors.pincode}</span>}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. PAYMENT METHOD SELECTION */}
            <div
              className="card"
              style={{
                padding: "24px",
                border: "1px solid var(--gray-200)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: "var(--primary)", color: "var(--white)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>
                  2
                </div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--gray-900)" }}>
                  Payment Method (Simulation)
                </h3>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                
                {/* UPI Option */}
                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    padding: "16px",
                    borderRadius: "var(--radius-md)",
                    border: paymentMethod === "upi" ? "2px solid var(--primary)" : "1.5px solid var(--gray-200)",
                    backgroundColor: paymentMethod === "upi" ? "var(--primary-50)" : "var(--white)",
                    cursor: "pointer"
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                    style={{ accentColor: "var(--primary)", marginTop: "4px" }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, fontSize: "0.95rem", color: "var(--gray-900)" }}>
                      <Smartphone size={18} color="var(--primary)" />
                      <span>Instant UPI (Google Pay / PhonePe / Paytm / BHIM)</span>
                    </div>
                    <p style={{ fontSize: "0.82rem", color: "var(--gray-500)", marginTop: "2px" }}>
                      Scan QR or enter Virtual Payment Address
                    </p>

                    {paymentMethod === "upi" && (
                      <div style={{ marginTop: "12px" }}>
                        <input
                          type="text"
                          className="form-input"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="e.g. mobile@upi"
                          style={{ maxWidth: "320px", fontSize: "0.88rem" }}
                        />
                      </div>
                    )}
                  </div>
                </label>

                {/* Credit / Debit Card Option */}
                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    padding: "16px",
                    borderRadius: "var(--radius-md)",
                    border: paymentMethod === "card" ? "2px solid var(--primary)" : "1.5px solid var(--gray-200)",
                    backgroundColor: paymentMethod === "card" ? "var(--primary-50)" : "var(--white)",
                    cursor: "pointer"
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                    style={{ accentColor: "var(--primary)", marginTop: "4px" }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, fontSize: "0.95rem", color: "var(--gray-900)" }}>
                      <CreditCard size={18} color="var(--primary)" />
                      <span>Credit / Debit Card (Visa, Mastercard, RuPay)</span>
                    </div>
                    <p style={{ fontSize: "0.82rem", color: "var(--gray-500)", marginTop: "2px" }}>
                      Safe 256-bit encrypted frontend checkout simulation
                    </p>

                    {paymentMethod === "card" && (
                      <div style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", maxWidth: "420px" }}>
                        <input
                          type="text"
                          className="form-input"
                          value={cardDetails.number}
                          readOnly
                          style={{ gridColumn: "span 2", fontSize: "0.85rem" }}
                        />
                        <input
                          type="text"
                          className="form-input"
                          value={cardDetails.expiry}
                          readOnly
                          style={{ fontSize: "0.85rem" }}
                        />
                        <input
                          type="text"
                          className="form-input"
                          value={cardDetails.cvv}
                          readOnly
                          style={{ fontSize: "0.85rem" }}
                        />
                      </div>
                    )}
                  </div>
                </label>

                {/* Cash on Delivery */}
                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    padding: "16px",
                    borderRadius: "var(--radius-md)",
                    border: paymentMethod === "cod" ? "2px solid var(--primary)" : "1.5px solid var(--gray-200)",
                    backgroundColor: paymentMethod === "cod" ? "var(--primary-50)" : "var(--white)",
                    cursor: "pointer"
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    style={{ accentColor: "var(--primary)", marginTop: "4px" }}
                  />
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, fontSize: "0.95rem", color: "var(--gray-900)" }}>
                      <Banknote size={18} color="var(--primary)" />
                      <span>Cash on Delivery (Pay upon arrival)</span>
                    </div>
                    <p style={{ fontSize: "0.82rem", color: "var(--gray-500)", marginTop: "2px" }}>
                      Pay via Cash or UPI at your doorstep when food arrives
                    </p>
                  </div>
                </label>

              </div>
            </div>

          </div>

          {/* RIGHT: Order Recap & Place Order CTA */}
          <div>
            <div
              className="card"
              style={{
                padding: "24px",
                border: "1px solid var(--gray-200)",
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}
            >
              <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--gray-900)", paddingBottom: "12px", borderBottom: "1px solid var(--gray-100)" }}>
                Order Summary
              </h3>

              <div style={{ fontSize: "0.88rem", color: "var(--gray-600)" }}>
                From: <strong style={{ color: "var(--gray-900)" }}>{restaurant?.name}</strong>
              </div>

              {/* Items recap list */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "180px", overflowY: "auto" }}>
                {cartItems.map((item) => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.86rem" }}>
                    <span>{item.quantity}x {item.name}</span>
                    <span style={{ fontWeight: 600 }}>{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "1px dashed var(--gray-200)", paddingTop: "12px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.85rem", color: "var(--gray-600)" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Item Total</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? "FREE" : formatCurrency(deliveryFee)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Taxes (GST 5%)</span>
                  <span>{formatCurrency(taxes)}</span>
                </div>
                {discount > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--success)", fontWeight: 700 }}>
                    <span>Discount</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}
              </div>

              <div style={{ borderTop: "2px solid var(--gray-200)", paddingTop: "14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--gray-900)" }}>Total Amount</span>
                <span style={{ fontSize: "1.45rem", fontWeight: 900, color: "var(--primary)" }}>{formatCurrency(grandTotal)}</span>
              </div>

              {/* Place Order CTA Button */}
              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="btn btn-primary btn-lg btn-block"
                style={{ marginTop: "8px", padding: "16px" }}
              >
                {isProcessing ? (
                  <span>Simulating Order...</span>
                ) : (
                  <>
                    <span>Place Order • {formatCurrency(grandTotal)}</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", color: "var(--gray-500)", justifyContent: "center" }}>
                <ShieldCheck size={14} color="var(--success)" />
                <span>Simulation mode: No actual money will be charged</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .checkout-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Checkout;
