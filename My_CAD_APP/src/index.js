import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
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