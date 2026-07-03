import React, { useState, useEffect } from 'react';
import { Activity, Map, PieChart, Zap } from 'lucide-react';

const Navbar = ({ activeView, onViewChange }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="main-nav-container">
      <div className="nav-brand-section">
        <div className="nav-logo-box">
          <Activity size={24} color="white" />
        </div>
        <div className="nav-brand-text">
          <span className="brand-primary">ATLAS HEALTH</span>
          <span className="brand-secondary">Advanced Threat & Location Analytics</span>
        </div>
      </div>

      <div className="nav-links-section">
        <button 
          onClick={() => onViewChange('landing')}
          className={`nav-link-item ${activeView === 'landing' ? 'active' : ''}`}
        >
          <Zap size={16} /> <span>Landing</span>
        </button>
        <button 
          onClick={() => onViewChange('map')}
          className={`nav-link-item ${activeView === 'map' ? 'active' : ''}`}
        >
          <Map size={16} /> <span>Command Center</span>
        </button>
        <button 
          onClick={() => onViewChange('analytics')}
          className={`nav-link-item ${activeView === 'analytics' ? 'active' : ''}`}
        >
          <PieChart size={16} /> <span>Analytics</span>
        </button>
      </div>

      <div className="nav-status-section">
        <div className="nav-clock">
          <span className="clock-time">{time.toLocaleTimeString('en-US', { hour12: false })} UTC+7</span>
          <span className="clock-date">{time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
        </div>
        <div className="live-status-pill">
          <div className="live-dot"></div>
          <span className="live-text">Live Feed</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
