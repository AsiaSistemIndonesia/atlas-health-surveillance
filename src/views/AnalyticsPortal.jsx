import React, { useMemo } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement, 
  ArcElement, 
  Title, 
  Tooltip, 
  Legend, 
  RadialLinearScale,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2';
import { 
  Activity, ShieldAlert, Target, ShieldCheck, BrainCircuit, 
  BarChart3, Layers, Zap, Globe, AlertTriangle, 
  TrendingUp, Map as MapIcon, Dna, ClipboardList, ArrowUpRight, Flame
} from 'lucide-react';
import { 
  DISEASE_OUTBREAKS, TREND_DATA, REGIONAL_STATS, 
  GLOBAL_RISK_INDEX, EMERGING_DISEASES, SOURCE_HEALTH, 
  WEEKLY_TREND, ACTIVE_ALERTS, WHO_REGIONS
} from '../data/constants';

// Register ChartJS Components
ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, 
  BarElement, ArcElement, RadialLinearScale, Filler, 
  Title, Tooltip, Legend
);

const AnalyticsPortal = () => {
  const stats = useMemo(() => {
    const diseaseList = [...new Set(DISEASE_OUTBREAKS.map(d => d.disease.split(' (')[0]))];
    const countryList = [...new Set(DISEASE_OUTBREAKS.map(d => d.country))];
    const totalCases = DISEASE_OUTBREAKS.reduce((sum, d) => sum + (d.cases || 0), 0);
    const weeklyCases = WEEKLY_TREND.reduce((sum, w) => sum + w.cases, 0);
    
    return {
      activeDiseases: diseaseList.length,
      outbreaks: DISEASE_OUTBREAKS.length,
      countries: countryList.length,
      totalCases: (totalCases / 1000000).toFixed(2) + 'M',
      weeklyNew: (weeklyCases / 5).toFixed(1) + 'K',
      alerts: ACTIVE_ALERTS.length,
      riskIndex: GLOBAL_RISK_INDEX.score,
      regions: Object.keys(WHO_REGIONS).length
    };
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 9, weight: '700' }, boxWidth: 8, padding: 10 } },
    },
    scales: {
      y: { grid: { color: 'rgba(255, 255, 255, 0.03)' }, ticks: { color: '#64748b', font: { size: 8 } } },
      x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 8 } } }
    }
  };

  const trendData = useMemo(() => ({
    labels: TREND_DATA?.labels || [],
    datasets: Object.entries(TREND_DATA?.datasets || {}).slice(0, 4).map(([name, data], idx) => ({
      label: name,
      data: data,
      borderColor: ['#3b82f6', '#f59e0b', '#ef4444', '#10b981'][idx % 4],
      backgroundColor: 'transparent',
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2,
    })),
  }), []);

  return (
    <div className="analytics-portal-container pb-20 px-8 pt-10">
      {/* 🛡️ TOP HEADER */}
      <header className="mb-10 flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="badge-glass text-cyan-400">ATLAS_CENTRAL_INTELLIGENCE</span>
            <span className="bg-white-5 text-slate-500 px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> SYSTEM_LIVE
            </span>
          </div>
          <h1 className="text-5xl font-black text-white tracking-tighter mb-2">Analytics Matrix</h1>
          <p className="text-slate-500 text-sm font-bold">Predictive epidemiological engine & global threat synthesis portal.</p>
        </div>
        <button className="button-premium">
           <ClipboardList size={14} className="text-cyan-400 mr-2" /> Export Strategic Brief
        </button>
      </header>

      {/* 📊 EXECUTIVE KPI SECTION */}
      <div className="grid grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Active Threats', val: stats.activeDiseases, icon: Activity, color: 'text-cyan-400' },
          { label: 'Active Outbreaks', val: stats.outbreaks, icon: Flame, color: 'text-red-400' },
          { label: 'Risk Index', val: stats.riskIndex + '%', icon: Target, color: 'text-purple-400' },
          { label: 'Monitored Regions', val: stats.regions, icon: Globe, color: 'text-blue-400' }
        ].map((kpi, i) => (
          <div key={i} className="kpi-card-v3 p-6 flex flex-col justify-between">
             <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-white-5"><kpi.icon size={20} className={kpi.color} /></div>
                <ArrowUpRight size={14} className="text-slate-700" />
             </div>
             <div className="mt-6">
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest block mb-1">{kpi.label}</span>
                <span className="text-3xl font-black text-white">{kpi.val}</span>
             </div>
          </div>
        ))}
      </div>

      <div className="portal-grid-main">
        {/* ⬅️ LEFT COLUMN: Strategic Analytics */}
        <div className="portal-column-left">
          
          <div className="intel-card-premium p-8">
             <div className="flex-row justify-between items-center mb-8">
                <h3 className="card-title-premium text-blue-400">
                   <TrendingUp size={18} /> Disease Trajectory
                </h3>
                <span className="badge-glass">PREDICTIVE_ACTIVE</span>
             </div>
             <div className="chart-wrapper-large">
                <Line data={trendData} options={chartOptions} />
             </div>
          </div>

          <div className="portal-grid-half">
             {/* 🌍 REGIONAL ANALYTICS */}
             <div className="intel-card-premium p-6">
                <h3 className="card-title-premium text-cyan-400 mb-6">
                  <BarChart3 size={16} /> Regional Distribution
                </h3>
                <div className="chart-wrapper-small">
                  <Bar 
                    data={{
                      labels: ['AFRO', 'AMRO', 'SEARO', 'EURO'],
                      datasets: [{
                        label: 'Total Cases (Millions)',
                        data: [42, 125, 89, 32],
                        backgroundColor: 'rgba(34, 211, 238, 0.4)',
                        borderColor: '#22d3ee',
                        borderWidth: 1,
                        borderRadius: 6
                      }]
                    }} 
                    options={{
                       ...chartOptions,
                       plugins: { 
                          legend: { display: true, labels: { color: '#94a3b8', font: { size: 10, weight: '800' } } }
                       }
                    }} 
                  />
                </div>
             </div>

             {/* 🦠 THREAT CATEGORY ANALYSIS */}
             <div className="intel-card-premium p-6">
                <h3 className="card-title-premium text-purple-400 mb-6">
                   <Dna size={16} /> Threat Category
                </h3>
                <div className="flex-row items-center gap-4 h-[180px]">
                   <div className="flex-1 h-full">
                      <Doughnut 
                         data={{ 
                            labels: ['Viral', 'Bacterial', 'Zoonotic'], 
                            datasets: [{ 
                               data: [45, 30, 25], 
                               backgroundColor: ['#22d3ee', '#a78bfa', '#fb923c'], 
                               borderWidth: 0, 
                               cutout: '75%' 
                            }]
                         }} 
                         options={{ 
                            plugins: { legend: { display: false } }, 
                            maintainAspectRatio: false 
                         }} 
                      />
                   </div>
                   <div className="flex-stack gap-3">
                      {[
                        { label: 'Viral', val: '45%', color: 'bg-cyan-400' },
                        { label: 'Bact', val: '30%', color: 'bg-purple-400' },
                        { label: 'Zoo', val: '25%', color: 'bg-orange-500' }
                      ].map((item, i) => (
                        <div key={i} className="flex-stack">
                           <div className="flex-row items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${item.color}`} />
                              <span className="text-[10px] font-black text-white">{item.val}</span>
                           </div>
                           <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{item.label}</span>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
          </div>

          <div className="intel-card-premium p-8 relative overflow-hidden">
             <div className="bg-glow-purple" />
             <div className="flex-row justify-between items-center mb-6">
                <div className="flex-stack">
                   <h3 className="card-title-premium text-purple-400">
                      <MapIcon size={18} /> Strategic Risk Heatmap
                   </h3>
                   <span className="card-subtitle-premium">Live satellite-coordinated pathogen scan</span>
                </div>
                <span className="badge-alarm animate-pulse">SCANNING_ACTIVE</span>
             </div>
             
             <div className="flex-row gap-8 items-center h-[280px]">
                {/* 🗺️ MOCKED TACTICAL MAP */}
                <div className="flex-1 h-full bg-white-5 rounded-2xl border border-white-10 relative overflow-hidden p-4">
                   <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle, #22d3ee 1px, transparent 1px) 0 0 / 20px 20px' }} />
                   
                   {/* Pulsating Hotspots */}
                   {[
                     { t: '15%', l: '25%', c: 'bg-red-500', s: 'w-4 h-4', p: 'Central Africa' },
                     { t: '45%', l: '18%', c: 'bg-orange-500', s: 'w-3 h-3', p: 'Amazon Basin' },
                     { t: '35%', l: '65%', c: 'bg-red-500', s: 'w-5 h-5', p: 'SEARO Axis' },
                     { t: '20%', l: '80%', c: 'bg-purple-500', s: 'w-2 h-2', p: 'WPRO Zone' },
                     { t: '60%', l: '45%', c: 'bg-blue-500', s: 'w-3 h-3', p: 'EURO Node' }
                   ].map((dot, i) => (
                     <div key={i} className="absolute" style={{ top: dot.t, left: dot.l }}>
                        <div className={`${dot.s} ${dot.c} rounded-full animate-pulse blur-[1px]`} />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-white-10 animate-ping opacity-20" />
                     </div>
                   ))}

                   <div className="absolute bottom-4 left-4">
                      <div className="flex-row items-center gap-4">
                         <div className="flex-stack">
                            <span className="text-[8px] font-black text-slate-600 uppercase">LAT_REF</span>
                            <span className="text-[10px] font-mono text-cyan-400">34.90N</span>
                         </div>
                         <div className="flex-stack">
                            <span className="text-[8px] font-black text-slate-600 uppercase">LNG_REF</span>
                            <span className="text-[10px] font-mono text-cyan-400">102.3E</span>
                         </div>
                      </div>
                   </div>
                   <div className="absolute top-4 right-4 text-[9px] font-mono text-slate-600 uppercase tracking-tighter">
                      GRID_COORD_REF: ALPHA_SURV_7
                   </div>
                </div>

                {/* 📋 TOP HOTSPOT LIST */}
                <div className="w-[180px] flex-stack gap-4">
                   <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Target Zones</span>
                   {[
                     { name: 'Zone SEARO', risk: 'Critical', color: 'text-red-500' },
                     { name: 'AFRO Axis', risk: 'Severe', color: 'text-orange-400' },
                     { name: 'AMRO Node', risk: 'High', color: 'text-orange-300' }
                   ].map((zone, i) => (
                     <div key={i} className="flex-stack p-3 rounded-lg bg-white-5 border-l-2 border-white-10">
                        <span className="text-[11px] font-black text-white">{zone.name}</span>
                        <span className={`text-[9px] font-black uppercase ${zone.color}`}>{zone.risk}</span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>

        {/* ➡️ RIGHT COLUMN: Alert & Infrastructure */}
        <div className="portal-column-right">
          
          <div className="intel-card-premium p-6">
             <h3 className="card-title-premium text-orange-400 mb-6"><AlertTriangle size={18} /> Anomaly alerts</h3>
             <div className="flex-stack gap-4">
                {[
                  { loc: 'Kinshasa, DRC', event: 'Spike in fever clusters', status: 'High' },
                  { loc: 'Kerala, IN', event: 'Symptom pattern shift', status: 'Critical' },
                  { loc: 'Manaus, BR', event: 'Genomic divergence noted', status: 'Mod' }
                ].map((a, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white-5 border border-white-10 flex justify-between items-center">
                     <div className="flex-stack"><span className="text-white text-xs font-black">{a.loc}</span><span className="text-[10px] text-slate-500 font-bold">{a.event}</span></div>
                     <span className={`text-[9px] font-black px-2 py-1 rounded ${a.status === 'Critical' ? 'bg-red-500 text-white' : 'bg-orange-500/20 text-orange-400'}`}>{a.status}</span>
                  </div>
                ))}
             </div>
          </div>

          <div className="intel-card-premium border-red p-6">
             <h3 className="card-title-premium text-red-500 mb-6"><Zap size={18} /> Pathogen Monitoring</h3>
             <div className="pathogen-list">
                {EMERGING_DISEASES.map((d, i) => (
                   <div key={i} className="pathogen-item">
                      <div className="flex justify-between mb-2">
                         <span className="text-white text-xs font-black">{d.name}</span>
                         <span className="text-[10px] font-black text-red-500">{d.risk}</span>
                      </div>
                      <div className="h-1 w-full bg-white-5 rounded-full overflow-hidden"><div className="h-full bg-red-500" style={{width: '80%'}} /></div>
                   </div>
                ))}
             </div>
          </div>

          <div className="intel-card-premium p-6">
             <h3 className="card-title-premium text-slate-300 mb-6"><Target size={16} /> Global Risk Index</h3>
             <div className="chart-wrapper-small">
                <Radar 
                    data={{ 
                        labels: ['Surveillance Gap', 'Virulence', 'Travel Flow', 'Escape Risk'], 
                        datasets: [{ 
                            data: [42, 68, 85, 15], 
                            backgroundColor: 'rgba(34, 211, 238, 0.3)', 
                            borderColor: '#22d3ee',
                            borderWidth: 2,
                            pointBackgroundColor: '#22d3ee'
                        }]
                    }} 
                    options={{ 
                        plugins: { legend: { display: false } }, 
                        scales: { 
                            r: { 
                                angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                                pointLabels: { color: '#94a3b8', font: { size: 10, weight: '700' } },
                                ticks: { display: false, stepSize: 20 },
                                min: 0,
                                max: 100
                            } 
                        },
                        maintainAspectRatio: false
                    }} 
                />
             </div>
             <div className="flex-row justify-between items-center mt-6 p-4 rounded-xl bg-white-5">
                <div className="flex-stack">
                   <span className="text-[10px] font-black text-slate-600 uppercase">Critical Factor</span>
                   <span className="text-sm font-black text-white">Travel Flow (85%)</span>
                </div>
                <div className="badge-alarm">ALERT_HIGH</div>
             </div>
          </div>

          <div className="source-monitor-grid">
             {SOURCE_HEALTH.slice(0, 4).map((s, i) => (
                <div key={i} className="source-mini-card">
                   <span className="src-name">{s.source}</span>
                   <div className="flex-row justify-between items-center"><span className="src-latency">{s.latency}</span><div className="status-dot-green" /></div>
                </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPortal;
