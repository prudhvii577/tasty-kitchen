import React, { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("tasty_kitchen_favorites");
      // Default with a couple popular restaurants favorited for good initial visual experience
      return saved ? JSON.parse(saved) : ["rest-1", "rest-3"];
    } catch {
      return ["rest-1", "rest-3"];
    }
  });

  useEffect(() => {
    localStorage.setItem("tasty_kitchen_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (restaurantId) => {
    setFavorites((prev) => {
      if (prev.includes(restaurantId)) {
        return prev.filter((id) => id !== restaurantId);
      } else {
        return [...prev, restaurantId];
      }
    });
  };

  const isFavorite = (restaurantId) => {
    return favorites.includes(restaurantId);
  };

  const removeFavorite = (restaurantId) => {
    setFavorites((prev) => prev.filter((id) => id !== restaurantId));
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        removeFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
};
