// src/pages/About.jsx

import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ParticleBackground from "../components/ParticleBackground";

function About() {
  const team = [
    { name: "You", role: "Founder & Chief Designer", icon: "🚀" },
    { name: "Three.js", role: "3D Rendering Engine", icon: "🧊" },
    { name: "Firebase", role: "Backend & Cloud Storage", icon: "🔥" },
    { name: "React.js", role: "Frontend Framework", icon: "⚛️" },
  ];

  const milestones = [
    { year: "2025", label: "CADX Founded" },
    { year: "Q2 2025", label: "Alpha Launch — 2D Tools" },
    { year: "Q3 2025", label: "Beta Launch — 3D Engine" },
    { year: "Q4 2025", label: "3D Print Export Added" },
    { year: "2026", label: "Full Public Release" },
  ];

  return (
    <div className="page" style={{ position: "relative" }}>
      <ParticleBackground />
      <Navbar />

      {/* Header */}
      <section style={{
        padding: "140px 5% 80px",
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}>
        <h1 style={{
          fontFamily: "Orbitron, monospace",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          color: "#00f5d4",
          textShadow: "0 0 30px rgba(0,245,212,0.5)",
          marginBottom: "16px",
          animation: "fadeInUp 0.8s ease both",
        }}>ABOUT CADX</h1>
        <p style={{
          color: "#90e0ef",
          fontSize: "1.1rem",
          maxWidth: "600px",
          margin: "0 auto",
          animation: "fadeInUp 0.8s ease 0.1s both",
        }}>
          We believe CAD software should be free, accessible, and powerful enough
          to bring any idea to life — no matter your experience level.
        </p>
      </section>

      {/* Mission */}
      <section style={{ padding: "60px 5%", position: "relative", zIndex: 1, maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "24px",
        }}>
          {[
            { icon: "🎯", title: "OUR MISSION", text: "To democratize 3D design. Every student, maker, and creator deserves access to professional CAD tools without paying thousands of dollars for desktop software." },
            { icon: "🌍", title: "OUR VISION", text: "A world where anyone can design a physical object, click export, and have it printed at home. From idea to reality in minutes." },
            { icon: "💡", title: "OUR APPROACH", text: "We built CADX from scratch using modern web technologies. No plugins. No installs. Just open a browser and start building." },
          ].map(card => (
            <div key={card.title} className="card" style={{ textAlign: "center", animation: "fadeInUp 0.8s ease both" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>{card.icon}</div>
              <h3 style={{ fontFamily: "Orbitron, monospace", color: "#00f5d4", fontSize: "0.9rem",
                letterSpacing: "0.1em", marginBottom: "12px" }}>{card.title}</h3>
              <p style={{ color: "#90e0ef", lineHeight: 1.7, fontSize: "0.95rem" }}>{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section style={{ padding: "80px 5%", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <h2 className="section-title">BUILT WITH</h2>
          <p className="section-subtitle">Cutting-edge technology stacked for performance and reliability.</p>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "20px",
            marginTop: "40px",
          }}>
            {team.map(t => (
              <div key={t.name} style={{
                textAlign: "center",
                background: "rgba(0, 24, 69, 0.5)",
                border: "1px solid rgba(0, 245, 212, 0.2)",
                borderRadius: "12px",
                padding: "28px 16px",
                transition: "all 0.3s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(0,245,212,0.7)";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(0,245,212,0.2)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(0,245,212,0.2)";
                e.currentTarget.style.boxShadow = "none";
              }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>{t.icon}</div>
                <h3 style={{ fontFamily: "Orbitron, monospace", color: "#00f5d4", fontSize: "0.85rem",
                  marginBottom: "8px" }}>{t.name}</h3>
                <p style={{ color: "#4a8fa8", fontSize: "0.8rem" }}>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: "80px 5%", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 className="section-title">ROADMAP</h2>
          <div style={{ marginTop: "40px", position: "relative" }}>
            {/* Vertical line */}
            <div style={{
              position: "absolute",
              left: "50%",
              top: 0, bottom: 0,
              width: "2px",
              background: "linear-gradient(to bottom, #00f5d4, transparent)",
              transform: "translateX(-50%)",
            }}/>
            {milestones.map((m, i) => (
              <div key={i} style={{
                display: "flex",
                alignItems: "center",
                justifyContent: i % 2 === 0 ? "flex-start" : "flex-end",
                marginBottom: "32px",
                position: "relative",
              }}>
                {/* Dot */}
                <div style={{
                  position: "absolute",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  top: "50%",
                  width: "12px", height: "12px",
                  borderRadius: "50%",
                  background: "#00f5d4",
                  boxShadow: "0 0 10px rgba(0,245,212,0.8)",
                  zIndex: 1,
                }}/>
                {/* Content */}
                <div style={{
                  width: "42%",
                  background: "rgba(0, 24, 69, 0.7)",
                  border: "1px solid rgba(0, 245, 212, 0.3)",
                  borderRadius: "8px",
                  padding: "14px 16px",
                }}>
                  <div style={{ fontFamily: "Orbitron, monospace", color: "#00f5d4",
                    fontSize: "0.7rem", marginBottom: "4px" }}>{m.year}</div>
                  <div style={{ color: "#90e0ef", fontSize: "0.9rem" }}>{m.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;