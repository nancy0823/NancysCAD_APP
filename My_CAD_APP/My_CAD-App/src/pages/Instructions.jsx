// src/pages/Instructions.jsx

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ParticleBackground from "../components/ParticleBackground";
import { Link } from "react-router-dom";

function Step({ number, title, desc, icon }) {
  return (
    <div style={{
      display: "flex",
      gap: "24px",
      alignItems: "flex-start",
      marginBottom: "40px",
      animation: "fadeInUp 0.8s ease both",
    }}>
      <div style={{
        minWidth: "56px", height: "56px",
        background: "linear-gradient(135deg, #00f5d4, #0077b6)",
        borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Orbitron, monospace",
        fontWeight: "900", fontSize: "1.1rem",
        color: "#000814",
        boxShadow: "0 0 20px rgba(0,245,212,0.4)",
        flexShrink: 0,
      }}>{number}</div>
      <div>
        <h3 style={{ fontFamily: "Orbitron, monospace", color: "#00f5d4",
          fontSize: "0.9rem", letterSpacing: "0.1em", marginBottom: "8px" }}>
          {icon} {title}
        </h3>
        <p style={{ color: "#90e0ef", lineHeight: 1.7, fontSize: "0.95rem" }}>{desc}</p>
      </div>
    </div>
  );
}

function Instructions() {
  const [activeTab, setActiveTab] = useState("start");

  const tabs = [
    { id: "start", label: "GETTING STARTED" },
    { id: "2d", label: "2D TOOLS" },
    { id: "3d", label: "3D TOOLS" },
    { id: "export", label: "EXPORT & PRINT" },
  ];

  const content = {
    start: [
      { n: "01", title: "CREATE YOUR ACCOUNT", icon: "🔐",
        desc: "Click 'Sign In' and choose 'Register'. Enter your email and a password (at least 6 characters). That's it — your account is free forever." },
      { n: "02", title: "OPEN THE CAD APP", icon: "🖥️",
        desc: "From your dashboard, click 'Open CAD App' or use the navigation. The app loads entirely in your browser — no downloads needed." },
      { n: "03", title: "CHOOSE YOUR MODE", icon: "🔄",
        desc: "Use the toggle at the top of the app to switch between 2D Sketch mode and 3D Model mode. You can switch any time." },
      { n: "04", title: "START DRAWING", icon: "✏️",
        desc: "Click any tool in the toolbar on the left side. Click on the canvas to start drawing. Use the right panel to adjust properties like size, color, and position." },
    ],
    "2d": [
      { n: "01", title: "DRAWING TOOLS", icon: "📐",
        desc: "Select Line, Circle, Rectangle, Polygon, Arc, or Spline from the toolbar. Click and drag on the canvas to create shapes. Hold SHIFT to constrain proportions." },
      { n: "02", title: "SNAP & GRID", icon: "🧲",
        desc: "The grid is shown in the background. Enable 'Snap to Grid' in the toolbar to have your shapes automatically align to grid intersections for precision." },
      { n: "03", title: "DIMENSIONS", icon: "📏",
        desc: "Click the dimension tool, then click two points on your drawing. A measurement label appears automatically. You can edit the value to resize the geometry." },
      { n: "04", title: "LAYERS", icon: "🗂️",
        desc: "Open the Layers panel from the right side. Create new layers, rename them, hide or lock them. Keep your drawing organized by putting related shapes on the same layer." },
    ],
    "3d": [
      { n: "01", title: "SWITCH TO 3D MODE", icon: "🧊",
        desc: "Toggle 3D mode using the button in the toolbar header. The canvas becomes a 3D viewport. Use left-click drag to orbit, middle-click to pan, scroll to zoom." },
      { n: "02", title: "ADD PRIMITIVE SHAPES", icon: "🔷",
        desc: "Click Cube, Sphere, Cylinder, Cone, or Pyramid from the toolbar. The shape appears in the center of the scene. Click and drag to reposition it." },
      { n: "03", title: "EXTRUDE", icon: "⬆️",
        desc: "Draw a 2D shape, then click 'Extrude' in the 3D tools section. Enter a height value. Your flat sketch becomes a 3D solid instantly." },
      { n: "04", title: "BOOLEAN OPERATIONS", icon: "➕",
        desc: "Select two overlapping shapes, then click Union (merge), Subtract (cut one from the other), or Intersect (keep only the overlap). This is how complex shapes are made." },
    ],
    export: [
      { n: "01", title: "SAVE YOUR PROJECT", icon: "💾",
        desc: "Click the Save button or press CTRL+S at any time. Your project saves automatically to your cloud account. Access it from any device." },
      { n: "02", title: "EXPORT AS STL", icon: "📦",
        desc: "When your 3D model is ready, click File → Export → STL. The STL file downloads to your computer. This format is accepted by all 3D printers and slicing software." },
      { n: "03", title: "EXPORT AS DWG/DXF", icon: "📄",
        desc: "For 2D drawings, export as DWG or DXF to open in AutoCAD, BricsCAD, or any other professional CAD program." },
      { n: "04", title: "SEND TO PRINTER", icon: "🖨️",
        desc: "Open your STL in slicing software (Cura, PrusaSlicer, Bambu Studio). Set your print settings, slice the model, and print! Or send to a print service like Shapeways." },
    ],
  };

  return (
    <div className="page" style={{ position: "relative" }}>
      <ParticleBackground />
      <Navbar />

      <section style={{ padding: "140px 5% 80px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <h1 style={{
          fontFamily: "Orbitron, monospace",
          fontSize: "clamp(1.8rem, 5vw, 3rem)",
          color: "#00f5d4",
          marginBottom: "16px",
          textShadow: "0 0 20px rgba(0,245,212,0.5)",
        }}>HOW TO USE CADX</h1>
        <p style={{ color: "#90e0ef", maxWidth: "500px", margin: "0 auto 48px" }}>
          Complete beginner? No problem. Follow these steps to go from zero to a printed 3D object.
        </p>

        {/* Tabs */}
        <div style={{
          display: "flex",
          gap: "8px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: "60px",
        }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              style={{
                padding: "10px 24px",
                border: `1px solid ${activeTab === tab.id ? "#00f5d4" : "rgba(0,245,212,0.2)"}`,
                borderRadius: "6px",
                background: activeTab === tab.id ? "rgba(0,245,212,0.15)" : "transparent",
                color: activeTab === tab.id ? "#00f5d4" : "#4a8fa8",
                fontFamily: "Orbitron, monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                cursor: "pointer",
                transition: "all 0.2s",
              }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Steps */}
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "left" }}>
          {content[activeTab].map(step => (
            <Step key={step.n} number={step.n} title={step.title} desc={step.desc} icon={step.icon} />
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: "60px", textAlign: "center" }}>
          <Link to="/signin" className="btn-primary" style={{ fontSize: "0.85rem" }}>
            START NOW — IT'S FREE
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Instructions;