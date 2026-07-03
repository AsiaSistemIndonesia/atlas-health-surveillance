import React from 'react';
import { Database, Globe, ShieldAlert } from 'lucide-react';

const Footer = ({ outbreaks }) => {
  const regionsCount = new Set(outbreaks.map(o => o.region)).size;
  const countriesCount = new Set(outbreaks.map(o => o.country)).size;

  return (
    <footer className="main-footer-container">
      <div className="footer-left">
        <div className="footer-stat">
          <Database size={14} className="text-blue" />
          <span>Active Data Streams: <strong>5 Sources</strong></span>
        </div>
        <div className="footer-stat">
          <Globe size={14} className="text-cyan" />
          <span>Regional Coverage: <strong>{regionsCount} WHO Regions</strong></span>
        </div>
        <div className="footer-stat">
          <ShieldAlert size={14} className="text-orange" />
          <span>Active Surveillance: <strong>{countriesCount} Countries</strong></span>
        </div>
      </div>

      <div className="footer-right">
        <div className="footer-disclaimer">
          Situational awareness only. Not for clinical diagnostic use.
        </div>
        <div className="footer-sync">
          <div className="sync-spinner"></div>
          <span>Syncing 5m</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
