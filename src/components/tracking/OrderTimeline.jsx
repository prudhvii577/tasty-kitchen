import React from "react";
import { CheckCircle2, Clock, ChefHat, Bike, Home, Check } from "lucide-react";

export const ORDER_STAGES = [
  { id: "placed", title: "Order Placed", desc: "We have received your order", icon: CheckCircle2 },
  { id: "confirmed", title: "Restaurant Confirmed", desc: "Kitchen accepted the order", icon: Clock },
  { id: "preparing", title: "Preparing Food", desc: "Chef is cooking your fresh meal", icon: ChefHat },
  { id: "out_for_delivery", title: "Out for Delivery", desc: "Delivery partner is on the way", icon: Bike },
  { id: "delivered", title: "Delivered", desc: "Enjoy your delicious food!", icon: Home }
];

export const OrderTimeline = ({ currentStep = 2, onAdvanceStep }) => {
  return (
    <div
      style={{
        backgroundColor: "var(--white)",
        borderRadius: "var(--radius-xl)",
        padding: "28px",
        border: "1px solid var(--gray-200)",
        boxShadow: "var(--shadow-sm)"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--gray-900)" }}>
            Live Order Status
          </h3>
          <p style={{ fontSize: "0.85rem", color: "var(--gray-500)", marginTop: "2px" }}>
            Real-time simulated tracking for Tasty Kitchen
          </p>
        </div>

        {/* Interactive simulation stepper button */}
        {onAdvanceStep && currentStep < ORDER_STAGES.length - 1 && (
          <button
            onClick={onAdvanceStep}
            className="btn btn-outline btn-sm"
            style={{ fontSize: "0.8rem", padding: "6px 12px" }}
          >
            ⚡ Fast-Forward Status
          </button>
        )}
      </div>

      {/* Timeline Steps */}
      <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "28px" }}>
        {ORDER_STAGES.map((stage, idx) => {
          const isDone = idx < currentStep;
          const isCurrent = idx === currentStep;
          const isPending = idx > currentStep;
          const Icon = stage.icon;

          return (
            <div key={stage.id} style={{ display: "flex", alignItems: "flex-start", gap: "20px", position: "relative" }}>
              {/* Connecting line */}
              {idx < ORDER_STAGES.length - 1 && (
                <div
                  style={{
                    position: "absolute",
                    top: "38px",
                    left: "19px",
                    bottom: "-28px",
                    width: "3px",
                    backgroundColor: isDone ? "var(--success)" : "var(--gray-200)",
                    zIndex: 1,
                    transition: "background-color 0.4s ease"
                  }}
                />
              )}

              {/* Step Circle Icon */}
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: isDone
                    ? "var(--success)"
                    : isCurrent
                    ? "var(--primary)"
                    : "var(--gray-100)",
                  color: isDone || isCurrent ? "var(--white)" : "var(--gray-400)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 2,
                  boxShadow: isCurrent
                    ? "0 0 0 5px var(--primary-light), 0 4px 10px rgba(255, 82, 0, 0.3)"
                    : "none",
                  transition: "all 0.3s ease",
                  flexShrink: 0
                }}
              >
                {isDone ? <Check size={20} strokeWidth={3} /> : <Icon size={20} />}
              </div>

              {/* Step Text Info */}
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <h4
                    style={{
                      fontSize: "1rem",
                      fontWeight: isCurrent || isDone ? 800 : 600,
                      color: isCurrent ? "var(--primary)" : isDone ? "var(--gray-900)" : "var(--gray-400)"
                    }}
                  >
                    {stage.title}
                  </h4>
                  {isCurrent && (
                    <span
                      className="badge badge-primary"
                      style={{ fontSize: "0.7rem", padding: "2px 8px", animation: "pulse 2s infinite" }}
                    >
                      In Progress
                    </span>
                  )}
                  {isDone && (
                    <span
                      style={{ fontSize: "0.75rem", color: "var(--success)", fontWeight: 700 }}
                    >
                      Completed
                    </span>
                  )}
                </div>
                <p style={{ fontSize: "0.85rem", color: isPending ? "var(--gray-400)" : "var(--gray-600)", marginTop: "2px" }}>
                  {stage.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTimeline;
