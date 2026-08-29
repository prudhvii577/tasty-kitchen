import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const DEFAULT_USER = {
  id: "user-1",
  name: "Rahul Sharma",
  email: "rahul.sharma@example.com",
  phone: "+91 98765 43210",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80",
  joinedDate: "August 2024"
};

const DEFAULT_ADDRESSES = [
  {
    id: "addr-1",
    name: "Rahul Sharma",
    type: "Home",
    house: "Flat 402, Green Glen Heights",
    street: "Outer Ring Road, Bellandur",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560103",
    phone: "9876543210",
    isDefault: true
  },
  {
    id: "addr-2",
    name: "Rahul Sharma",
    type: "Work",
    house: "Tower B, 7th Floor, Tech Park",
    street: "Koramangala Intermediate Ring Road",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560095",
    phone: "9876543210",
    isDefault: false
  }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("tasty_kitchen_user");
      return savedUser ? JSON.parse(savedUser) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem("tasty_kitchen_auth") === "true";
    } catch {
      return true; // Default logged in for smooth demo experience
    }
  });

  const [savedAddresses, setSavedAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem("tasty_kitchen_addresses");
      return saved ? JSON.parse(saved) : DEFAULT_ADDRESSES;
    } catch {
      return DEFAULT_ADDRESSES;
    }
  });

  useEffect(() => {
    localStorage.setItem("tasty_kitchen_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("tasty_kitchen_auth", isAuthenticated ? "true" : "false");
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem("tasty_kitchen_addresses", JSON.stringify(savedAddresses));
  }, [savedAddresses]);

  const login = (email, password) => {
    const updatedUser = {
      ...user,
      email: email || user.email,
      name: email ? email.split("@")[0].replace(".", " ").replace(/^\w/, (c) => c.toUpperCase()) : user.name
    };
    setUser(updatedUser);
    setIsAuthenticated(true);
    return { success: true };
  };

  const register = (userData) => {
    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80",
      joinedDate: "Today"
    };
    setUser(newUser);
    setIsAuthenticated(true);
    return { success: true };
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateProfile = (data) => {
    setUser((prev) => ({ ...prev, ...data }));
  };

  const addAddress = (newAddr) => {
    const id = `addr-${Date.now()}`;
    const addressWithId = {
      ...newAddr,
      id,
      isDefault: savedAddresses.length === 0 || newAddr.isDefault
    };

    setSavedAddresses((prev) => {
      let list = prev;
      if (addressWithId.isDefault) {
        list = list.map((a) => ({ ...a, isDefault: false }));
      }
      return [...list, addressWithId];
    });
    return addressWithId;
  };

  const updateAddress = (id, updatedFields) => {
    setSavedAddresses((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          return { ...a, ...updatedFields };
        }
        if (updatedFields.isDefault) {
          return { ...a, isDefault: false };
        }
        return a;
      })
    );
  };

  const deleteAddress = (id) => {
    setSavedAddresses((prev) => {
      const filtered = prev.filter((a) => a.id !== id);
      if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
        filtered[0].isDefault = true;
      }
      return filtered;
    });
  };

  const setDefaultAddress = (id) => {
    setSavedAddresses((prev) =>
      prev.map((a) => ({
        ...a,
        isDefault: a.id === id
      }))
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        register,
        logout,
        updateProfile,
        savedAddresses,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
