// src/cad/Toolbar.jsx
// The left-side toolbar with ALL the CAD tool buttons organized into groups

import React, { useState } from "react";

// A single tool button
function ToolBtn({ tool, label, icon, activeTool, onClick, shortcut }) {
  const active = activeTool === tool;
  return (
    <button
      onClick={onClick}
      title={`${label}${shortcut ? ` [${shortcut}]` : ""}`}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        width: "100%",
        padding: "7px 10px",
        background: active ? "rgba(0, 245, 212, 0.2)" : "transparent",
        border: `1px solid ${active ? "rgba(0,245,212,0.6)" : "transparent"}`,
        borderRadius: "5px",
        color: active ? "#00f5d4" : "#90e0ef",
        cursor: "pointer",
        textAlign: "left",
        fontSize: "0.85rem",
        fontFamily: "Rajdhani, sans-serif",
        fontWeight: active ? "600" : "400",
        transition: "all 0.15s",
        boxShadow: active ? "0 0 8px rgba(0,245,212,0.3)" : "none",
        marginBottom: "2px",
      }}
      onMouseEnter={e => {
        if (!active) {
          e.currentTarget.style.background = "rgba(0, 245, 212, 0.08)";
          e.currentTarget.style.color = "#00f5d4";
        }
      }}
      onMouseLeave={e => {
        if (!active) {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = "#90e0ef";
        }
      }}
    >
      <span style={{ fontSize: "1rem", minWidth: "20px", textAlign: "center" }}>{icon}</span>
      <span>{label}</span>
      {shortcut && (
        <span style={{ marginLeft: "auto", fontSize: "0.65rem", color: "#4a8fa8",
          background: "rgba(0,0,0,0.3)", padding: "1px 5px", borderRadius: "3px" }}>
          {shortcut}
        </span>
      )}
    </button>
  );
}

// Section header
function Section({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ marginBottom: "4px" }}>
      <button onClick={() => setOpen(p => !p)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(0, 245, 212, 0.05)",
          border: "none",
          borderTop: "1px solid rgba(0, 245, 212, 0.1)",
          color: "#00f5d4",
          padding: "6px 10px",
          fontFamily: "Orbitron, monospace",
          fontSize: "0.6rem",
          letterSpacing: "0.15em",
          cursor: "pointer",
          textAlign: "left",
        }}>
        {title}
        <span style={{ color: "#4a8fa8" }}>{open ? "▾" : "▸"}</span>
      </button>
      {open && (
        <div style={{ padding: "6px 8px" }}>
          {children}
        </div>
      )}
    </div>
  );
}

function Toolbar({
  mode, activeTool, setActiveTool,
  fillColor, setFillColor,
  strokeColor, setStrokeColor,
  strokeWidth, setStrokeWidth,
  fontSize, setFontSize,
  onAdd3D, onDeleteSelected, selectedId,
}) {

  const setTool = (tool) => setActiveTool(tool);

  return (
    <div style={{
      height: "100%",
      overflowY: "auto",
      overflowX: "hidden",
      paddingBottom: "20px",
    }}>
      {/* Top label */}
      <div style={{
        padding: "10px 10px 6px",
        fontFamily: "Orbitron, monospace",
        fontSize: "0.65rem",
        color: "#4a8fa8",
        letterSpacing: "0.15em",
        borderBottom: "1px solid rgba(0,245,212,0.1)",
        marginBottom: "4px",
      }}>
        TOOLS · {mode.toUpperCase()} MODE
      </div>

      {/* ===== SELECTION ===== */}
      <Section title="SELECTION">
        <ToolBtn tool="select" label="Select" icon="↖" activeTool={activeTool} onClick={() => setTool("select")} shortcut="V" />
        <ToolBtn tool="move" label="Move" icon="✥" activeTool={activeTool} onClick={() => setTool("move")} shortcut="M" />
      </Section>

      {/* ===== SKETCH TOOLS ===== */}
      <Section title="SKETCH">
        <ToolBtn tool="line" label="Line" icon="╱" activeTool={activeTool} onClick={() => setTool("line")} shortcut="L" />
        <ToolBtn tool="polyline" label="Polyline" icon="⌒" activeTool={activeTool} onClick={() => setTool("polyline")} />
        <ToolBtn tool="circle" label="Circle" icon="○" activeTool={activeTool} onClick={() => setTool("circle")} shortcut="C" />
        <ToolBtn tool="arc" label="Arc" icon="◜" activeTool={activeTool} onClick={() => setTool("arc")} />
        <ToolBtn tool="rectangle" label="Rectangle" icon="□" activeTool={activeTool} onClick={() => setTool("rectangle")} shortcut="R" />
        <ToolBtn tool="polygon" label="Polygon" icon="⬡" activeTool={activeTool} onClick={() => setTool("polygon")} />
        <ToolBtn tool="ellipse" label="Ellipse" icon="⬭" activeTool={activeTool} onClick={() => setTool("ellipse")} />
        <ToolBtn tool="spline" label="Spline" icon="〜" activeTool={activeTool} onClick={() => setTool("spline")} />
        <ToolBtn tool="point" label="Point" icon="•" activeTool={activeTool} onClick={() => setTool("point")} />
        <ToolBtn tool="text" label="Text" icon="T" activeTool={activeTool} onClick={() => setTool("text")} shortcut="T" />
        <ToolBtn tool="hatch" label="Hatch/Fill" icon="▥" activeTool={activeTool} onClick={() => setTool("hatch")} />
        <ToolBtn tool="construction" label="Construction Line" icon="- -" activeTool={activeTool} onClick={() => setTool("construction")} />
      </Section>

      {/* ===== MODIFY ===== */}
      <Section title="MODIFY">
        <ToolBtn tool="copy" label="Copy" icon="⎘" activeTool={activeTool} onClick={() => setTool("copy")} />
        <ToolBtn tool="rotate" label="Rotate" icon="↻" activeTool={activeTool} onClick={() => setTool("rotate")} />
        <ToolBtn tool="scale" label="Scale" icon="⤡" activeTool={activeTool} onClick={() => setTool("scale")} />
        <ToolBtn tool="trim" label="Trim" icon="✂" activeTool={activeTool} onClick={() => setTool("trim")} />
        <ToolBtn tool="extend" label="Extend" icon="↦" activeTool={activeTool} onClick={() => setTool("extend")} />
        <ToolBtn tool="offset" label="Offset" icon="⇐" activeTool={activeTool} onClick={() => setTool("offset")} />
        <ToolBtn tool="mirror" label="Mirror" icon="⇌" activeTool={activeTool} onClick={() => setTool("mirror")} />
        <ToolBtn tool="fillet" label="Fillet" icon="⌒" activeTool={activeTool} onClick={() => setTool("fillet")} />
        <ToolBtn tool="chamfer" label="Chamfer" icon="◣" activeTool={activeTool} onClick={() => setTool("chamfer")} />
        <ToolBtn tool="stretch" label="Stretch" icon="↔" activeTool={activeTool} onClick={() => setTool("stretch")} />
        <ToolBtn tool="explode" label="Explode" icon="💥" activeTool={activeTool} onClick={() => setTool("explode")} />
        <ToolBtn tool="array" label="Array/Pattern" icon="⊞" activeTool={activeTool} onClick={() => setTool("array")} />
        <button onClick={onDeleteSelected} disabled={!selectedId}
          style={{
            display: "flex", alignItems: "center", gap: "8px",
            width: "100%", padding: "7px 10px",
            background: selectedId ? "rgba(255, 80, 80, 0.1)" : "transparent",
            border: `1px solid ${selectedId ? "rgba(255,80,80,0.3)" : "transparent"}`,
            borderRadius: "5px",
            color: selectedId ? "#ff6b6b" : "#4a8fa8",
            cursor: selectedId ? "pointer" : "not-allowed",
            fontSize: "0.85rem",
            fontFamily: "Rajdhani, sans-serif",
            marginBottom: "2px",
          }}>
          <span style={{ fontSize: "1rem", minWidth: "20px", textAlign: "center" }}>🗑</span>
          <span>Delete</span>
          <span style={{ marginLeft: "auto", fontSize: "0.65rem", color: "#4a8fa8",
            background: "rgba(0,0,0,0.3)", padding: "1px 5px", borderRadius: "3px" }}>Del</span>
        </button>
      </Section>

      {/* ===== DIMENSIONS ===== */}
      <Section title="DIMENSIONS" defaultOpen={false}>
        <ToolBtn tool="dim-linear" label="Linear Dim" icon="⟷" activeTool={activeTool} onClick={() => setTool("dim-linear")} />
        <ToolBtn tool="dim-aligned" label="Aligned Dim" icon="↗" activeTool={activeTool} onClick={() => setTool("dim-aligned")} />
        <ToolBtn tool="dim-angular" label="Angular Dim" icon="∠" activeTool={activeTool} onClick={() => setTool("dim-angular")} />
        <ToolBtn tool="dim-radius" label="Radius/Diam" icon="⌀" activeTool={activeTool} onClick={() => setTool("dim-radius")} />
        <ToolBtn tool="dim-baseline" label="Baseline" icon="⤓" activeTool={activeTool} onClick={() => setTool("dim-baseline")} />
        <ToolBtn tool="measure" label="Measure" icon="📏" activeTool={activeTool} onClick={() => setTool("measure")} />
      </Section>

      {/* ===== CONSTRAINTS ===== */}
      <Section title="CONSTRAINTS" defaultOpen={false}>
        <ToolBtn tool="con-horizontal" label="Horizontal" icon="—" activeTool={activeTool} onClick={() => setTool("con-horizontal")} />
        <ToolBtn tool="con-vertical" label="Vertical" icon="|" activeTool={activeTool} onClick={() => setTool("con-vertical")} />
        <ToolBtn tool="con-parallel" label="Parallel" icon="∥" activeTool={activeTool} onClick={() => setTool("con-parallel")} />
        <ToolBtn tool="con-perp" label="Perpendicular" icon="⊥" activeTool={activeTool} onClick={() => setTool("con-perp")} />
        <ToolBtn tool="con-coincident" label="Coincident" icon="⊙" activeTool={activeTool} onClick={() => setTool("con-coincident")} />
        <ToolBtn tool="con-concentric" label="Concentric" icon="◎" activeTool={activeTool} onClick={() => setTool("con-concentric")} />
        <ToolBtn tool="con-equal" label="Equal" icon="=" activeTool={activeTool} onClick={() => setTool("con-equal")} />
        <ToolBtn tool="con-tangent" label="Tangent" icon="⌣" activeTool={activeTool} onClick={() => setTool("con-tangent")} />
        <ToolBtn tool="con-fix" label="Fix (Lock)" icon="🔒" activeTool={activeTool} onClick={() => setTool("con-fix")} />
      </Section>

      {/* ===== 3D TOOLS (shown in both modes) ===== */}
      <Section title="3D PRIMITIVES">
        {[
          { label: "Cube", icon: "⬛", type: "cube" },
          { label: "Sphere", icon: "●", type: "sphere" },
          { label: "Cylinder", icon: "🔵", type: "cylinder" },
          { label: "Cone", icon: "△", type: "cone" },
          { label: "Pyramid", icon: "🔺", type: "pyramid" },
          { label: "Torus", icon: "⊕", type: "torus" },
          { label: "Plane", icon: "▭", type: "plane" },
        ].map(obj => (
          <button key={obj.type}
            onClick={() => { if (mode === "3d") { onAdd3D(obj.type); } else { alert("Switch to 3D mode to add 3D objects!"); }}}
            title={`Add ${obj.label}`}
            style={{
              display: "flex", alignItems: "center", gap: "8px",
              width: "100%", padding: "7px 10px",
              background: "transparent",
              border: "1px solid transparent",
              borderRadius: "5px",
              color: "#90e0ef",
              cursor: "pointer",
              fontSize: "0.85rem",
              fontFamily: "Rajdhani, sans-serif",
              marginBottom: "2px",
              transition: "all 0.15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,245,212,0.08)"; e.currentTarget.style.color = "#00f5d4"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#90e0ef"; }}>
            <span style={{ fontSize: "1rem", minWidth: "20px", textAlign: "center" }}>{obj.icon}</span>
            <span>{obj.label}</span>
          </button>
        ))}
      </Section>

      {/* ===== 3D OPERATIONS ===== */}
      <Section title="3D OPERATIONS" defaultOpen={false}>
        <ToolBtn tool="extrude" label="Extrude" icon="⬆" activeTool={activeTool} onClick={() => setTool("extrude")} />
        <ToolBtn tool="revolve" label="Revolve" icon="↺" activeTool={activeTool} onClick={() => setTool("revolve")} />
        <ToolBtn tool="sweep" label="Sweep" icon="〰" activeTool={activeTool} onClick={() => setTool("sweep")} />
        <ToolBtn tool="loft" label="Loft" icon="⟠" activeTool={activeTool} onClick={() => setTool("loft")} />
        <ToolBtn tool="press-pull" label="Press/Pull" icon="↕" activeTool={activeTool} onClick={() => setTool("press-pull")} />
        <ToolBtn tool="shell" label="Shell" icon="◻" activeTool={activeTool} onClick={() => setTool("shell")} />
        <ToolBtn tool="fillet-3d" label="Fillet 3D" icon="⌒" activeTool={activeTool} onClick={() => setTool("fillet-3d")} />
        <ToolBtn tool="bool-union" label="Boolean Union" icon="∪" activeTool={activeTool} onClick={() => setTool("bool-union")} />
        <ToolBtn tool="bool-sub" label="Boolean Subtract" icon="∖" activeTool={activeTool} onClick={() => setTool("bool-sub")} />
        <ToolBtn tool="bool-int" label="Boolean Intersect" icon="∩" activeTool={activeTool} onClick={() => setTool("bool-int")} />
      </Section>

      {/* ===== VIEW ===== */}
      <Section title="VIEW" defaultOpen={false}>
        <ToolBtn tool="pan" label="Pan" icon="🤚" activeTool={activeTool} onClick={() => setTool("pan")} />
        <ToolBtn tool="zoom-in" label="Zoom In" icon="🔍" activeTool={activeTool} onClick={() => setTool("zoom-in")} />
        <ToolBtn tool="view-top" label="Top View" icon="⊤" activeTool={activeTool} onClick={() => setTool("view-top")} />
        <ToolBtn tool="view-front" label="Front View" icon="▣" activeTool={activeTool} onClick={() => setTool("view-front")} />
        <ToolBtn tool="view-side" label="Side View" icon="▤" activeTool={activeTool} onClick={() => setTool("view-side")} />
        <ToolBtn tool="wireframe" label="Wireframe Toggle" icon="⬡" activeTool={activeTool} onClick={() => setTool("wireframe")} />
      </Section>

      {/* ===== ORGANIZATION ===== */}
      <Section title="ORGANIZATION" defaultOpen={false}>
        <ToolBtn tool="group" label="Group" icon="⊞" activeTool={activeTool} onClick={() => setTool("group")} />
        <ToolBtn tool="block" label="Block/Component" icon="🧩" activeTool={activeTool} onClick={() => setTool("block")} />
        <ToolBtn tool="revision-cloud" label="Revision Cloud" icon="☁" activeTool={activeTool} onClick={() => setTool("revision-cloud")} />
        <ToolBtn tool="annotation" label="Annotation" icon="📝" activeTool={activeTool} onClick={() => setTool("annotation")} />
      </Section>

      {/* ===== STYLE CONTROLS ===== */}
      <Section title="STYLE">
        <div style={{ padding: "4px 2px" }}>
          <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.6rem",
            color: "#4a8fa8", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>
            STROKE COLOR
          </label>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <input type="color" value={strokeColor} onChange={e => setStrokeColor(e.target.value)}
              style={{ width: "36px", height: "28px", border: "1px solid rgba(0,245,212,0.3)",
                borderRadius: "4px", background: "transparent", cursor: "pointer", padding: "2px" }} />
            <span style={{ color: "#90e0ef", fontSize: "0.8rem", fontFamily: "monospace" }}>{strokeColor}</span>
          </div>
        </div>

        <div style={{ padding: "8px 2px 4px" }}>
          <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.6rem",
            color: "#4a8fa8", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>
            FILL COLOR
          </label>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <input type="color" value={fillColor === "transparent" ? "#000000" : fillColor}
              onChange={e => setFillColor(e.target.value)}
              style={{ width: "36px", height: "28px", border: "1px solid rgba(0,245,212,0.3)",
                borderRadius: "4px", background: "transparent", cursor: "pointer", padding: "2px" }} />
            <button onClick={() => setFillColor("transparent")}
              style={{ background: fillColor === "transparent" ? "rgba(0,245,212,0.2)" : "transparent",
                border: "1px solid rgba(0,245,212,0.3)", color: "#90e0ef", fontSize: "0.7rem",
                borderRadius: "4px", padding: "3px 8px", cursor: "pointer" }}>
              None
            </button>
          </div>
        </div>

        <div style={{ padding: "8px 2px 4px" }}>
          <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.6rem",
            color: "#4a8fa8", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>
            LINE WIDTH: {strokeWidth}px
          </label>
          <input type="range" min="1" max="20" value={strokeWidth}
            onChange={e => setStrokeWidth(Number(e.target.value))}
            style={{ width: "100%", accentColor: "#00f5d4" }} />
        </div>

        <div style={{ padding: "8px 2px 4px" }}>
          <label style={{ fontFamily: "Orbitron, monospace", fontSize: "0.6rem",
            color: "#4a8fa8", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>
            FONT SIZE: {fontSize}px
          </label>
          <input type="range" min="8" max="72" value={fontSize}
            onChange={e => setFontSize(Number(e.target.value))}
            style={{ width: "100%", accentColor: "#00f5d4" }} />
        </div>
      </Section>
    </div>
  );
}

import React, { useState } from "react";
import "./Toolbar.css";

const tools = [
  { name: "Line", icon: "📏" },
  { name: "Rectangle", icon: "▭" },
  { name: "Circle", icon: "⚪" },
  { name: "Move", icon: "✥" },
  { name: "Rotate", icon: "⟳" },
  { name: "Scale", icon: "⬚" },
  { name: "Trim", icon: "✂️" },
  { name: "Extrude", icon: "⬛" },
];

export default function Toolbar({ setActiveTool }) {
  const [active, setActive] = useState(null);

  const handleClick = (tool) => {
    setActive(tool.name);
    setActiveTool(tool.name);
  };

  return (
    <div className="toolbar">
      {tools.map((tool) => (
        <button
          key={tool.name}
          className={`tool-btn ${active === tool.name ? "active" : ""}`}
          onClick={() => handleClick(tool)}
          title={tool.name}
        >
          {tool.icon}
        </button>
      ))}
    </div>
  );
}
import React from "react";

export default function Toolbar({ setActiveTool }) {
  return (
    <div style={styles.toolbar}>
      {tools.map((tool) => (
        <button
          key={tool}
          style={styles.btn}
          onClick={() => setActiveTool(tool)}
        >
          {tool}
        </button>
      ))}
    </div>
  );
}

const styles = {
  toolbar: {
    width: "80px",
    background: "#1e293b",
    display: "flex",
    flexDirection: "column",
    padding: "10px",
    gap: "10px",
  },
  btn: {
    padding: "10px",
    background: "#0f172a",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};