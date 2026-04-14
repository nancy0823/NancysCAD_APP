import React from 'react';
import './Toolbar.css';

function Toolbar({ currentTool, onToolChange }) {
  const tools = [
    { id: 'select', label: 'Select', icon: '🎯' },
    { id: 'cube', label: 'Cube', icon: '📦' },
    { id: 'sphere', label: 'Sphere', icon: '🔵' },
    { id: 'move', label: 'Move', icon: '✋' },
    { id: 'scale', label: 'Scale', icon: '📏' },
  ];

  const actions = [
    { id: 'save', label: 'Save', icon: '💾' },
    { id: 'load', label: 'Load', icon: '📂' },
    { id: 'clear', label: 'Clear', icon: '🗑️' },
  ];

  const handleToolClick = (toolId) => {
    if (toolId === 'save') {
      window.dispatchEvent(new CustomEvent('cad:save'));
    } else if (toolId === 'load') {
      window.dispatchEvent(new CustomEvent('cad:load'));
    } else if (toolId === 'clear') {
      window.dispatchEvent(new CustomEvent('cad:clear'));
    } else {
      onToolChange(toolId);
    }
  };

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <h4>Tools</h4>
        {tools.map(tool => (
          <button
            key={tool.id}
            className={`toolbar-btn ${currentTool === tool.id ? 'active' : ''}`}
            onClick={() => handleToolClick(tool.id)}
            title={tool.label}
          >
            <span className="icon">{tool.icon}</span>
            <span className="label">{tool.label}</span>
          </button>
        ))}
      </div>
      
      <div className="toolbar-divider"></div>
      
      <div className="toolbar-section">
        <h4>Actions</h4>
        {actions.map(action => (
          <button
            key={action.id}
            className="toolbar-btn action-btn"
            onClick={() => handleToolClick(action.id)}
            title={action.label}
          >
            <span className="icon">{action.icon}</span>
            <span className="label">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Toolbar;
