// src/components/Footer.jsx
import React from "react";

function Footer() {
  return (
    <footer style={{
      background: "rgba(11, 15, 26, 0.9)",
      borderTop: "1px solid rgba(0, 245, 212, 0.2)",
      padding: "40px 5% 20px",
      marginTop: "auto",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "30px",
      }}>
        <div>
          <h3 style={{
            color: "#00f5d4",
            fontFamily: "Orbitron, monospace",
            marginBottom: "15px",
          }}>
            CADX
          </h3>
          <p style={{ color: "#90e0ef", lineHeight: "1.6" }}>
            Design in 2D & 3D. From beginner to engineer.
            The future of CAD is here.
          </p>
        </div>

        <div>
          <h4 style={{ color: "#00f5d4", marginBottom: "15px" }}>Quick Links</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <a href="/" style={footerLinkStyle}>Home</a>
            <a href="/about" style={footerLinkStyle}>About</a>
            <a href="/contact" style={footerLinkStyle}>Contact</a>
            <a href="/cad" style={footerLinkStyle}>CAD App</a>
          </div>
        </div>

        <div>
          <h4 style={{ color: "#00f5d4", marginBottom: "15px" }}>Tools</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={footerTextStyle}>• 3D Modeling</span>
            <span style={footerTextStyle}>• 2D Drafting</span>
            <span style={footerTextStyle}>• Cloud Storage</span>
            <span style={footerTextStyle}>• Export Options</span>
          </div>
        </div>

        <div>
          <h4 style={{ color: "#00f5d4", marginBottom: "15px" }}>Connect</h4>
          <div style={{ display: "flex", gap: "15px" }}>
            <a href="#" style={socialLinkStyle}>📧</a>
            <a href="#" style={socialLinkStyle}>🐦</a>
            <a href="#" style={socialLinkStyle}>💼</a>
            <a href="#" style={socialLinkStyle}>📘</a>
          </div>
        </div>
      </div>

      <div style={{
        borderTop: "1px solid rgba(144, 224, 239, 0.2)",
        marginTop: "30px",
        paddingTop: "20px",
        textAlign: "center",
        color: "#90e0ef",
      }}>
        <p>&copy; 2026 CADX. All rights reserved. Made with ❤️ for designers.</p>
      </div>
    </footer>
  );
}

const footerLinkStyle = {
  color: "#90e0ef",
  textDecoration: "none",
  transition: "color 0.3s",
};

const footerTextStyle = {
  color: "#90e0ef",
  fontSize: "0.9rem",
};

const socialLinkStyle = {
  color: "#00f5d4",
  textDecoration: "none",
  fontSize: "1.5rem",
  transition: "transform 0.3s",
};

export default Footer;