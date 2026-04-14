// src/App.jsx
// This is the MAIN file - it controls which page shows based on the URL

import React, { useState, useEffect, createContext, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Mock auth for now (replace with Firebase later)
const mockAuth = {
  currentUser: null,
  onAuthStateChanged: (callback) => {
    const savedUser = localStorage.getItem("cadx_user");
    if (savedUser) {
      callback(JSON.parse(savedUser));
    } else {
      callback(null);
    }
  }
};

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Instructions from "./pages/Instructions";
import SignIn from "./pages/SignIn";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import CADApp from "./pages/CADApp";

// Components
import { AuthProvider, useAuth } from "./components/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

// Create a context so any page can check if user is logged in
export const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function AppContent() {
  const [user, setUser] = useState(null);      // null = not logged in
  const [loading, setLoading] = useState(true); // true while checking login

  // This runs once when app starts - checks if user is already logged in
  useEffect(() => {
    const unsubscribe = mockAuth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe(); // cleanup
  }, []);

  // Show nothing while checking login status
  if (loading) {
    return (
      <div style={{
        background: "#000814",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#00f5d4",
        fontSize: "1.5rem",
        fontFamily: "monospace"
      }}>
        Initializing CADX...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <Router>
        <Navbar />
        <div style={{
          minHeight: "100vh",
          paddingTop: "80px",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg, #0B0F1A, #121A2F)",
          color: "white",
        }}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/instructions" element={<Instructions />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<SignIn />} />

            {/* Protected Routes (require login) */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/cad" element={
              <ProtectedRoute>
                <CADApp />
              </ProtectedRoute>
            } />

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}



