import React, { useState } from "react";
import { Tag, Copy, Check, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "../../context/ToastContext";

export const OfferCard = ({ offer }) => {
  const { addToast } = useToast();
  const [copied, setCopied] = useState(false);

  if (!offer) return null;

  const handleCopy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(offer.code);
    setCopied(true);
    addToast(`Coupon "${offer.code}" copied to clipboard!`, "success");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="card"
      style={{
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        border: "1.5px dashed var(--gray-300)",
        borderRadius: "var(--radius-xl)",
        background: "linear-gradient(145deg, #FFFFFF 0%, #FFF9F5 100%)",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Decorative colored edge */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          backgroundColor: "var(--primary)"
        }}
      />

      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
          <span className="badge badge-primary" style={{ textTransform: "uppercase" }}>
            <Tag size={12} /> {offer.badge || "SPECIAL"}
          </span>
          <span style={{ fontSize: "0.78rem", color: "var(--gray-400)", display: "flex", alignItems: "center", gap: "4px" }}>
            <Calendar size={12} /> Till {offer.validTill}
          </span>
        </div>

        <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--gray-900)", marginBottom: "6px" }}>
          {offer.title}
        </h3>

        <p style={{ fontSize: "0.86rem", color: "var(--gray-600)", lineHeight: 1.5, marginBottom: "18px" }}>
          {offer.description}
        </p>
      </div>

      <div>
        {/* Coupon Code Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 12px",
            backgroundColor: "var(--white)",
            borderRadius: "var(--radius-md)",
            border: "1.5px dashed var(--primary)",
            marginBottom: "14px"
          }}
        >
          <div>
            <div style={{ fontSize: "0.68rem", color: "var(--gray-400)", textTransform: "uppercase", fontWeight: 700 }}>
              Promo Code
            </div>
            <div style={{ fontFamily: "monospace", fontSize: "1.05rem", fontWeight: 800, color: "var(--primary)", letterSpacing: "0.08em" }}>
              {offer.code}
            </div>
          </div>

          <button
            onClick={handleCopy}
            className={`btn btn-sm ${copied ? "btn-secondary" : "btn-outline"}`}
            style={{ padding: "6px 14px", fontSize: "0.8rem" }}
          >
            {copied ? (
              <>
                <Check size={14} color="var(--success)" /> Copied!
              </>
            ) : (
              <>
                <Copy size={14} /> Copy
              </>
            )}
          </button>
        </div>

        <Link
          to="/restaurants"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            fontSize: "0.84rem",
            fontWeight: 600,
            color: "var(--primary)"
          }}
        >
          <span>Apply code at restaurants</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default OfferCard;
