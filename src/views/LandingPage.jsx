import React from 'react';
import { ArrowUpRight, Shield, Activity, Globe, Zap, AlertCircle, ShieldAlert, TrendingUp } from 'lucide-react';
import { DISEASE_OUTBREAKS, NEWS_DATA, VACCINE_DATA, DISEASE_CATEGORIES, GLOBAL_RISK_INDEX, RED_ZONES } from '../data/constants';

const LandingPage = () => {
  const totalCases = DISEASE_OUTBREAKS.reduce((sum, d) => sum + d.cases, 0);
  const totalCountries = new Set(DISEASE_OUTBREAKS.map(d => d.country)).size;

  return (
    <div className="landing-page-container">
      {/* Hero Section */}
      <section className="hero-section hero-gradient">
        <div className="hero-content">
          <div className="intelligence-badge">
            <span className="pulse-dot"></span>
            Surveillance Terminal v4.2.0 Active
          </div>
          <h1 className="hero-title" style={{ fontSize: '3.5rem', lineHeight: '1.1' }}>
            Infection Surveillance : <span className="text-highlight">ATLAS Health</span>
          </h1>
          <p className="hero-subtitle">
            Advanced Threat & Location Analytics for Surveillance — Consolidating WHO, CDC, and ECDC streams into a unified situational awareness engine.
          </p>
          
          <div className="hero-stats-grid">
            <div className="hero-stat-card border-cyan">
              <span className="stat-label">Global Risk Index</span>
              <span className="stat-value text-cyan">{GLOBAL_RISK_INDEX.score}</span>
              <div className="stat-meta text-up">
                <TrendingUp size={12} />
                <span>{GLOBAL_RISK_INDEX.trend.toUpperCase()}</span>
              </div>
            </div>
            <div className="hero-stat-card border-glow">
              <span className="stat-label">Active Outbreaks</span>
              <span className="stat-value">{DISEASE_OUTBREAKS.length}</span>
              <div className="stat-meta text-cyan">
                <Globe size={12} />
                <span>Monitoring {totalCountries} Regions</span>
              </div>
            </div>
            <div className="hero-stat-card border-red">
              <span className="stat-label">Primary Threat</span>
              <span className="stat-value text-red">CRITICAL</span>
              <div className="stat-meta text-muted">
                <ShieldAlert size={12} className="text-red" />
                <span>Mpox Clade Ib (Burundi)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Risk Assessment Section */}
      <section className="section-container">
        <div className="section-header">
          <div className="flex-row">
            <ShieldAlert className="section-icon text-red" />
            <h2 className="section-title">Critical Risk Area Identification</h2>
          </div>
          <span className="live-feed-label bg-red-v2">Priority Watchlist</span>
        </div>
        <div className="red-zone-grid">
          {RED_ZONES.map((zone, idx) => (
            <div key={idx} className="red-zone-card glass-panel">
              <div className="zone-header">
                <span className="zone-region">{zone.region}</span>
                <span className={`zone-risk-tag ${zone.risk.toLowerCase()}`}>{zone.risk} Risk</span>
              </div>
              <div className="zone-body">
                <div className="zone-threat">
                  <AlertCircle size={14} />
                  <span>{zone.threat}</span>
                </div>
                <div className="zone-action">
                  <div className="action-dot"></div>
                  <span>{zone.actions}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* News Section */}
      <section className="section-container">
        <div className="section-header">
          <div className="flex-row">
            <Activity className="section-icon" />
            <h2 className="section-title">Critical Field Intelligence</h2>
          </div>
          <span className="live-feed-label">Live Updates</span>
        </div>
        <div className="news-grid">
          {NEWS_DATA.map(news => (
            <div key={news.id} className="news-card-v2">
              <div className="news-image-wrapper">
                <img src={news.image} alt={news.title} className="news-img" />
                <div className="news-overlay"></div>
              </div>
              <div className="news-content">
                <div className="news-meta">
                  <span className="news-cat">{news.category}</span>
                  <span className="news-sep">•</span>
                  <span className="news-date">{news.date}</span>
                </div>
                <h3 className="news-title-text">{news.title}</h3>
                <p className="news-excerpt">{news.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vaccine Section */}
      <section className="section-container">
        <div className="section-header">
          <div className="flex-row">
            <Shield className="section-icon" />
            <h2 className="section-title">Vaccine Repository & Response</h2>
          </div>
          <div className="repo-summary-badges">
            <div className="repo-badge">
              <span className="repo-badge-val">{Object.keys(VACCINE_DATA).length}</span>
              <span className="repo-badge-lbl">Diseases Covered</span>
            </div>
            <div className="repo-badge">
              <span className="repo-badge-val">{Object.values(VACCINE_DATA).flat().length}</span>
              <span className="repo-badge-lbl">Active Vaccines</span>
            </div>
            <div className="repo-badge">
              <span className="repo-badge-val">{new Set(Object.values(VACCINE_DATA).flat().map(v => v.manufacturer)).size}</span>
              <span className="repo-badge-lbl">Major Manufacturers</span>
            </div>
          </div>
        </div>

        <div className="vaccine-grid-v3">
          {Object.entries(VACCINE_DATA).map(([disease, vaccines]) => {
            // Find category for icon
            const category = Object.values(DISEASE_CATEGORIES).find(c => 
              disease.toLowerCase().includes(c.label.toLowerCase()) || 
              (c.id === 'respiratory' && disease.includes('COVID')) ||
              (c.id === 'vector_borne' && (disease.includes('Dengue') || disease.includes('Malaria') || disease.includes('Yellow'))) ||
              (c.id === 'high_fatality' && (disease.includes('Ebola') || disease.includes('Mpox') || disease.includes('Cholera')))
            );
            
            return (
              <div key={disease} className="vaccine-card-v3 glass-panel">
                <div className="v3-card-header">
                  <div className="v3-disease-icon">
                    {category?.icon || '🔬'}
                  </div>
                  <div className="v3-header-text">
                    <h3 className="v3-disease-name">{disease}</h3>
                    <span className="v3-vaccine-count">{vaccines.length} Vaccine{vaccines.length > 1 ? 's' : ''} available</span>
                  </div>
                </div>
                
                <div className="v3-vaccine-stack">
                  {vaccines.map((v, idx) => (
                    <div key={idx} className="v3-item">
                      <div className="v3-item-main">
                        <div className="v3-name">{v.name}</div>
                        <span className={`v3-efficacy-badge ${v.efficacy.toLowerCase().replace(/[-\s]/g, '')}`}>
                          {v.efficacy}
                        </span>
                      </div>
                      <div className="v3-manufacturer mt-1 text-[0.6rem] text-slate-500">
                        <span className="v3-m-label font-bold uppercase tracking-tighter mr-1">MFG:</span> {v.manufacturer}
                      </div>
                      <div className="v3-item-metadata grid grid-cols-2 gap-x-4 gap-y-1 mb-2 opacity-80" style={{ fontSize: '10px' }}>
                        <div><span className="font-black text-slate-500 uppercase tracking-tighter mr-1">MFG:</span> <span className="text-white">{v.manufacturer}</span></div>
                        <div className="text-right"><span className="font-black text-slate-500 uppercase tracking-tighter mr-1">USAGE:</span> <span className="text-white">{v.recommendation.split(' (')[0]}</span></div>
                      </div>
                      
                      {v.strategicAdvantage && (
                        <div className="v3-advantage-box mt-2 p-2.5 rounded-lg border-l-2 border-cyan-500/50 bg-cyan-500/[0.03]">
                           <div className="flex items-center gap-1.5 mb-1.5">
                              <Zap size={10} className="text-cyan-400 fill-cyan-400/20" />
                              <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Key Advantage</span>
                           </div>
                           <p className="text-[11px] text-slate-300 leading-relaxed m-0 italic font-medium">
                             "{v.strategicAdvantage}"
                           </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
