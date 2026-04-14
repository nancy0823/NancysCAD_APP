// src/cad/Canvas2D.jsx
// The 2D drawing canvas - handles all mouse events and renders shapes

import React, { useRef, useEffect, useState, useCallback } from "react";

function Canvas2D({
  shapes, onAddShape, onUpdateShape, onSelectShape, selectedId,
  activeTool, setActiveTool,
  layers, activeLayer, showGrid, snapToGrid, gridSize,
  fillColor, strokeColor, strokeWidth, fontSize,
}) {
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState(null);
  const [currentPoint, setCurrentPoint] = useState(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState(null);
  const [dragging, setDragging] = useState(null); // { id, offsetX, offsetY }
  const [cursor, setCursor] = useState("crosshair");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Convert screen coords to world coords
  const screenToWorld = useCallback((sx, sy) => ({
    x: (sx - pan.x) / zoom,
    y: (sy - pan.y) / zoom,
  }), [pan, zoom]);

  // Snap a point to grid
  const snap = useCallback((point) => {
    if (!snapToGrid) return point;
    return {
      x: Math.round(point.x / gridSize) * gridSize,
      y: Math.round(point.y / gridSize) * gridSize,
    };
  }, [snapToGrid, gridSize]);

  // Hit test: find which shape is at a world point
  const hitTest = useCallback((wx, wy) => {
    for (let i = shapes.length - 1; i >= 0; i--) {
      const s = shapes[i];
      if (s.type === "rectangle") {
        if (wx >= s.x && wx <= s.x + s.width && wy >= s.y && wy <= s.y + s.height)
          return s.id;
      } else if (s.type === "circle") {
        const dx = wx - s.cx, dy = wy - s.cy;
        if (Math.sqrt(dx * dx + dy * dy) <= s.r) return s.id;
      } else if (s.type === "line") {
        const dx = s.x2 - s.x1, dy = s.y2 - s.y1;
        const len = Math.sqrt(dx * dx + dy * dy);
        if (len === 0) continue;
        const t = ((wx - s.x1) * dx + (wy - s.y1) * dy) / (len * len);
        const clampedT = Math.max(0, Math.min(1, t));
        const px = s.x1 + clampedT * dx;
        const py = s.y1 + clampedT * dy;
        if (Math.sqrt((wx - px) ** 2 + (wy - py) ** 2) < 8) return s.id;
      } else if (s.type === "ellipse") {
        const dx = (wx - s.cx) / s.rx;
        const dy = (wy - s.cy) / s.ry;
        if (dx * dx + dy * dy <= 1) return s.id;
      }
    }
    return null;
  }, [shapes]);

  // Draw everything
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;

    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = "#000d1a";
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(pan.x, pan.y);
    ctx.scale(zoom, zoom);

    // Draw grid
    if (showGrid) {
      ctx.strokeStyle = "rgba(0, 245, 212, 0.08)";
      ctx.lineWidth = 0.5 / zoom;
      const startX = Math.floor(-pan.x / zoom / gridSize) * gridSize;
      const startY = Math.floor(-pan.y / zoom / gridSize) * gridSize;
      const endX = startX + W / zoom + gridSize;
      const endY = startY + H / zoom + gridSize;
      for (let x = startX; x < endX; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, startY); ctx.lineTo(x, endY); ctx.stroke();
      }
      for (let y = startY; y < endY; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(startX, y); ctx.lineTo(endX, y); ctx.stroke();
      }
      // Major grid lines every 5 cells
      ctx.strokeStyle = "rgba(0, 245, 212, 0.15)";
      ctx.lineWidth = 0.8 / zoom;
      for (let x = startX; x < endX; x += gridSize * 5) {
        ctx.beginPath(); ctx.moveTo(x, startY); ctx.lineTo(x, endY); ctx.stroke();
      }
      for (let y = startY; y < endY; y += gridSize * 5) {
        ctx.beginPath(); ctx.moveTo(startX, y); ctx.lineTo(endX, y); ctx.stroke();
      }
    }

    // Draw origin crosshair
    ctx.strokeStyle = "rgba(0, 245, 212, 0.4)";
    ctx.lineWidth = 1 / zoom;
    ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, 20); ctx.stroke();

    // Helper to apply shape styles
    const applyStyle = (s) => {
      ctx.strokeStyle = s.stroke || "#00f5d4";
      ctx.lineWidth = (s.strokeWidth || 2) / zoom;
      ctx.fillStyle = s.fill || "transparent";
      if (s.strokeDash) ctx.setLineDash([6 / zoom, 4 / zoom]);
      else ctx.setLineDash([]);
    };

    // Draw each shape
    shapes.forEach(shape => {
      // Check layer visibility
      const layer = layers.find(l => l.id === shape.layerId);
      if (layer && !layer.visible) return;

      const isSelected = shape.id === selectedId;
      applyStyle(shape);

      ctx.beginPath();

      if (shape.type === "rectangle") {
        ctx.rect(shape.x, shape.y, shape.width, shape.height);
        if (shape.fill && shape.fill !== "transparent") ctx.fill();
        ctx.stroke();

        // Selection handles
        if (isSelected) {
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 1 / zoom;
          ctx.setLineDash([4 / zoom, 4 / zoom]);
          ctx.strokeRect(shape.x - 4 / zoom, shape.y - 4 / zoom,
            shape.width + 8 / zoom, shape.height + 8 / zoom);
          ctx.setLineDash([]);
          // Corner dots
          [[shape.x, shape.y], [shape.x + shape.width, shape.y],
           [shape.x, shape.y + shape.height], [shape.x + shape.width, shape.y + shape.height]].forEach(([hx, hy]) => {
            ctx.beginPath();
            ctx.arc(hx, hy, 4 / zoom, 0, Math.PI * 2);
            ctx.fillStyle = "#00f5d4";
            ctx.fill();
          });
        }

      } else if (shape.type === "circle") {
        ctx.arc(shape.cx, shape.cy, shape.r, 0, Math.PI * 2);
        if (shape.fill && shape.fill !== "transparent") ctx.fill();
        ctx.stroke();
        if (isSelected) {
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 1 / zoom;
          ctx.setLineDash([4 / zoom, 4 / zoom]);
          ctx.arc(shape.cx, shape.cy, shape.r + 5 / zoom, 0, Math.PI * 2);
          ctx.stroke(); ctx.setLineDash([]);
        }

      } else if (shape.type === "line") {
        ctx.moveTo(shape.x1, shape.y1);
        ctx.lineTo(shape.x2, shape.y2);
        ctx.stroke();
        if (isSelected) {
          [{ x: shape.x1, y: shape.y1 }, { x: shape.x2, y: shape.y2 }].forEach(pt => {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 4 / zoom, 0, Math.PI * 2);
            ctx.fillStyle = "#00f5d4"; ctx.fill();
          });
        }

      } else if (shape.type === "ellipse") {
        ctx.ellipse(shape.cx, shape.cy, shape.rx, shape.ry, 0, 0, Math.PI * 2);
        if (shape.fill && shape.fill !== "transparent") ctx.fill();
        ctx.stroke();

      } else if (shape.type === "text") {
        ctx.font = `${shape.fontSize || 16}px Rajdhani, sans-serif`;
        ctx.fillStyle = shape.stroke || "#00f5d4";
        ctx.fillText(shape.text || "Text", shape.x, shape.y);

      } else if (shape.type === "point") {
        ctx.arc(shape.x, shape.y, 3 / zoom, 0, Math.PI * 2);
        ctx.fillStyle = shape.stroke || "#00f5d4";
        ctx.fill();
      }
    });

    // Draw current shape being drawn
    if (drawing && startPoint && currentPoint) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = strokeWidth / zoom;
      ctx.fillStyle = fillColor;
      ctx.setLineDash([4 / zoom, 4 / zoom]);
      ctx.beginPath();

      const sp = snap(startPoint);
      const cp = snap(currentPoint);

      if (activeTool === "rectangle") {
        ctx.rect(sp.x, sp.y, cp.x - sp.x, cp.y - sp.y);
        if (fillColor && fillColor !== "transparent") ctx.fill();
        ctx.stroke();
      } else if (activeTool === "circle") {
        const r = Math.sqrt((cp.x - sp.x) ** 2 + (cp.y - sp.y) ** 2);
        ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
        ctx.stroke();
      } else if (activeTool === "line" || activeTool === "construction") {
        ctx.moveTo(sp.x, sp.y); ctx.lineTo(cp.x, cp.y); ctx.stroke();
      } else if (activeTool === "ellipse") {
        const rx = Math.abs(cp.x - sp.x), ry = Math.abs(cp.y - sp.y);
        ctx.ellipse(sp.x, sp.y, Math.max(rx, 1), Math.max(ry, 1), 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.setLineDash([]);

      // Draw measurements while drawing
      ctx.fillStyle = "#00f5d4";
      ctx.font = `${11 / zoom}px monospace`;
      const w = Math.abs(cp.x - sp.x).toFixed(1);
      const h = Math.abs(cp.y - sp.y).toFixed(1);
      const midX = (sp.x + cp.x) / 2;
      const midY = (sp.y + cp.y) / 2;
      ctx.fillText(`W:${w} H:${h}`, midX + 8 / zoom, midY - 4 / zoom);
    }

    ctx.restore();

    // Mouse position indicator (screen coords)
    ctx.fillStyle = "rgba(0, 245, 212, 0.6)";
    ctx.font = "11px monospace";
    const world = screenToWorld(mousePos.x, mousePos.y);
    ctx.fillText(`X: ${world.x.toFixed(1)}  Y: ${world.y.toFixed(1)}  Zoom: ${(zoom * 100).toFixed(0)}%`, 12, H - 12);

  }, [shapes, drawing, startPoint, currentPoint, selectedId, pan, zoom,
      showGrid, gridSize, strokeColor, fillColor, strokeWidth,
      activeTool, layers, mousePos, screenToWorld, snap]);

  // Handle window resize
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Mouse events
  const handleMouseDown = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const world = screenToWorld(sx, sy);
    const snapped = snap(world);

    if (e.button === 1 || activeTool === "pan") { // middle click or pan tool
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      return;
    }

    if (activeTool === "select") {
      const hit = hitTest(world.x, world.y);
      onSelectShape(hit);
      if (hit) {
        const shape = shapes.find(s => s.id === hit);
        setDragging({
          id: hit,
          offsetX: world.x - (shape.x ?? shape.cx ?? shape.x1),
          offsetY: world.y - (shape.y ?? shape.cy ?? shape.y1),
        });
      }
      return;
    }

    if (activeTool === "text") {
      const text = prompt("Enter text:");
      if (text) {
        onAddShape({ type: "text", x: snapped.x, y: snapped.y, text, fontSize,
          stroke: strokeColor, strokeWidth });
      }
      return;
    }

    if (activeTool === "point") {
      onAddShape({ type: "point", x: snapped.x, y: snapped.y, stroke: strokeColor });
      return;
    }

    // Start drawing
    setDrawing(true);
    setStartPoint(world);
    setCurrentPoint(world);
  };

  const handleMouseMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    setMousePos({ x: sx, y: sy });
    const world = screenToWorld(sx, sy);

    if (isPanning) {
      setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
      return;
    }

    if (dragging) {
      const shape = shapes.find(s => s.id === dragging.id);
      if (!shape) return;
      const dx = world.x - dragging.offsetX;
      const dy = world.y - dragging.offsetY;
      const snapped = snap({ x: dx, y: dy });
      if (shape.type === "rectangle") onUpdateShape(dragging.id, { x: snapped.x, y: snapped.y });
      else if (shape.type === "circle") onUpdateShape(dragging.id, { cx: snapped.x, cy: snapped.y });
      else if (shape.type === "line") {
        const diffX = world.x - dragging.offsetX;
        const diffY = world.y - dragging.offsetY;
        onUpdateShape(dragging.id, {
          x1: shape.x1 + diffX, y1: shape.y1 + diffY,
          x2: shape.x2 + diffX, y2: shape.y2 + diffY,
        });
        setDragging({ ...dragging, offsetX: world.x, offsetY: world.y });
      }
      return;
    }

    if (drawing) setCurrentPoint(world);
  };

  const handleMouseUp = (e) => {
    setIsPanning(false);
    setDragging(null);

    if (!drawing) return;
    setDrawing(false);

    const world = screenToWorld(
      e.clientX - canvasRef.current.getBoundingClientRect().left,
      e.clientY - canvasRef.current.getBoundingClientRect().top
    );

    const sp = snap(startPoint);
    const ep = snap(world);

    if (Math.abs(ep.x - sp.x) < 2 && Math.abs(ep.y - sp.y) < 2) return; // too small, ignore

    if (activeTool === "rectangle") {
      onAddShape({
        type: "rectangle",
        x: Math.min(sp.x, ep.x),
        y: Math.min(sp.y, ep.y),
        width: Math.abs(ep.x - sp.x),
        height: Math.abs(ep.y - sp.y),
        fill: fillColor, stroke: strokeColor, strokeWidth,
      });
    } else if (activeTool === "circle") {
      const r = Math.sqrt((ep.x - sp.x) ** 2 + (ep.y - sp.y) ** 2);
      if (r > 2) onAddShape({ type: "circle", cx: sp.x, cy: sp.y, r, fill: fillColor, stroke: strokeColor, strokeWidth });
    } else if (activeTool === "line" || activeTool === "construction") {
      onAddShape({
        type: "line", x1: sp.x, y1: sp.y, x2: ep.x, y2: ep.y,
        stroke: strokeColor, strokeWidth,
        strokeDash: activeTool === "construction",
      });
    } else if (activeTool === "ellipse") {
      onAddShape({
        type: "ellipse",
        cx: sp.x, cy: sp.y,
        rx: Math.abs(ep.x - sp.x),
        ry: Math.abs(ep.y - sp.y),
        fill: fillColor, stroke: strokeColor, strokeWidth,
      });
    }
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const newZoom = Math.max(0.1, Math.min(20, zoom * delta));
    setPan(p => ({
      x: mx - (mx - p.x) * (newZoom / zoom),
      y: my - (my - p.y) * (newZoom / zoom),
    }));
    setZoom(newZoom);
  };

  // Cursor
  useEffect(() => {
    const cursors = {
      select: "default",
      move: "move",
      pan: "grab",
      text: "text",
    };
    setCursor(cursors[activeTool] || "crosshair");
  }, [activeTool]);

  return (
    <canvas
      ref={canvasRef}
      style={{ display: "block", width: "100%", height: "100%", cursor }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onWheel={handleWheel}
      onContextMenu={e => e.preventDefault()}
    />
  );
}

import React, { useRef, useEffect, useState } from "react";

export default function Canvas2D({ activeTool }) {
  const canvasRef = useRef(null);

  const [start, setStart] = useState(null);
  const [shapes, setShapes] = useState([]);

  // DRAW GRID + SHAPES
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth - 330;
    canvas.height = window.innerHeight - 70;

    drawGrid(ctx, canvas);
    drawShapes(ctx, shapes);
  }, [shapes]);

  const drawGrid = (ctx, canvas) => {
    const gridSize = 25;

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;

    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  };

  const drawShapes = (ctx, shapes) => {
    ctx.strokeStyle = "white";

    shapes.forEach((shape) => {
      if (shape.type === "line") {
        ctx.beginPath();
        ctx.moveTo(shape.x1, shape.y1);
        ctx.lineTo(shape.x2, shape.y2);
        ctx.stroke();
      }

      if (shape.type === "rectangle") {
        ctx.strokeRect(
          shape.x,
          shape.y,
          shape.width,
          shape.height
        );
      }
    });
  };

  const handleMouseDown = (e) => {
    setStart({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY });
  };

  const handleMouseUp = (e) => {
    if (!start) return;

    const end = {
      x: e.nativeEvent.offsetX,
      y: e.nativeEvent.offsetY,
    };

    if (activeTool === "line") {
      setShapes([
        ...shapes,
        {
          type: "line",
          x1: start.x,
          y1: start.y,
          x2: end.x,
          y2: end.y,
        },
      ]);
    }

    if (activeTool === "rectangle") {
      setShapes([
        ...shapes,
        {
          type: "rectangle",
          x: start.x,
          y: start.y,
          width: end.x - start.x,
          height: end.y - start.y,
        },
      ]);
    }

    setStart(null);
  };

  return (
    <canvas
      ref={canvasRef}
      style={{ background: "#020617", flex: 1 }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    />
  );
}
useEffect(() => {
  const canvas = canvasRef.current;
  const ctx = canvas.getContext("2d");

  const resizeCanvas = () => {
    const rect = canvas.parentElement.getBoundingClientRect();

    canvas.width = rect.width;
    canvas.height = rect.height;

    drawGrid(ctx, canvas);
    drawShapes(ctx, shapes);
  };

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  return () => window.removeEventListener("resize", resizeCanvas);
}, [shapes]);