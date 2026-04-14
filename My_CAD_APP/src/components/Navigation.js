import React from 'react';
import './Navigation.css';

function Navigation({ onNavigate }) {
  return (
    <nav className="nav">
      <h2 className="logo">CADX</h2>
      <div className="nav-links">
        <button onClick={() => onNavigate('home')} className="nav-btn">Home</button>
        <button onClick={() => onNavigate('instructions')} className="nav-btn">Instructions</button>
        <button onClick={() => onNavigate('app')} className="nav-btn">App</button>
      </div>
    </nav>
  );
}

export default Navigation;
