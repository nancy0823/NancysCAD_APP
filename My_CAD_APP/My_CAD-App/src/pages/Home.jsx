// src/pages/Home.jsx
// The landing page - first thing users see

import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import ParticleBackground from "../components/ParticleBackground";
import Footer from "../components/Footer";

// Animated counter component
function Counter({ end, label }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(end / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 30);
    return () => clearInterval(timer);
  }, [end]);
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "Orbitron, monospace", fontSize: "2.5rem", color: "#00f5d4",
        textShadow: "0 0 15px rgba(0,245,212,0.7)" }}>
        {count.toLocaleString()}+
      </div>
      <div style={{ color: "#90e0ef", fontSize: "0.9rem", marginTop: "4px" }}>{label}</div>
    </div>
  );
}

// Feature card component
function FeatureCard({ icon, title, desc, delay }) {
  return (
    <div style={{
      background: "rgba(0, 24, 69, 0.6)",
      border: "1px solid rgba(0, 245, 212, 0.2)",
      borderRadius: "12px",
      padding: "32px 24px",
      textAlign: "center",
      transition: "all 0.3s",
      animation: `fadeInUp 0.8s ease ${delay}s both`,
      cursor: "default",
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-8px)";
      e.currentTarget.style.borderColor = "rgba(0, 245, 212, 0.7)";
      e.currentTarget.style.boxShadow = "0 0 25px rgba(0, 245, 212, 0.3)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.borderColor = "rgba(0, 245, 212, 0.2)";
      e.currentTarget.style.boxShadow = "none";
    }}>
      <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>{icon}</div>
      <h3 style={{ fontFamily: "Orbitron, monospace", color: "#00f5d4", fontSize: "0.95rem",
        letterSpacing: "0.1em", marginBottom: "12px" }}>{title}</h3>
      <p style={{ color: "#90e0ef", fontSize: "0.95rem", lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

function Home() {
  return (
    <div className="page" style={{ position: "relative" }}>
      <ParticleBackground />
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "100px 5% 60px",
        position: "relative",
        zIndex: 1,
      }}>

        {/* Badge */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          background: "rgba(0, 245, 212, 0.1)",
          border: "1px solid rgba(0, 245, 212, 0.3)",
          borderRadius: "999px",
          padding: "6px 18px",
          marginBottom: "32px",
          animation: "fadeInUp 0.6s ease both",
        }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%",
            background: "#00f5d4", display: "inline-block",
            animation: "pulse 1.5s ease infinite" }}></span>
          <span style={{ fontFamily: "Orbitron, monospace", fontSize: "0.7rem",
            color: "#00f5d4", letterSpacing: "0.2em" }}>
            BROWSER-BASED CAD · NO INSTALL NEEDED
          </span>
        </div>

        {/* Main headline */}
        <h1 style={{
          fontSize: "clamp(2.5rem, 8vw, 5.5rem)",
          fontFamily: "Orbitron, monospace",
          fontWeight: "900",
          lineHeight: 1.1,
          marginBottom: "24px",
          animation: "fadeInUp 0.8s ease 0.1s both",
        }}>
          <span style={{ color: "#e0fbfc" }}>DESIGN THE</span>
          <br />
          <span style={{
            background: "linear-gradient(90deg, #00f5d4, #48cae4, #0077b6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
          }}>FUTURE</span>
          <br />
          <span style={{ color: "#e0fbfc" }}>IN YOUR</span>{" "}
          <span style={{ color: "#00f5d4" }}>BROWSER</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
          color: "#90e0ef",
          maxWidth: "600px",
          lineHeight: 1.7,
          marginBottom: "40px",
          animation: "fadeInUp 0.8s ease 0.2s both",
        }}>
          Professional 2D &amp; 3D CAD tools, right in your browser.
          Design, collaborate, and export directly to your 3D printer.
          No software. No experience needed.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: "flex",
          gap: "16px",
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "fadeInUp 0.8s ease 0.3s both",
        }}>
          <Link to="/signin" className="btn-primary" style={{ fontSize: "0.85rem", padding: "14px 32px" }}>
            START DESIGNING FREE
          </Link>
          <Link to="/instructions" className="btn-secondary" style={{ fontSize: "0.85rem", padding: "14px 32px" }}>
            HOW IT WORKS
          </Link>
        </div>

        {/* Floating 3D preview box */}
        <div style={{
          marginTop: "70px",
          width: "min(700px, 90vw)",
          height: "300px",
          background: "rgba(0, 18, 51, 0.7)",
          border: "1px solid rgba(0, 245, 212, 0.3)",
          borderRadius: "12px",
          position: "relative",
          overflow: "hidden",
          animation: "float 4s ease-in-out infinite",
          boxShadow: "0 0 40px rgba(0, 245, 212, 0.15)",
        }}>
          {/* Simulated CAD grid */}
          <svg width="100%" height="100%" style={{ position: "absolute", top: 0, left: 0, opacity: 0.15 }}>
            <defs>
              <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#00f5d4" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)"/>
          </svg>

          {/* Simulated CAD shapes */}
          <svg width="100%" height="100%" style={{ position: "absolute", top: 0, left: 0 }}>
            {/* Rectangle */}
            <rect x="80" y="60" width="120" height="80" fill="none"
              stroke="#00f5d4" strokeWidth="2" opacity="0.8"/>
            {/* Circle */}
            <circle cx="300" cy="150" r="70" fill="none"
              stroke="#48cae4" strokeWidth="2" opacity="0.7"/>
            {/* Triangle */}
            <polygon points="450,80 540,200 360,200" fill="none"
              stroke="#00b4d8" strokeWidth="2" opacity="0.6"/>
            {/* Dimension lines */}
            <line x1="80" y1="170" x2="200" y2="170" stroke="#00f5d4" strokeWidth="1" strokeDasharray="4"/>
            <text x="130" y="185" fill="#00f5d4" fontSize="11" fontFamily="monospace">120.0 mm</text>
            {/* Center marks */}
            <line x1="295" y1="145" x2="305" y2="155" stroke="#48cae4" strokeWidth="1"/>
            <line x1="305" y1="145" x2="295" y2="155" stroke="#48cae4" strokeWidth="1"/>
          </svg>

          {/* Corner decorations */}
          {["top:0;left:0", "top:0;right:0", "bottom:0;left:0", "bottom:0;right:0"].map((pos, i) => (
            <div key={i} style={{
              position: "absolute",
              ...Object.fromEntries(pos.split(";").map(s => s.split(":"))),
              width: "20px", height: "20px",
              borderTop: i < 2 ? "2px solid #00f5d4" : "none",
              borderBottom: i >= 2 ? "2px solid #00f5d4" : "none",
              borderLeft: i % 2 === 0 ? "2px solid #00f5d4" : "none",
              borderRight: i % 2 === 1 ? "2px solid #00f5d4" : "none",
            }} />
          ))}

          {/* Label */}
          <div style={{
            position: "absolute", bottom: "12px", right: "16px",
            fontFamily: "Orbitron, monospace", fontSize: "0.65rem",
            color: "rgba(0, 245, 212, 0.5)", letterSpacing: "0.15em",
          }}>
            CADX PREVIEW · 2D/3D ENGINE
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section style={{
        padding: "60px 5%",
        position: "relative",
        zIndex: 1,
        background: "rgba(0, 18, 51, 0.4)",
        borderTop: "1px solid rgba(0, 245, 212, 0.1)",
        borderBottom: "1px solid rgba(0, 245, 212, 0.1)",
      }}>
        <div style={{
          maxWidth: "900px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "40px",
        }}>
          <Counter end={5000} label="Designers" />
          <Counter end={12000} label="Projects Created" />
          <Counter end={98} label="% Uptime" />
          <Counter end={47} label="CAD Tools" />
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section style={{ padding: "100px 5%", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 className="section-title" style={{ animation: "fadeInUp 0.8s ease both" }}>
            EVERYTHING YOU NEED
          </h2>
          <p className="section-subtitle">
            Professional CAD tools made simple for beginners, powerful enough for experts.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "24px",
            marginTop: "60px",
          }}>
            <FeatureCard delay={0} icon="✏️" title="2D SKETCHING"
              desc="Draw with precision. Lines, arcs, circles, polygons — all with snap-to-grid and dimension tools." />
            <FeatureCard delay={0.1} icon="🧊" title="3D MODELING"
              desc="Extrude, revolve, and sculpt in real-time 3D directly in your browser with Three.js." />
            <FeatureCard delay={0.2} icon="🔐" title="SECURE CLOUD"
              desc="Your projects are auto-saved to Firebase. Access them from any device, anywhere." />
            <FeatureCard delay={0.3} icon="🖨️" title="3D PRINT EXPORT"
              desc="Export your designs as STL files, ready to send directly to any 3D printer." />
            <FeatureCard delay={0.4} icon="📐" title="PRECISION TOOLS"
              desc="Dimension annotations, constraint tools, and a parametric history timeline." />
            <FeatureCard delay={0.5} icon="🚀" title="NO INSTALL"
              desc="Nothing to download. Open your browser and start designing in seconds." />
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section style={{
        padding: "100px 5%",
        position: "relative",
        zIndex: 1,
        textAlign: "center",
      }}>
        <div style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "rgba(0, 24, 69, 0.6)",
          border: "1px solid rgba(0, 245, 212, 0.3)",
          borderRadius: "16px",
          padding: "60px 40px",
          boxShadow: "0 0 60px rgba(0, 245, 212, 0.1)",
        }}>
          <h2 style={{
            fontFamily: "Orbitron, monospace",
            fontSize: "clamp(1.5rem, 4vw, 2rem)",
            color: "#e0fbfc",
            marginBottom: "16px",
          }}>READY TO BUILD?</h2>
          <p style={{ color: "#90e0ef", marginBottom: "32px", fontSize: "1.05rem" }}>
            Create your free account and start designing in under 60 seconds.
          </p>
          <Link to="/signin" className="btn-primary" style={{ fontSize: "0.9rem", padding: "16px 40px" }}>
            CREATE FREE ACCOUNT
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;