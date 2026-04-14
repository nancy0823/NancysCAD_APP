// src/cad/LayerPanel.jsx
// Manages drawing layers - show/hide, lock, rename, add, delete

import React, { useState } from "react";

function LayerPanel({ layers, setLayers, activeLayer, setActiveLayer }) {
  const [editingId, setEditingId] = useState(null);

  const addLayer = () => {
    const newLayer = {
      id: Date.now().toString(),
      name: `Layer ${layers.length}`,
      visible: true,
      locked: false,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
    };
    setLayers(prev => [...prev, newLayer]);
    setActiveLayer(newLayer.id);
  };

  const toggleVisible = (id) => {
    setLayers(prev => prev.map(l => l.id === id ? { ...l, visible: !l.visible } : l));
  };

  const toggleLocked = (id) => {
    setLayers(prev => prev.map(l => l.id === id ? { ...l, locked: !l.locked } : l));
  };

  const deleteLayer = (id) => {
    if (layers.length <= 1) { alert("Cannot delete the last layer."); return; }
    setLayers(prev => prev.filter(l => l.id !== id));
    if (activeLayer === id) setActiveLayer(layers[0].id);
  };

  const renameLayer = (id, name) => {
    setLayers(prev => prev.map(l => l.id === id ? { ...l, name } : l));
    setEditingId(null);
  };

  const changeColor = (id, color) => {
    setLayers(prev => prev.map(l => l.id === id ? { ...l, color } : l));
  };

  return (
    <div style={{ padding: "12px 10px" }}>
      {/* Add layer button */}
      <button onClick={addLayer}
        style={{
          width: "100%",
          padding: "8px",
          background: "rgba(0, 245, 212, 0.1)",
          border: "1px dashed rgba(0, 245, 212, 0.4)",
          borderRadius: "6px",
          color: "#00f5d4",
          cursor: "pointer",
          fontFamily: "Orbitron, monospace",
          fontSize: "0.7rem",
          letterSpacing: "0.1em",
          marginBottom: "12px",
          transition: "all 0.2s",
        }}
        onMouseEnter={e => e.target.style.background = "rgba(0,245,212,0.2)"}
        onMouseLeave={e => e.target.style.background = "rgba(0,245,212,0.1)"}>
        + NEW LAYER
      </button>

      {/* Layer list (reverse so top layer shows first) */}
      {[...layers].reverse().map(layer => (
        <div key={layer.id}
          style={{
            background: activeLayer === layer.id ? "rgba(0, 245, 212, 0.1)" : "rgba(0, 0, 0, 0.2)",
            border: `1px solid ${activeLayer === layer.id ? "rgba(0,245,212,0.5)" : "rgba(0,245,212,0.1)"}`,
            borderRadius: "6px",
            padding: "8px 10px",
            marginBottom: "6px",
            cursor: "pointer",
            opacity: layer.visible ? 1 : 0.4,
            transition: "all 0.2s",
          }}
          onClick={() => !layer.locked && setActiveLayer(layer.id)}>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {/* Layer color dot */}
            <input type="color" value={layer.color}
              onChange={e => changeColor(layer.id, e.target.value)}
              onClick={e => e.stopPropagation()}
              style={{ width: "16px", height: "16px", border: "none",
                borderRadius: "50%", padding: 0, cursor: "pointer", background: "transparent" }} />

            {/* Layer name */}
            {editingId === layer.id ? (
              <input
                autoFocus
                defaultValue={layer.name}
                onClick={e => e.stopPropagation()}
                onBlur={e => renameLayer(layer.id, e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter") renameLayer(layer.id, e.target.value);
                  if (e.key === "Escape") setEditingId(null);
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid #00f5d4",
                  color: "#e0fbfc",
                  fontSize: "0.85rem",
                  flex: 1,
                  outline: "none",
                  fontFamily: "Rajdhani, sans-serif",
                }}
              />
            ) : (
              <span
                onDoubleClick={e => { e.stopPropagation(); setEditingId(layer.id); }}
                style={{ flex: 1, color: "#e0fbfc", fontSize: "0.85rem",
                  fontFamily: "Rajdhani, sans-serif" }}
                title="Double-click to rename">
                {layer.name}
              </span>
            )}

            {/* Layer control buttons */}
            <div style={{ display: "flex", gap: "4px" }}>
              {/* Visibility */}
              <button
                onClick={e => { e.stopPropagation(); toggleVisible(layer.id); }}
                title={layer.visible ? "Hide layer" : "Show layer"}
                style={{ background: "none", border: "none", cursor: "pointer",
                  color: layer.visible ? "#00f5d4" : "#4a8fa8", fontSize: "0.85rem" }}>
                {layer.visible ? "👁" : "👁‍🗨"}
              </button>

              {/* Lock */}
              <button
                onClick={e => { e.stopPropagation(); toggleLocked(layer.id); }}
                title={layer.locked ? "Unlock layer" : "Lock layer"}
                style={{ background: "none", border: "none", cursor: "pointer",
                  color: layer.locked ? "#ffd166" : "#4a8fa8", fontSize: "0.8rem" }}>
                {layer.locked ? "🔒" : "🔓"}
              </button>

              {/* Delete */}
              <button
                onClick={e => { e.stopPropagation(); deleteLayer(layer.id); }}
                title="Delete layer"
                style={{ background: "none", border: "none", cursor: "pointer",
                  color: "#4a8fa8", fontSize: "0.8rem" }}>
                ✕
              </button>
            </div>
          </div>

          {/* Active badge */}
          {activeLayer === layer.id && (
            <div style={{ marginTop: "4px",
              fontFamily: "Orbitron, monospace", fontSize: "0.55rem",
              color: "#00f5d4", letterSpacing: "0.15em" }}>
              ◆ ACTIVE
            </div>
          )}
        </div>
      ))}

      {/* Help text */}
      <div style={{ marginTop: "12px", color: "#4a8fa8", fontSize: "0.75rem",
        lineHeight: 1.6, padding: "8px 0",
        borderTop: "1px solid rgba(0,245,212,0.1)" }}>
        <strong style={{ color: "#00f5d4" }}>Layer tips:</strong>
        <br />• Double-click name to rename
        <br />• 👁 = show/hide
        <br />• 🔒 = lock (can't edit)
        <br />• Colored dot = change color
        <br />• New shapes go on active layer
      </div>
    </div>
  );
}


export default function LayerPanel() {
  return (
    <div style={{ padding: "10px", borderBottom: "1px solid #334155" }}>
      Layers
    </div>
  );
}