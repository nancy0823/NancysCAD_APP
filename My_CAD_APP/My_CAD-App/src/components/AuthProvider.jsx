// src/components/AuthProvider.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

// Create auth context
const AuthContext = createContext();

// Custom hook to use auth
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock authentication for now (replace with Firebase later)
  useEffect(() => {
    // Check if user is "logged in" from localStorage
    const savedUser = localStorage.getItem("cadx_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const signIn = (email, password) => {
    // Mock sign in - in real app, this would authenticate with Firebase
    const mockUser = {
      uid: "mock-user-id",
      email: email,
      displayName: email.split("@")[0],
    };
    setUser(mockUser);
    localStorage.setItem("cadx_user", JSON.stringify(mockUser));
  };

  const signUp = (email, password) => {
    // Mock sign up
    const mockUser = {
      uid: "mock-user-id-" + Date.now(),
      email: email,
      displayName: email.split("@")[0],
    };
    setUser(mockUser);
    localStorage.setItem("cadx_user", JSON.stringify(mockUser));
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem("cadx_user");
  };

  const value = {
    user,
    signIn,
    signUp,
    signOut,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};