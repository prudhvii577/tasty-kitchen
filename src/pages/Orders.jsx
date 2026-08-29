import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { OrderCard } from "../components/cards/OrderCard";
import { EmptyState } from "../components/common/EmptyState";

export const Orders = () => {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("tasty_kitchen_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  return (
    <div className="main-content section-padding-sm">
      <div className="container" style={{ maxWidth: "800px" }}>
        
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontSize: "1.85rem", fontWeight: 800, color: "var(--gray-900)" }}>
            Your Order History
          </h1>
          <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>
            Track active deliveries and review your previous orders
          </p>
        </div>

        {orders.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={ShoppingBag}
            title="No orders placed yet"
            description="You haven't placed any food orders yet. Explore our wide variety of restaurants and satisfy your cravings!"
            actionText="Start Ordering"
            actionLink="/restaurants"
          />
        )}

      </div>
    </div>
  );
};

export default Orders;
