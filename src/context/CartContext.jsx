import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { offers } from "../data/offers";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("tasty_kitchen_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [restaurant, setRestaurant] = useState(() => {
    try {
      const saved = localStorage.getItem("tasty_kitchen_cart_restaurant");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem("tasty_kitchen_coupon");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // State to hold pending item when there is a restaurant conflict
  const [conflictModalData, setConflictModalData] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasty_kitchen_cart", JSON.stringify(cartItems));
    if (cartItems.length === 0) {
      setRestaurant(null);
      localStorage.removeItem("tasty_kitchen_cart_restaurant");
    }
  }, [cartItems]);

  useEffect(() => {
    if (restaurant) {
      localStorage.setItem("tasty_kitchen_cart_restaurant", JSON.stringify(restaurant));
    }
  }, [restaurant]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem("tasty_kitchen_coupon", JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem("tasty_kitchen_coupon");
    }
  }, [appliedCoupon]);

  const addToCart = (foodItem, quantity = 1, force = false) => {
    // Check if adding from another restaurant
    if (
      cartItems.length > 0 &&
      restaurant &&
      restaurant.id !== foodItem.restaurantId &&
      !force
    ) {
      // Trigger conflict modal
      setConflictModalData({
        newItem: foodItem,
        newQuantity: quantity,
        currentRestaurantName: restaurant.name,
        newRestaurantName: foodItem.restaurantName
      });
      return { conflict: true };
    }

    if (force) {
      // Clear cart and add the new item
      const newItem = {
        id: foodItem.id,
        name: foodItem.name,
        price: foodItem.price,
        originalPrice: foodItem.originalPrice || foodItem.price,
        image: foodItem.image,
        isVeg: foodItem.isVeg,
        restaurantId: foodItem.restaurantId,
        restaurantName: foodItem.restaurantName,
        quantity: quantity
      };
      setCartItems([newItem]);
      setRestaurant({
        id: foodItem.restaurantId,
        name: foodItem.restaurantName
      });
      setConflictModalData(null);
      return { success: true };
    }

    // Normal add or quantity bump
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === foodItem.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }

      const newItem = {
        id: foodItem.id,
        name: foodItem.name,
        price: foodItem.price,
        originalPrice: foodItem.originalPrice || foodItem.price,
        image: foodItem.image,
        isVeg: foodItem.isVeg,
        restaurantId: foodItem.restaurantId,
        restaurantName: foodItem.restaurantName,
        quantity: quantity
      };
      return [...prev, newItem];
    });

    if (!restaurant) {
      setRestaurant({
        id: foodItem.restaurantId,
        name: foodItem.restaurantName
      });
    }

    return { success: true };
  };

  const removeFromCart = (foodId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== foodId));
  };

  const updateQuantity = (foodId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(foodId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === foodId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setRestaurant(null);
    setAppliedCoupon(null);
  };

  const getItemQuantity = (foodId) => {
    const item = cartItems.find((i) => i.id === foodId);
    return item ? item.quantity : 0;
  };

  // Calculations
  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cartItems]);

  const itemCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  // Delivery fee logic
  const isFreeDeliveryQualified = subtotal >= 500 || (appliedCoupon && appliedCoupon.code === "FREEDEL");
  const deliveryFee = cartItems.length === 0 ? 0 : isFreeDeliveryQualified ? 0 : 40;

  // Taxes (5% GST)
  const taxes = cartItems.length === 0 ? 0 : Math.round(subtotal * 0.05);

  // Discount calculation
  const discount = useMemo(() => {
    if (!appliedCoupon || subtotal === 0) return 0;

    if (appliedCoupon.discountType === "freedelivery") {
      return 0; // Handled in deliveryFee = 0
    }

    if (appliedCoupon.discountType === "percentage") {
      const calculated = (subtotal * appliedCoupon.discountValue) / 100;
      return appliedCoupon.maxDiscount
        ? Math.min(calculated, appliedCoupon.maxDiscount)
        : calculated;
    }

    if (appliedCoupon.discountType === "fixed") {
      return Math.min(appliedCoupon.discountValue, subtotal);
    }

    return 0;
  }, [appliedCoupon, subtotal]);

  const grandTotal = useMemo(() => {
    if (cartItems.length === 0) return 0;
    const total = subtotal + deliveryFee + taxes - discount;
    return Math.max(0, Math.round(total));
  }, [cartItems.length, subtotal, deliveryFee, taxes, discount]);

  // Coupon application handler
  const applyCoupon = (couponCode) => {
    if (!couponCode || !couponCode.trim()) {
      return { success: false, message: "Please enter a valid coupon code" };
    }

    const cleanCode = couponCode.trim().toUpperCase();
    const foundOffer = offers.find((o) => o.code.toUpperCase() === cleanCode);

    if (!foundOffer) {
      return { success: false, message: `Coupon "${cleanCode}" is invalid` };
    }

    if (subtotal < foundOffer.minOrderValue) {
      return {
        success: false,
        message: `Add items worth ₹${foundOffer.minOrderValue - subtotal} more to apply "${cleanCode}"`
      };
    }

    setAppliedCoupon(foundOffer);
    return {
      success: true,
      message: `Coupon "${cleanCode}" applied successfully!`,
      offer: foundOffer
    };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        restaurant,
        itemCount,
        subtotal,
        deliveryFee,
        taxes,
        discount,
        grandTotal,
        appliedCoupon,
        conflictModalData,
        setConflictModalData,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
        applyCoupon,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
