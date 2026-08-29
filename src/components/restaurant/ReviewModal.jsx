import React, { useState } from "react";
import { Modal } from "../common/Modal";
import { Star } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export const ReviewModal = ({ isOpen, onClose, restaurantId, restaurantName, onReviewAdded }) => {
  const { user } = useAuth();
  const { addToast } = useToast();

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [userName, setUserName] = useState(user?.name || "Food Lover");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError("Please write a few words about your dining experience.");
      return;
    }

    const newReview = {
      id: `user-rev-${Date.now()}`,
      restaurantId,
      userName: userName.trim() || "Food Lover",
      userAvatar: user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
      rating,
      date: "Just now",
      comment: comment.trim(),
      isVerified: true
    };

    // Save to localStorage
    try {
      const existing = localStorage.getItem("tasty_kitchen_custom_reviews");
      const list = existing ? JSON.parse(existing) : [];
      list.unshift(newReview);
      localStorage.setItem("tasty_kitchen_custom_reviews", JSON.stringify(list));
    } catch (e) {
      console.error(e);
    }

    if (onReviewAdded) {
      onReviewAdded(newReview);
    }

    addToast(`Thank you for reviewing ${restaurantName}!`, "success");
    setComment("");
    setError("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Review ${restaurantName}`} maxWidth="500px">
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        {/* Star Selector */}
        <div>
          <label className="form-label" style={{ marginBottom: "8px" }}>
            How was your overall experience?
          </label>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {[1, 2, 3, 4, 5].map((star) => {
              const active = (hoverRating || rating) >= star;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  style={{
                    padding: "6px",
                    color: active ? "#F59E0B" : "var(--gray-300)",
                    transition: "transform 0.15s ease"
                  }}
                  aria-label={`Rate ${star} stars`}
                >
                  <Star size={30} fill={active ? "currentColor" : "none"} strokeWidth={1.8} />
                </button>
              );
            })}
            <span style={{ marginLeft: "8px", fontWeight: 700, fontSize: "1rem", color: "var(--gray-800)" }}>
              {rating} / 5
            </span>
          </div>
        </div>

        {/* Your Name */}
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Your Name</label>
          <input
            type="text"
            className="form-input"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="e.g. Priya Sundaram"
            required
          />
        </div>

        {/* Comment */}
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Your Review</label>
          <textarea
            className={`form-textarea ${error ? "input-error" : ""}`}
            rows={4}
            value={comment}
            onChange={(e) => {
              setComment(e.target.value);
              if (error) setError("");
            }}
            placeholder="Tell other foodies what dishes you loved, packaging, delivery speed..."
          />
          {error && <span className="error-text">{error}</span>}
        </div>

        {/* Submit Button */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "8px" }}>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Submit Review
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ReviewModal;
