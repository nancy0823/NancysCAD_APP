// src/cad/Canvas3D.jsx
// The 3D viewport using Three.js via @react-three/fiber and @react-three/drei

import React, { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Grid, GizmoHelper, GizmoViewport, TransformControls } from "@react-three/drei";
import * as THREE from "three";

// Individual 3D object in the scene
function SceneObject({ obj, isSelected, onSelect }) {
  const meshRef = useRef();

  // Gentle hover animation
  useFrame((state) => {
    if (meshRef.current && isSelected) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  const color = isSelected ? "#00f5d4" : obj.color || "#48cae4";

  const material = (
    <meshStandardMaterial
      color={color}
      roughness={0.3}
      metalness={0.6}
      wireframe={false}
      emissive={isSelected ? "#00f5d4" : "#000000"}
      emissiveIntensity={isSelected ? 0.2 : 0}
    />
  );

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect(obj.id);
  };

  const pos = obj.position || [0, 0, 0];
  const scale = obj.scale || [1, 1, 1];

  return (
    <mesh
      ref={meshRef}
      position={pos}
      scale={scale}
      onClick={handleClick}
      castShadow
      receiveShadow
    >
      {obj.type === "cube" && <boxGeometry args={[1, 1, 1]} />}
      {obj.type === "sphere" && <sphereGeometry args={[0.6, 32, 32]} />}
      {obj.type === "cylinder" && <cylinderGeometry args={[0.5, 0.5, 1, 32]} />}
      {obj.type === "cone" && <coneGeometry args={[0.6, 1.2, 32]} />}
      {obj.type === "pyramid" && <coneGeometry args={[0.7, 1, 4]} />}
      {obj.type === "torus" && <torusGeometry args={[0.5, 0.2, 16, 100]} />}
      {obj.type === "plane" && <planeGeometry args={[1.5, 1.5]} />}
      {material}
    </mesh>
  );
}

// Scene setup
function Scene({ objects, setObjects, selectedId, setSelectedId }) {
  const { camera } = useThree();

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} color="#e0fbfc" />
      <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow color="#ffffff" />
      <directionalLight position={[-5, -5, -5]} intensity={0.3} color="#0077b6" />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#00f5d4" />

      {/* Grid floor */}
      <Grid
        args={[20, 20]}
        cellColor="#002855"
        sectionColor="#00f5d4"
        cellSize={0.5}
        sectionSize={2}
        fadeDistance={25}
        position={[0, -0.01, 0]}
      />

      {/* Objects */}
      {objects.map(obj => (
        <SceneObject
          key={obj.id}
          obj={obj}
          isSelected={obj.id === selectedId}
          onSelect={setSelectedId}
        />
      ))}

      {/* Transform gizmo for selected object */}
      {selectedId && (
        <TransformControls
          object={undefined} // attach via ref in full impl
          mode="translate"
          size={0.7}
        />
      )}

      {/* Deselect on background click */}
      <mesh onClick={() => setSelectedId(null)} position={[0, -50, 0]}>
        <planeGeometry args={[1000, 1000]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      {/* Axis helper */}
      <axesHelper args={[2]} />

      {/* Camera controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        minDistance={0.5}
        maxDistance={100}
        enablePan
        panSpeed={0.8}
        rotateSpeed={0.6}
      />

      {/* View cube gizmo */}
      <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
        <GizmoViewport
          axisColors={["#ff6b6b", "#00f5d4", "#4ecdc4"]}
          labelColor="white"
        />
      </GizmoHelper>
    </>
  );
}

function Canvas3D({ objects, setObjects, selectedId, setSelectedId, activeTool }) {
  const [wireframe, setWireframe] = useState(false);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas
        shadows
        camera={{ position: [4, 4, 4], fov: 50 }}
        style={{ background: "linear-gradient(135deg, #000814, #001233)" }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <Scene
          objects={objects}
          setObjects={setObjects}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
        />
      </Canvas>

      {/* 3D Controls Overlay */}
      <div style={{
        position: "absolute",
        top: "12px",
        left: "12px",
        display: "flex",
        gap: "8px",
        flexDirection: "column",
      }}>
        {/* View buttons */}
        <div style={{ display: "flex", gap: "6px" }}>
          {[
            { label: "TOP", title: "Top View" },
            { label: "FRONT", title: "Front View" },
            { label: "SIDE", title: "Side View" },
            { label: "ISO", title: "Isometric View" },
          ].map(btn => (
            <button key={btn.label}
              title={btn.title}
              style={{
                background: "rgba(0, 8, 20, 0.85)",
                border: "1px solid rgba(0, 245, 212, 0.3)",
                color: "#90e0ef",
                padding: "5px 10px",
                borderRadius: "4px",
                cursor: "pointer",
                fontFamily: "Orbitron, monospace",
                fontSize: "0.6rem",
                letterSpacing: "0.1em",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.borderColor = "#00f5d4"; e.target.style.color = "#00f5d4"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(0,245,212,0.3)"; e.target.style.color = "#90e0ef"; }}>
              {btn.label}
            </button>
          ))}
        </div>

        {/* Shading toggle */}
        <button onClick={() => setWireframe(p => !p)}
          style={{
            background: wireframe ? "rgba(0, 245, 212, 0.2)" : "rgba(0, 8, 20, 0.85)",
            border: "1px solid rgba(0, 245, 212, 0.3)",
            color: wireframe ? "#00f5d4" : "#90e0ef",
            padding: "5px 10px",
            borderRadius: "4px",
            cursor: "pointer",
            fontFamily: "Orbitron, monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.1em",
            width: "fit-content",
          }}>
          {wireframe ? "SHADED" : "WIREFRAME"}
        </button>
      </div>

      {/* 3D Help overlay */}
      <div style={{
        position: "absolute",
        bottom: "12px",
        left: "12px",
        background: "rgba(0, 8, 20, 0.7)",
        border: "1px solid rgba(0, 245, 212, 0.15)",
        borderRadius: "6px",
        padding: "8px 12px",
        fontSize: "0.72rem",
        color: "#4a8fa8",
        fontFamily: "monospace",
      }}>
        Left drag: Orbit  ·  Middle drag: Pan  ·  Scroll: Zoom  ·  Click: Select
      </div>
    </div>
  );
}

export default Canvas3D;