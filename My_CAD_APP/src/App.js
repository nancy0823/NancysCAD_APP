import React, { useState } from 'react';
import './App.css';
import CADViewer from './components/CADViewer';
import Toolbar from './components/Toolbar';
import Navigation from './components/Navigation';

function App() {
  const [currentTool, setCurrentTool] = useState('select');
  const [page, setPage] = useState('app'); // 'home', 'instructions', 'app'

  const handleToolChange = (tool) => {
    setCurrentTool(tool);
  };

  if (page === 'home') {
    return (
      <div className="page">
        <Navigation onNavigate={setPage} />
        <div className="hero">
          <h1>Welcome to CADX</h1>
          <p>Design in 2D & 3D. Beginner → Engineer.</p>
          <button onClick={() => setPage('app')} className="btn-primary">Start Designing</button>
        </div>
      </div>
    );
  }

  if (page === 'instructions') {
    return (
      <div className="page">
        <Navigation onNavigate={setPage} />
        <div className="instructions">
          <h1>How to Use CADX</h1>
          <h3>Basic Controls</h3>
          <p>• Drag = Rotate view</p>
          <p>• Scroll = Zoom</p>
          <p>• Right Click + Drag = Pan</p>
          
          <h3>Tools</h3>
          <p>• Select = Pick objects</p>
          <p>• Cube = Add cube shape</p>
          <p>• Sphere = Add sphere shape</p>
          <p>• Move = Reposition objects</p>
          <p>• Scale = Resize objects</p>
          
          <h3>Actions</h3>
          <p>• Save = Store your project</p>
          <p>• Load = Restore your project</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Navigation onNavigate={setPage} />
      <Toolbar currentTool={currentTool} onToolChange={handleToolChange} />
      <CADViewer currentTool={currentTool} />
    </div>
  );
}

export default App;
function addCube() {
  const geo = new THREE.BoxGeometry();
  const mat = new THREE.MeshStandardMaterial({ color: 0x00aaff });
  const cube = new THREE.Mesh(geo, mat);

  cube.position.y = 0.5;
  scene.add(cube);
  objects.push(cube);
}

function addSphere() {
  const geo = new THREE.SphereGeometry(0.5, 32, 32);
  const mat = new THREE.MeshStandardMaterial({ color: 0x22d3ee });
  const sphere = new THREE.Mesh(geo, mat);

  sphere.position.y = 0.5;
  scene.add(sphere);
  objects.push(sphere);
}
function setTool(t) {
  tool = t;

  if (is3D) {
    if (t === "cube") addCube();
    if (t === "sphere") addSphere();
  }
}
const controls = new THREE.OrbitControls(camera, renderer.domElement);
