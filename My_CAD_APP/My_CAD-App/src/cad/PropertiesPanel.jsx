// src/cad/PropertiesPanel.jsx
// Shows and allows editing of the selected shape's properties

import React from "react";

function PropRow({ label, children }) {
  return (
    <div style={{ marginBottom: "14px" }}>
      <label style={{
        fontFamily: "Orbitron, monospace",
        fontSize: "0.6rem",
        color: "#4a8fa8",
        letterSpacing: "0.1em",
        display: "block",
        marginBottom: "5px",
      }}>
        {label}
      </label>
      {children}
    </div>
  );
}

function NumInput({ value, onChange, label, min, max, step = 1 }) {
  return (
    <input
      type="number"
      value={typeof value === "number" ? value.toFixed(1) : value || 0}
      min={min} max={max} step={step}
      onChange={e => onChange(Number(e.target.value))}
      style={{
        width: "100%",
        background: "rgba(0, 18, 51, 0.8)",
        border: "1px solid rgba(0, 245, 212, 0.2)",
        color: "#e0fbfc",
        padding: "6px 10px",
        borderRadius: "4px",
        fontSize: "0.85rem",
        fontFamily: "monospace",
        outline: "none",
      }}
    />
  );
}

function PropertiesPanel({ shape, onUpdate }) {
  if (!shape) {
    return (
      <div style={{ padding: "20px 16px", textAlign: "center" }}>
        <div style={{ fontSize: "2rem", marginBottom: "12px" }}>↖</div>
        <p style={{ color: "#4a8fa8", fontSize: "0.85rem", lineHeight: 1.6 }}>
          Click on a shape on the canvas to select it and view its properties here.
        </p>
        <div style={{ marginTop: "20px", padding: "12px",
          background: "rgba(0,245,212,0.05)", borderRadius: "6px",
          border: "1px solid rgba(0,245,212,0.1)" }}>
          <p style={{ color: "#4a8fa8", fontSize: "0.75rem", lineHeight: 1.7 }}>
            <strong style={{ color: "#00f5d4" }}>Quick keys:</strong><br />
            V — Select tool<br />
            L — Line<br />
            C — Circle<br />
            R — Rectangle<br />
            T — Text<br />
            Ctrl+Z — Undo<br />
            Ctrl+S — Save<br />
            Del — Delete selected
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "12px 14px" }}>
      {/* Shape type header */}
      <div style={{
        fontFamily: "Orbitron, monospace",
        fontSize: "0.75rem",
        color: "#00f5d4",
        letterSpacing: "0.15em",
        marginBottom: "16px",
        paddingBottom: "8px",
        borderBottom: "1px solid rgba(0,245,212,0.15)",
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}>
        <span style={{ fontSize: "1rem" }}>
          {shape.type === "rectangle" ? "□" :
           shape.type === "circle" ? "○" :
           shape.type === "line" ? "╱" :
           shape.type === "text" ? "T" :
           shape.type === "ellipse" ? "⬭" : "●"}
        </span>
        {shape.type.toUpperCase()}
      </div>

      {/* ID */}
      <PropRow label="ID">
        <span style={{ color: "#4a8fa8", fontSize: "0.75rem", fontFamily: "monospace" }}>
          {shape.id}
        </span>
      </PropRow>

      {/* Rectangle properties */}
      {shape.type === "rectangle" && (
        <>
          <PropRow label="X POSITION">
            <NumInput value={shape.x} onChange={v => onUpdate({ x: v })} />
          </PropRow>
          <PropRow label="Y POSITION">
            <NumInput value={shape.y} onChange={v => onUpdate({ y: v })} />
          </PropRow>
          <PropRow label="WIDTH">
            <NumInput value={shape.width} onChange={v => onUpdate({ width: Math.max(1, v) })} min={1} />
          </PropRow>
          <PropRow label="HEIGHT">
            <NumInput value={shape.height} onChange={v => onUpdate({ height: Math.max(1, v) })} min={1} />
          </PropRow>
        </>
      )}

      {/* Circle properties */}
      {shape.type === "circle" && (
        <>
          <PropRow label="CENTER X">
            <NumInput value={shape.cx} onChange={v => onUpdate({ cx: v })} />
          </PropRow>
          <PropRow label="CENTER Y">
            <NumInput value={shape.cy} onChange={v => onUpdate({ cy: v })} />
          </PropRow>
          <PropRow label="RADIUS">
            <NumInput value={shape.r} onChange={v => onUpdate({ r: Math.max(1, v) })} min={1} />
          </PropRow>
          <PropRow label="DIAMETER">
            <span style={{ color: "#90e0ef", fontSize: "0.85rem", fontFamily: "monospace" }}>
              {(shape.r * 2).toFixed(1)}
            </span>
          </PropRow>
        </>
      )}

      {/* Line properties */}
      {shape.type === "line" && (
        <>
          <PropRow label="START X">
            <NumInput value={shape.x1} onChange={v => onUpdate({ x1: v })} />
          </PropRow>
          <PropRow label="START Y">
            <NumInput value={shape.y1} onChange={v => onUpdate({ y1: v })} />
          </PropRow>
          <PropRow label="END X">
            <NumInput value={shape.x2} onChange={v => onUpdate({ x2: v })} />
          </PropRow>
          <PropRow label="END Y">
            <NumInput value={shape.y2} onChange={v => onUpdate({ y2: v })} />
          </PropRow>
          <PropRow label="LENGTH">
            <span style={{ color: "#90e0ef", fontSize: "0.85rem", fontFamily: "monospace" }}>
              {Math.sqrt((shape.x2 - shape.x1) ** 2 + (shape.y2 - shape.y1) ** 2).toFixed(2)}
            </span>
          </PropRow>
          <PropRow label="ANGLE">
            <span style={{ color: "#90e0ef", fontSize: "0.85rem", fontFamily: "monospace" }}>
              {(Math.atan2(shape.y2 - shape.y1, shape.x2 - shape.x1) * 180 / Math.PI).toFixed(1)}°
            </span>
          </PropRow>
        </>
      )}

      {/* Ellipse */}
      {shape.type === "ellipse" && (
        <>
          <PropRow label="CENTER X"><NumInput value={shape.cx} onChange={v => onUpdate({ cx: v })} /></PropRow>
          <PropRow label="CENTER Y"><NumInput value={shape.cy} onChange={v => onUpdate({ cy: v })} /></PropRow>
          <PropRow label="RADIUS X"><NumInput value={shape.rx} onChange={v => onUpdate({ rx: Math.max(1, v) })} min={1} /></PropRow>
          <PropRow label="RADIUS Y"><NumInput value={shape.ry} onChange={v => onUpdate({ ry: Math.max(1, v) })} min={1} /></PropRow>
        </>
      )}

      {/* Text */}
      {shape.type === "text" && (
        <>
          <PropRow label="CONTENT">
            <input value={shape.text || ""} onChange={e => onUpdate({ text: e.target.value })}
              style={{ width: "100%", background: "rgba(0,18,51,0.8)",
                border: "1px solid rgba(0,245,212,0.2)", color: "#e0fbfc",
                padding: "6px 10px", borderRadius: "4px", fontSize: "0.85rem", outline: "none" }} />
          </PropRow>
          <PropRow label="X"><NumInput value={shape.x} onChange={v => onUpdate({ x: v })} /></PropRow>
          <PropRow label="Y"><NumInput value={shape.y} onChange={v => onUpdate({ y: v })} /></PropRow>
          <PropRow label="FONT SIZE">
            <NumInput value={shape.fontSize || 16} onChange={v => onUpdate({ fontSize: Math.max(6, v) })} min={6} />
          </PropRow>
        </>
      )}

      {/* Common style properties */}
      <div style={{ marginTop: "8px", paddingTop: "12px",
        borderTop: "1px solid rgba(0,245,212,0.1)" }}>
        <PropRow label="STROKE COLOR">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <input type="color" value={shape.stroke || "#00f5d4"}
              onChange={e => onUpdate({ stroke: e.target.value })}
              style={{ width: "32px", height: "28px", border: "none",
                borderRadius: "4px", cursor: "pointer", padding: "2px",
                background: "transparent" }} />
            <span style={{ color: "#90e0ef", fontSize: "0.8rem", fontFamily: "monospace" }}>
              {shape.stroke || "#00f5d4"}
            </span>
          </div>
        </PropRow>

        {shape.type !== "line" && shape.type !== "text" && (
          <PropRow label="FILL COLOR">
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <input type="color"
                value={shape.fill && shape.fill !== "transparent" ? shape.fill : "#000000"}
                onChange={e => onUpdate({ fill: e.target.value })}
                style={{ width: "32px", height: "28px", border: "none",
                  borderRadius: "4px", cursor: "pointer", padding: "2px",
                  background: "transparent" }} />
              <button onClick={() => onUpdate({ fill: "transparent" })}
                style={{
                  background: shape.fill === "transparent" ? "rgba(0,245,212,0.2)" : "transparent",
                  border: "1px solid rgba(0,245,212,0.3)",
                  color: "#90e0ef", fontSize: "0.7rem",
                  borderRadius: "4px", padding: "3px 8px", cursor: "pointer" }}>
                None
              </button>
            </div>
          </PropRow>
        )}

        <PropRow label="LINE WIDTH">
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input type="range" min="1" max="20" value={shape.strokeWidth || 2}
              onChange={e => onUpdate({ strokeWidth: Number(e.target.value) })}
              style={{ flex: 1, accentColor: "#00f5d4" }} />
            <span style={{ color: "#90e0ef", fontSize: "0.8rem",
              minWidth: "24px", textAlign: "right" }}>
              {shape.strokeWidth || 2}
            </span>
          </div>
        </PropRow>
      </div>
    </div>
  );
}

export default function PropertiesPanel() {
  return (
    <div style={{ padding: "10px" }}>
      Properties
    </div>
  );
}