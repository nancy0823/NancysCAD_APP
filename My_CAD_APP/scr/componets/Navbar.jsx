// src/components/Navbar.jsx
// The navigation bar that shows on every page

import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { useAuth } from "../App";

function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Make navbar background appear when scrolled
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/");
  };

  const navLinks = [
    { to: "/", label: "HOME" },
    { to: "/about", label: "ABOUT" },
    { to: "/instructions", label: "HOW IT WORKS" },
    { to: "/contact", label: "CONTACT" },
  ];

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      height: "70px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 5%",
      background: scrolled
        ? "rgba(0, 8, 20, 0.95)"
        : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0, 245, 212, 0.2)" : "none",
      transition: "all 0.3s ease",
    }}>

      {/* Logo */}
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
        <div style={{
          width: "36px", height: "36px",
          background: "linear-gradient(135deg, #00f5d4, #0077b6)",
          borderRadius: "6px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.2rem", fontWeight: "900",
          color: "#000814",
          fontFamily: "Orbitron, monospace",
          boxShadow: "0 0 15px rgba(0, 245, 212, 0.5)",
        }}>C</div>
        <span style={{
          fontFamily: "Orbitron, monospace",
          fontSize: "1.3rem",
          fontWeight: "700",
          color: "#00f5d4",
          letterSpacing: "0.15em",
          textShadow: "0 0 10px rgba(0,245,212,0.5)",
        }}>CADX</span>
      </Link>

      {/* Desktop Nav Links */}
      <div style={{ display: "flex", gap: "32px", alignItems: "center" }}
           className="desktop-nav">
        {navLinks.map(link => (
          <Link key={link.to} to={link.to} style={{
            fontFamily: "Orbitron, monospace",
            fontSize: "0.7rem",
            fontWeight: "600",
            letterSpacing: "0.15em",
            color: location.pathname === link.to ? "#00f5d4" : "#90e0ef",
            textDecoration: "none",
            transition: "color 0.2s, text-shadow 0.2s",
            textShadow: location.pathname === link.to
              ? "0 0 10px rgba(0,245,212,0.8)"
              : "none",
          }}>
            {link.label}
          </Link>
        ))}

        {/* Auth buttons */}
        {user ? (
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <Link to="/dashboard" style={{
              fontFamily: "Orbitron, monospace",
              fontSize: "0.7rem",
              color: location.pathname === "/dashboard" ? "#00f5d4" : "#90e0ef",
              letterSpacing: "0.15em",
            }}>DASHBOARD</Link>
            <Link to="/app" className="btn-primary"
              style={{ padding: "8px 20px", fontSize: "0.7rem" }}>
              OPEN APP
            </Link>
            <button onClick={handleSignOut} className="btn-secondary"
              style={{ padding: "8px 20px", fontSize: "0.7rem" }}>
              SIGN OUT
            </button>
          </div>
        ) : (
          <Link to="/signin" className="btn-primary"
            style={{ padding: "8px 20px", fontSize: "0.7rem" }}>
            SIGN IN
          </Link>
        )}
      </div>

      {/* Mobile hamburger */}
      <button onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: "none", // shown via media query in CSS
          background: "none",
          border: "none",
          color: "#00f5d4",
          fontSize: "1.5rem",
          cursor: "pointer",
        }}
        className="mobile-menu-btn">
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: "fixed",
          top: "70px",
          left: 0,
          right: 0,
          background: "rgba(0, 8, 20, 0.98)",
          borderBottom: "1px solid rgba(0, 245, 212, 0.2)",
          padding: "20px 5%",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}>
          {navLinks.map(link => (
            <Link key={link.to} to={link.to}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "Orbitron, monospace",
                fontSize: "0.85rem",
                color: "#00f5d4",
                letterSpacing: "0.15em",
              }}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)}
                style={{ fontFamily: "Orbitron, monospace", fontSize: "0.85rem", color: "#00f5d4" }}>
                DASHBOARD
              </Link>
              <Link to="/app" onClick={() => setMenuOpen(false)}
                style={{ fontFamily: "Orbitron, monospace", fontSize: "0.85rem", color: "#00f5d4" }}>
                OPEN APP
              </Link>
              <button onClick={() => { handleSignOut(); setMenuOpen(false); }}
                style={{ color: "#ff6b6b", background: "none", border: "none",
                  fontFamily: "Orbitron, monospace", fontSize: "0.85rem", cursor: "pointer", textAlign: "left" }}>
                SIGN OUT
              </button>
            </>
          ) : (
            <Link to="/signin" onClick={() => setMenuOpen(false)}
              style={{ fontFamily: "Orbitron, monospace", fontSize: "0.85rem", color: "#00f5d4" }}>
              SIGN IN
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;