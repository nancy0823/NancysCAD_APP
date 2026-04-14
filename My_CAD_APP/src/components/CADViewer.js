import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import './CADViewer.css';

function CADViewer({ currentTool }) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const controlsRef = useRef(null);
  const objectsRef = useRef([]);
  const selectedRef = useRef(null);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());
  const planeRef = useRef(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0));
  const draggingRef = useRef(false);

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0B0F1A);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(5, 5, 5);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controlsRef.current = controls;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 10);
    scene.add(directionalLight);

    // Grid and axes
    const gridHelper = new THREE.GridHelper(50, 50);
    scene.add(gridHelper);

    const axesHelper = new THREE.AxesHelper(5);
    scene.add(axesHelper);

    // Shape creation functions
    const createCube = (position) => {
      const geo = new THREE.BoxGeometry(1, 1, 1);
      const mat = new THREE.MeshStandardMaterial({ color: 0x00ffc6 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(position);
      scene.add(mesh);
      objectsRef.current.push(mesh);
      return mesh;
    };

    const createSphere = (position) => {
      const geo = new THREE.SphereGeometry(0.5, 32, 32);
      const mat = new THREE.MeshStandardMaterial({ color: 0xffb38a });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(position);
      scene.add(mesh);
      objectsRef.current.push(mesh);
      return mesh;
    };

    const createCylinder = (position) => {
      const geo = new THREE.CylinderGeometry(0.5, 0.5, 1, 32);
      const mat = new THREE.MeshStandardMaterial({ color: 0x00d9ff });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(position);
      scene.add(mesh);
      objectsRef.current.push(mesh);
      return mesh;
    };

    // Mouse interactions
    const onMouseClick = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycasterRef.current.setFromCamera(mouseRef.current, camera);

      const intersects = raycasterRef.current.intersectObjects(objectsRef.current);
      if (intersects.length > 0) {
        selectedRef.current = intersects[0].object;
        selectedRef.current.material.emissive.setHex(0x444444);
        return;
      }

      if (selectedRef.current) {
        selectedRef.current.material.emissive.setHex(0x000000);
        selectedRef.current = null;
      }

      const point = new THREE.Vector3();
      raycasterRef.current.ray.intersectPlane(planeRef.current, point);

      if (currentTool === 'cube') createCube(point);
      if (currentTool === 'sphere') createSphere(point);
      if (currentTool === 'cylinder') createCylinder(point);
    };

    const onMouseDown = () => {
      if (selectedRef.current && currentTool === 'move') {
        draggingRef.current = true;
      }
    };

    const onMouseUp = () => {
      draggingRef.current = false;
    };

    const onMouseMove = (event) => {
      if (!draggingRef.current || !selectedRef.current) return;

      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycasterRef.current.setFromCamera(mouseRef.current, camera);
      const point = new THREE.Vector3();
      raycasterRef.current.ray.intersectPlane(planeRef.current, point);

      selectedRef.current.position.copy(point);
    };

    const onMouseWheel = (event) => {
      if (selectedRef.current && currentTool === 'scale') {
        event.preventDefault();
        const scaleAmount = event.deltaY * -0.001;
        selectedRef.current.scale.multiplyScalar(1 + scaleAmount);
      }
    };

    // Event listeners
    renderer.domElement.addEventListener('click', onMouseClick);
    renderer.domElement.addEventListener('mousedown', onMouseDown);
    renderer.domElement.addEventListener('mouseup', onMouseUp);
    renderer.domElement.addEventListener('mousemove', onMouseMove);
    renderer.domElement.addEventListener('wheel', onMouseWheel, { passive: false });

    // Custom events
    const handleSave = () => {
      const data = objectsRef.current.map((obj) => ({
        type: obj.geometry.type,
        position: obj.position,
        scale: obj.scale,
        color: obj.material.color.getHex(),
      }));
      localStorage.setItem('cadProject', JSON.stringify(data));
      alert('Project saved!');
    };

    const handleLoad = () => {
      const data = JSON.parse(localStorage.getItem('cadProject'));
      if (!data) {
        alert('No saved project found');
        return;
      }

      handleClear();

      data.forEach((item) => {
        let mesh;
        if (item.type === 'BoxGeometry') {
          mesh = createCube(new THREE.Vector3(item.position.x, item.position.y, item.position.z));
        } else if (item.type === 'SphereGeometry') {
          mesh = createSphere(new THREE.Vector3(item.position.x, item.position.y, item.position.z));
        } else if (item.type === 'CylinderGeometry') {
          mesh = createCylinder(new THREE.Vector3(item.position.x, item.position.y, item.position.z));
        }
        if (mesh) {
          mesh.scale.copy(item.scale);
          mesh.material.color.setHex(item.color);
        }
      });
      alert('Project loaded!');
    };

    const handleClear = () => {
      objectsRef.current.forEach((obj) => scene.remove(obj));
      objectsRef.current = [];
      selectedRef.current = null;
    };

    window.addEventListener('cad:save', handleSave);
    window.addEventListener('cad:load', handleLoad);
    window.addEventListener('cad:clear', handleClear);

    // Handle window resize
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('cad:save', handleSave);
      window.removeEventListener('cad:load', handleLoad);
      window.removeEventListener('cad:clear', handleClear);
      renderer.domElement.removeEventListener('click', onMouseClick);
      renderer.domElement.removeEventListener('mousedown', onMouseDown);
      renderer.domElement.removeEventListener('mouseup', onMouseUp);
      renderer.domElement.removeEventListener('mousemove', onMouseMove);
      renderer.domElement.removeEventListener('wheel', onMouseWheel);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="cad-viewer"></div>;
}

export default CADViewer;
canvas.width = window.innerWidth - 330;
canvas.height = window.innerHeight - 70;