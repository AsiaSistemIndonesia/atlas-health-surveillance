import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './views/LandingPage';
import CommandCenter from './views/CommandCenter';
import AnalyticsPortal from './views/AnalyticsPortal';
import Footer from './components/Footer';
import { DISEASE_OUTBREAKS } from './data/constants';

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for that premium feel
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0e1a] flex flex-col items-center justify-center text-white">
        <div className="relative w-24 h-24 mb-6">
          <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-2xl">🦠</div>
        </div>
        <h2 className="text-xl font-bold tracking-wider animate-pulse">Initializing Health Intelligence...</h2>
        <p className="mt-2 text-slate-500 text-sm">Syncing global surveillance streams</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-slate-200 flex flex-col font-sans">
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <Navbar activeView={currentView} onViewChange={setCurrentView} />

      <main className="flex-1 relative">
        {currentView === 'landing' && <LandingPage />}
        {currentView === 'map' && <CommandCenter />}
        {currentView === 'analytics' && <AnalyticsPortal />}
      </main>

      <Footer outbreaks={DISEASE_OUTBREAKS} />
    </div>
  );
}

export default App;
