// src/components/Footer.jsx

import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{
      background: "rgba(0, 8, 20, 0.95)",
      borderTop: "1px solid rgba(0, 245, 212, 0.15)",
      padding: "40px 5%",
      position: "relative",
      zIndex: 10,
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "40px",
      }}>
        {/* Brand */}
        <div>
          <h3 style={{
            fontFamily: "Orbitron, monospace",
            color: "#00f5d4",
            fontSize: "1.3rem",
            marginBottom: "12px",
            textShadow: "0 0 10px rgba(0,245,212,0.5)",
          }}>CADX</h3>
          <p style={{ color: "#4a8fa8", fontSize: "0.9rem", lineHeight: 1.6 }}>
            The next generation browser-based CAD platform.
            Design. Build. Print.
          </p>
        </div>

        {/* Nav */}
        <div>
          <h4 style={{ fontFamily: "Orbitron, monospace", color: "#90e0ef", fontSize: "0.75rem", letterSpacing: "0.15em", marginBottom: "16px" }}>NAVIGATE</h4>
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About" },
            { to: "/instructions", label: "How It Works" },
            { to: "/contact", label: "Contact" },
          ].map(l => (
            <div key={l.to} style={{ marginBottom: "8px" }}>
              <Link to={l.to} style={{ color: "#4a8fa8", fontSize: "0.9rem", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#00f5d4"}
                onMouseLeave={e => e.target.style.color = "#4a8fa8"}>
                {l.label}
              </Link>
            </div>
          ))}
        </div>

        {/* Quick Access */}
        <div>
          <h4 style={{ fontFamily: "Orbitron, monospace", color: "#90e0ef", fontSize: "0.75rem", letterSpacing: "0.15em", marginBottom: "16px" }}>QUICK ACCESS</h4>
          {[
            { to: "/signin", label: "Sign In / Sign Up" },
            { to: "/dashboard", label: "My Dashboard" },
            { to: "/app", label: "Open CAD App" },
          ].map(l => (
            <div key={l.to} style={{ marginBottom: "8px" }}>
              <Link to={l.to} style={{ color: "#4a8fa8", fontSize: "0.9rem" }}
                onMouseEnter={e => e.target.style.color = "#00f5d4"}
                onMouseLeave={e => e.target.style.color = "#4a8fa8"}>
                {l.label}
              </Link>
            </div>
          ))}
        </div>

        {/* Status */}
        <div>
          <h4 style={{ fontFamily: "Orbitron, monospace", color: "#90e0ef", fontSize: "0.75rem", letterSpacing: "0.15em", marginBottom: "16px" }}>SYSTEM STATUS</h4>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#00f5d4", boxShadow: "0 0 6px #00f5d4", animation: "pulse 2s ease infinite" }}></div>
            <span style={{ color: "#4a8fa8", fontSize: "0.85rem" }}>All Systems Online</span>
          </div>
          <p style={{ color: "#4a8fa8", fontSize: "0.8rem" }}>Version 1.0.0 Beta</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: "1200px",
        margin: "40px auto 0",
        paddingTop: "20px",
        borderTop: "1px solid rgba(0, 245, 212, 0.1)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px",
      }}>
        <p style={{ color: "#4a8fa8", fontSize: "0.8rem" }}>
          © 2025 CADX. Built for creators.
        </p>
        <p style={{ color: "#4a8fa8", fontSize: "0.8rem" }}>
          Powered by Three.js + Firebase
        </p>
      </div>
    </footer>
  );
}

export default Footer;