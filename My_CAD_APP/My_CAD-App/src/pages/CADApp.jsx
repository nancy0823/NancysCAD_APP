import React, { useState } from "react";
import Toolbar from "../cad/Toolbar";
import Canvas2D from "../cad/Canvas2D";
import PropertiesPanel from "../cad/PropertiesPanel";
import LayerPanel from "../cad/LayerPanel";
import "./CADApp.css";

export default function CADApp() {
  const [activeTool, setActiveTool] = useState("select");

  return (
    <div className="cad-container">
      
      {/* TOP MENU */}
      <div className="top-menu">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Tools</span>
      </div>

      <div className="cad-main">
        <Toolbar setActiveTool={setActiveTool} />
        <Canvas2D activeTool={activeTool} />
        <div className="right-panel">
          <LayerPanel />
          <PropertiesPanel />
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bottom-bar">
        Ready | Grid: ON | Snap: OFF
      </div>
    </div>
  );
}