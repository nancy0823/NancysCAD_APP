// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    // For now, just navigate to home
    navigate("/");
  };

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: "rgba(11, 15, 26, 0.9)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid rgba(0, 245, 212, 0.2)",
      padding: "0 5%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      height: "70px",
    }}>
      <Link to="/" style={{
        fontFamily: "Orbitron, monospace",
        fontSize: "1.5rem",
        color: "#00f5d4",
        textDecoration: "none",
        fontWeight: "bold",
      }}>
        CADX
      </Link>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/" style={navLinkStyle}>Home</Link>
        <Link to="/about" style={navLinkStyle}>About</Link>
        <Link to="/contact" style={navLinkStyle}>Contact</Link>

        {user ? (
          <>
            <Link to="/dashboard" style={navLinkStyle}>Dashboard</Link>
            <Link to="/cad" style={navLinkStyle}>CAD App</Link>
            <button onClick={handleSignOut} style={signOutBtnStyle}>
              Sign Out
            </button>
          </>
        ) : (
          <Link to="/signin" style={navLinkStyle}>Sign In</Link>
        )}
      </div>
    </nav>
  );
}

const navLinkStyle = {
  color: "#90e0ef",
  textDecoration: "none",
  fontSize: "1rem",
  transition: "color 0.3s",
  padding: "8px 12px",
  borderRadius: "5px",
};

const signOutBtnStyle = {
  background: "rgba(255, 100, 100, 0.8)",
  color: "white",
  border: "none",
  padding: "8px 15px",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "0.9rem",
  transition: "all 0.3s",
};

export default Navbar;