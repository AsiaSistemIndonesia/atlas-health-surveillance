import React, { useState, useMemo, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.heat';
import 'leaflet/dist/leaflet.css';
import { DISEASE_OUTBREAKS, DISEASE_CATEGORIES, SEVERITY_LEVELS, WHO_REGIONS, ACTIVE_ALERTS, HOTSPOT_REGIONS, VACCINE_DATA } from '../data/constants';
import { Search, Filter, AlertTriangle, Info, Map as MapIcon, Layers, Maximize2, Zap, ShieldAlert, ShieldCheck, Activity, Globe, Thermometer, TrendingUp, TrendingDown } from 'lucide-react';

// Heatmap Layer Component using leaflet.heat
const HeatmapLayer = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !points.length) return;

    const heatLayer = L.heatLayer(points, {
      radius: 25,
      blur: 15,
      maxZoom: 17,
      gradient: {
        0.4: '#3b82f6', // Blue
        0.6: '#eab308', // Yellow
        0.8: '#f97316', // Orange
        1.0: '#ef4444'  // Red
      }
    }).addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, points]);

  return null;
};

const CommandCenter = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSeverity, setActiveSeverity] = useState('all');
  const [activeRegion, setActiveRegion] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapMode, setMapMode] = useState('markers'); // 'markers' or 'heatmap'
  const [showHotspots, setShowHotspots] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredData = useMemo(() => {
    return DISEASE_OUTBREAKS.filter(d => {
      if (activeCategory !== 'all' && d.category !== activeCategory) return false;
      if (activeSeverity !== 'all' && d.severity !== activeSeverity) return false;
      if (activeRegion !== 'all' && d.region !== activeRegion) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return d.disease.toLowerCase().includes(q) || d.country.toLowerCase().includes(q);
      }
      return true;
    });
  }, [activeCategory, activeSeverity, activeRegion, searchQuery]);

  const heatmapPoints = useMemo(() => {
    return filteredData.map(d => [
      d.lat, 
      d.lng, 
      d.severity === 'critical' ? 1.0 : d.severity === 'high' ? 0.7 : 0.4
    ]);
  }, [filteredData]);

  const globalStats = useMemo(() => {
    const totalCases = filteredData.reduce((sum, d) => sum + d.cases, 0);
    const criticalCount = filteredData.filter(d => d.severity === 'critical').length;
    const highThreatCount = filteredData.filter(d => d.severity === 'high').length;
    return { totalCases, criticalCount, highThreatCount };
  }, [filteredData]);

  return (
    <div className="command-center-layout">
      {/* Sidebar Left: Filters & Intelligence */}
      <aside className="sidebar sidebar-left glass-panel rounded-none border-y-0 border-l-0">
        <div className="sidebar-section">
          <div className="flex-row justify-between mb-4">
            <h3 className="sidebar-title m-0">Situational Overview</h3>
            <span className="live-status-pulse"></span>
          </div>
          <div className="stats-mini-grid">
            <div className="stat-pill border-glow-blue">
              <span className="label">Live Nodes</span>
              <span className="value">{filteredData.length}</span>
            </div>
            <div className="stat-pill border-glow-red">
              <span className="label">High Threat</span>
              <span className="value text-red">{globalStats.criticalCount + globalStats.highThreatCount}</span>
            </div>
          </div>
          <div className="total-load-display">
            <div className="load-info">
              <span className="label">Aggregated Case Load</span>
              <span className="value">{globalStats.totalCases.toLocaleString()}</span>
            </div>
            <Activity size={24} className="text-blue opacity-50" />
          </div>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-title">Analytics Layers</h3>
          <div className="intelligence-toggles">
            <div className={`intel-pill ${showHotspots ? 'active' : ''}`} onClick={() => setShowHotspots(!showHotspots)}>
              <Zap size={14} />
              <span>Hotspot Clusters</span>
              <div className="toggle-switch"></div>
            </div>
            <div className={`intel-pill ${mapMode === 'heatmap' ? 'active' : ''}`} onClick={() => setMapMode(mapMode === 'heatmap' ? 'markers' : 'heatmap')}>
              <Layers size={14} />
              <span>Heatmap Density</span>
              <div className="toggle-switch"></div>
            </div>
          </div>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-title">Global Filter</h3>
          <div className="collapsible-filters">
            <div className="filter-sub-section">
              <span className="filter-label">Category</span>
              <div className="chip-group">
                <button className={`chip ${activeCategory === 'all' ? 'active' : ''}`} onClick={() => setActiveCategory('all')}>All</button>
                {Object.values(DISEASE_CATEGORIES).map(cat => (
                  <button 
                    key={cat.id} 
                    className={`chip ${activeCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {cat.icon}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-sub-section mt-4">
              <span className="filter-label">Severity</span>
              <div className="severity-bar">
                {Object.values(SEVERITY_LEVELS).map(sev => (
                  <div 
                    key={sev.id}
                    className={`sev-segment ${activeSeverity === sev.id ? 'active' : ''}`}
                    style={{ background: sev.color }}
                    onClick={() => setActiveSeverity(activeSeverity === sev.id ? 'all' : sev.id)}
                    title={sev.label}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="sidebar-section mt-auto">
          <div className="source-verification">
            <div className="flex items-center gap-2">
              <ShieldAlert size={14} className="text-green" />
              <span>WHO-SEARO Verified</span>
            </div>
            <Info 
              size={12} 
              className="text-muted cursor-help" 
              title="Verified by World Health Organization (WHO) - South-East Asia Regional Office. Ensures highest data integrity standards." 
            />
          </div>
        </div>
      </aside>

      {/* Main Map Area */}
      <div className="map-main-area">
        <div className="map-toolbar glass-panel rounded-none border-x-0 border-t-0 px-6">
          <div className="flex-row gap-6">
            <div className="intel-search">
              <Search size={16} className="text-muted" />
              <input 
                type="text" 
                placeholder="Query pathogen or region..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="toolbar-divider"></div>
            <div className="map-view-switcher">
              <button className={mapMode === 'markers' ? 'active' : ''} onClick={() => setMapMode('markers')}>
                <MapIcon size={14} /> Points
              </button>
              <button className={mapMode === 'heatmap' ? 'active' : ''} onClick={() => setMapMode('heatmap')}>
                <Layers size={14} /> Global Heatmap
              </button>
            </div>
          </div>
          <div className="flex-row gap-4">
            <div className="timestamp-badge">
              <Globe size={12} />
              <span>AUTO-SYNC: 5M</span>
            </div>
          </div>
        </div>

        <div className="map-wrapper" style={{ minHeight: '400px' }}>
          <MapContainer 
            center={[20, 0]} 
            zoom={2.5} 
            zoomControl={false}
            className="leaflet-map-container"
            style={{ width: '100%', height: '100%' }}
          >
            <TileLayer
              attribution='&copy; CARTO'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            
            {mapMode === 'heatmap' && <HeatmapLayer points={heatmapPoints} />}

            {mapMode === 'markers' && filteredData.map(d => (
              <CircleMarker
                key={d.id}
                center={[d.lat, d.lng]}
                radius={d.severity === 'critical' ? 10 : d.severity === 'high' ? 7 : 5}
                pathOptions={{
                  fillColor: SEVERITY_LEVELS[d.severity.toUpperCase()]?.color || '#3b82f6',
                  color: SEVERITY_LEVELS[d.severity.toUpperCase()]?.color || '#3b82f6',
                  weight: 1,
                  fillOpacity: 0.7
                }}
              >
                <Popup>
                  <div className="pathogen-popup">
                    <div className="p-header">
                      <h4 className="p-title">{d.disease}</h4>
                      <span className={`p-badge ${d.severity}`}>{d.severity}</span>
                    </div>
                    <div className="p-body">
                      <div className="p-row flex-row justify-between">
                        <div className="flex items-center gap-2">
                          <Globe size={12} className="text-muted" />
                          <span className="text-xs font-bold uppercase tracking-wider">{d.country}</span>
                        </div>
                        <div className="trend-badge-mini">
                          {d.trend === 'increasing' ? <TrendingUp size={10} className="text-red" /> : <TrendingDown size={10} className="text-green" />}
                          <span className={d.trend === 'increasing' ? 'text-red' : 'text-green'}>{d.trend.toUpperCase()}</span>
                        </div>
                      </div>
                      
                      <div className="p-grid mt-3">
                        <div className="p-box">
                          <span className="p-label">CUMULATIVE</span>
                          <span className="p-value">{d.cases.toLocaleString()}</span>
                        </div>
                        <div className="p-box">
                          <span className="p-label">RECOVERED</span>
                          <span className="p-value text-green">{d.recovered.toLocaleString()}</span>
                        </div>
                        <div className="p-box">
                          <span className="p-label text-red">MORTALITY</span>
                          <span className="p-sub-label text-red/60 uppercase text-[8px] font-bold">Total Deaths</span>
                          <span className="p-value text-red">{d.deaths.toLocaleString()}</span>
                        </div>
                        <div className="p-box">
                          <span className="p-label text-orange">CFR %</span>
                          <span className="p-sub-label text-orange/60 uppercase text-[8px] font-bold">Case Fatality Rate</span>
                          <span className="p-value text-orange">{((d.deaths / d.cases) * 100).toFixed(2)}%</span>
                        </div>
                      </div>

                      <div className="p-footer mt-3 grid grid-cols-1 gap-2 border-t border-white/5 pt-3">
                        <div className="flex-row justify-between items-center">
                          <div className="flex-col">
                            <span className="text-[10px] font-bold text-white/50 block">EST_TREND</span>
                            <span className="text-[8px] text-white/30 uppercase font-bold">Estimated forecasting for next 14D</span>
                          </div>
                          <span className="text-sm font-mono font-bold text-white tracking-widest">{d.prediction.toLocaleString()}</span>
                        </div>
                        
                        <div className="flex-row justify-between items-center bg-white/5 p-2 rounded border border-white/5">
                          <div className="flex-col">
                            <span className="text-[10px] font-bold text-cyan">SRC: {d.source}</span>
                            <span className="text-[8px] text-cyan/40 uppercase font-bold">Verified Intelligence Source</span>
                          </div>
                          <ShieldAlert size={12} className="text-cyan opacity-50" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}

            {showHotspots && HOTSPOT_REGIONS.map(h => (
              <Circle
                key={h.id}
                center={h.coordinates}
                radius={h.radius}
                pathOptions={{
                  fillColor: h.level === 'Critical' ? '#ef4444' : '#f97316',
                  color: h.level === 'Critical' ? '#ef4444' : '#f97316',
                  weight: 1,
                  fillOpacity: 0.05,
                  dashArray: '10, 10'
                }}
              />
            ))}
          </MapContainer>
          
          <div className="map-legend glass-panel">
            <div className="legend-item"><div className="dot critical"></div> Critical</div>
            <div className="legend-item"><div className="dot high"></div> High</div>
            <div className="legend-item"><div className="dot moderate"></div> Moderate</div>
          </div>
        </div>
      </div>

      <aside className="command-sidebar sidebar-right">
        <div className="sidebar-fixed-header">
          <h3 className="sidebar-title flex-row justify-between m-0">
            Intelligence Stream
            <Activity size={14} className="text-cyan animate-pulse" />
          </h3>
        </div>
        
        <div className="sidebar-scroll-content">
          <div className="intel-stream">
            {filteredData.map(d => {
              const category = Object.values(DISEASE_CATEGORIES).find(c => c.id === d.category);
              const isSelected = selectedEvent?.id === d.id;
              
              return (
                <div 
                  key={d.id} 
                  className={`intel-card ${d.severity} ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedEvent(isSelected ? null : d)}
                >
                  <div className="card-header">
                    <div className="card-pathogen-info">
                      <div className="card-icon-wrapper">
                        {category?.icon}
                      </div>
                      <span className="card-disease-title">{d.disease}</span>
                    </div>
                  </div>
                  
                  <div className="card-telemetry">
                    <div className="location-tag">
                      <span className="loc-name">{d.country}</span>
                      <span className="loc-region">{WHO_REGIONS[d.region]}</span>
                    </div>
                    <div className="case-data">
                      <span className="case-label">Verified Load</span>
                      <span className="case-count-value">{d.cases.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="card-footer-brief">
                    <div className="intel-status">
                      <ShieldCheck size={10} />
                      ANALYSIS READY
                    </div>
                    <div className="date-stamp">{d.date}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Selected Event Detail Overlay (Mobile/Focus View) */}
      {selectedEvent && (
        <div className="intel-focus-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="focus-modal glass-panel" onClick={e => e.stopPropagation()}>
            <div className="focus-header">
              <div className="header-labels">
                <span className="focus-id">INTEL_REF: #{selectedEvent.id.toString().padStart(4, '0')}</span>
                <h2 className="focus-title text-glow">{selectedEvent.disease}</h2>
              </div>
              <button className="close-btn" onClick={() => setSelectedEvent(null)}>&times;</button>
            </div>
            <div className="focus-content">
              <div className="focus-stat-row">
                <div className="f-stat"><span className="f-label">LOCATION</span><span className="f-value">{selectedEvent.country}</span></div>
                <div className="f-stat"><span className="f-label">CASES</span><span className="f-value">{selectedEvent.cases.toLocaleString()}</span></div>
                <div className="f-stat"><span className="f-label">FATALITY</span><span className="f-value text-red">{selectedEvent.deaths.toLocaleString()}</span></div>
              </div>
              <div className="focus-intelligence">
                <h3>Regional Intelligence Assessment</h3>
                <p>{selectedEvent.summary}</p>
                
                {selectedEvent.vaccines && selectedEvent.vaccines.length > 0 && (
                  <div className="vaccine-repository mt-6">
                    <h3 className="text-cyan flex items-center gap-2">
                       Vaccine Intelligence Repository
                    </h3>
                    <div className="vaccine-grid mt-4">
                      {VACCINE_DATA[selectedEvent.disease.split(' (')[0]]?.map((v, i) => (
                          <div key={i} className="vaccine-card glass-panel p-3.5 border-l-2 border-white/5 hover:border-cyan-500/30 transition-all">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex flex-col">
                                <span className="font-black text-white tracking-tight text-[13px]">{v.name}</span>
                                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{v.type}</span>
                              </div>
                              <span className="px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/20 rounded text-cyan-400 font-bold uppercase tracking-widest text-[8px]">EFFICACY: {v.efficacy || 'HIGH'}</span>
                            </div>
                            
                            <div className="mt-3 p-3 rounded-lg border-l-2 border-cyan-500/40 bg-cyan-500/[0.03]">
                               <div className="flex items-center gap-2 mb-1.5">
                                  <Zap size={10} className="text-cyan-400 fill-cyan-400/20" />
                                  <span className="text-[9px] font-black text-cyan-400 uppercase tracking-[0.2em]">Decision Support Index</span>
                               </div>
                               <p className="text-[12px] text-white/90 leading-relaxed m-0 italic font-medium">
                                  "{VACCINE_DATA[selectedEvent.disease.split(' (')[0]]?.find(baseV => baseV.name.includes(v.name.split(' (')[0]))?.strategicAdvantage || v.info}"
                               </p>
                            </div>
                          </div>

                      ))}
                    </div>
                    <div className="tech-brief mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
                      <span className="text-[0.65rem] font-bold text-muted uppercase tracking-widest block mb-2">Comparative Technology Brief</span>
                      <p className="text-[0.7rem] leading-relaxed text-secondary italic">
                        mRNA vaccines (Pfizer/Moderna) teach cells to make proteins; Viral Vector (AZ) uses modified viruses to deliver instructions; Inactivated (Sinovac) uses traditional killed-virus methods. Choice of platform depends on local cold-chain logistics and population immunity profiles.
                      </p>
                    </div>
                  </div>
                )}

                <div className="clinical-alert-box mt-6">
                  <ShieldAlert size={20} />
                  <div>
                    <h4>Clinical Directive</h4>
                    <p>{selectedEvent.recommendation}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommandCenter;
