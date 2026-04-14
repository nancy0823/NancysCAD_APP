# CADX - React CAD Application

A modern 3D CAD application built with React and Three.js.

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd My_CAD_APP
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Features

- **3D Viewport**: Interactive 3D scene with grid and axis helpers
- **Shape Tools**: Create cubes, spheres, and cylinders
- **Object Selection**: Click to select and manipulate objects
- **Move Tool**: Drag selected objects across the ground plane
- **Scale Tool**: Use mouse wheel to scale selected objects
- **Save/Load**: Persist your designs to browser localStorage
- **Navigation**: Home page, instructions, and app interface

## Tools

- **Select**: Pick objects in the scene
- **Cube**: Add cube shapes
- **Sphere**: Add sphere shapes (future: add cylinder)
- **Move**: Reposition objects by dragging
- **Scale**: Resize objects with mouse wheel

## Controls

- **Drag**: Rotate the view (orbit controls)
- **Scroll**: Zoom in/out
- **Right Click + Drag**: Pan the view
- **Click**: Place shapes or select objects
- **Wheel (with Scale selected)**: Resize objects

## File Structure

```
My_CAD_APP/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── CADViewer.js
│   │   ├── CADViewer.css
│   │   ├── Navigation.js
│   │   ├── Navigation.css
│   │   ├── Toolbar.js
│   │   └── Toolbar.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Available Scripts

### `npm start`
Runs the app in development mode.

### `npm build`
Builds the app for production.

### `npm test`
Launches the test runner.

## Technologies Used

- React 18
- Three.js (r128)
- CSS3
- LocalStorage API

## Future Enhancements

- Cylinder shape creation
- Advanced geometry primitives
- Color customization
- Import/export formats (OBJ, STL)
- Collaborative editing
- 2D sketching
- Assembly mechanics
