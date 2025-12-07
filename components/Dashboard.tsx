import React, { useState, useEffect, useCallback } from 'react';
import { TopBar } from './TopBar';
import { HolographicGlobe } from './HolographicGlobe';
import { AgentSidebar } from './AgentSidebar';
import { AgentMetrics, AgentType, AgentStatus, InteractionPoint } from '../types';
import { Zap, Shield, AlertOctagon } from 'lucide-react';

const INITIAL_METRICS: AgentMetrics[] = [
  { id: AgentType.VOICE, status: AgentStatus.ONLINE, load: 78, metricLabel: 'Active Calls', metricValue: '340 calls' },
  { id: AgentType.HUNTER, status: AgentStatus.SCANNING, load: 45, metricLabel: 'Leads/min', metricValue: '20 leads/min' },
  { id: AgentType.SCRIBE, status: AgentStatus.WARMING_UP, load: 12, metricLabel: 'Deliverability', metricValue: '98.5%' },
  { id: AgentType.CLOSER, status: AgentStatus.CLOSING, load: 60, metricLabel: 'Pipeline', metricValue: '$2,400 active' },
];

export const Dashboard: React.FC = () => {
  const [revenue, setRevenue] = useState(12450);
  const [isKilled, setIsKilled] = useState(false);
  const [mode, setMode] = useState<'stealth' | 'blitz'>('stealth');
  const [interactions, setInteractions] = useState<InteractionPoint[]>([]);
  const [metrics, setMetrics] = useState(INITIAL_METRICS);

  // Simulate revenue ticks
  useEffect(() => {
    if (isKilled) return;
    
    const interval = setInterval(() => {
      // 30% chance to make a sale
      if (Math.random() > 0.7) {
        setRevenue(prev => prev + Math.floor(Math.random() * 200) + 50);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isKilled]);

  // Simulate global activity
  useEffect(() => {
    if (isKilled) {
      setInteractions([]);
      return;
    }

    const interval = setInterval(() => {
      const types = [AgentType.VOICE, AgentType.VOICE, AgentType.HUNTER, AgentType.SCRIBE, AgentType.CLOSER];
      const type = types[Math.floor(Math.random() * types.length)];
      
      const newPoint: InteractionPoint = {
        id: Math.random().toString(36),
        lat: (Math.random() * 100 - 40), 
        lng: (Math.random() * 360 - 180),
        type,
        timestamp: Date.now(),
        info: type === AgentType.VOICE ? `Call: +1 (555) ...` 
             : type === AgentType.CLOSER ? 'Negotiating Contract' 
             : 'Prospecting Data',
        value: type === AgentType.CLOSER ? `$${Math.floor(Math.random() * 5000)}` : undefined
      };

      setInteractions(prev => [...prev.slice(-30), newPoint]); 
    }, mode === 'blitz' ? 300 : 1200);

    return () => clearInterval(interval);
  }, [isKilled, mode]);

  const handleKill = useCallback(() => {
    setIsKilled(true);
    console.log("CRITICAL: KILL SWITCH ACTIVATED");
  }, []);

  return (
    <div className="flex flex-col h-full w-full relative overflow-hidden">
      
      {/* Background FX specific to Dashboard */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none z-0"></div>
      
      {/* Critical Overlay */}
      {isKilled && (
        <div className="absolute inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-astro-red/10 backdrop-blur-sm animate-pulse">
          <div className="bg-black/90 border border-astro-red p-8 rounded-lg text-center shadow-[0_0_50px_rgba(255,46,46,0.3)]">
             <AlertOctagon size={64} className="text-astro-red mx-auto mb-4" />
             <h2 className="text-3xl font-mono font-bold text-astro-red mb-2">PROTOCOL HALTED</h2>
             <p className="text-gray-400">All active agents are terminating connections safely.</p>
             <button 
               onClick={() => setIsKilled(false)} 
               className="mt-6 px-6 py-2 bg-astro-red text-black font-bold font-mono hover:bg-white pointer-events-auto transition-colors"
             >
               RESUME OPERATIONS
             </button>
          </div>
        </div>
      )}

      <TopBar revenue={revenue} isKilled={isKilled} onKill={handleKill} />

      <div className="flex flex-1 relative overflow-hidden">
        
        {/* Main Stage */}
        <div className="flex-1 relative flex flex-col">
          
          {/* Live Feed Overlay */}
          <div className="absolute top-4 left-4 z-10 space-y-2 pointer-events-none">
             {interactions.slice(-4).reverse().map(i => (
               <div key={i.id} className="text-xs font-mono flex items-center gap-2 bg-black/40 backdrop-blur-sm p-1 px-2 rounded border-l-2 border-astro-cyan animate-[scan_0.2s_ease-out]">
                 <span className="text-astro-cyan opacity-70">[{new Date(i.timestamp).toLocaleTimeString()}]</span>
                 <span className="text-white">{i.type}:</span>
                 <span className="text-gray-400 truncate max-w-[200px]">{i.info}</span>
               </div>
             ))}
          </div>

          <div className="flex-1">
             <HolographicGlobe interactions={interactions} />
          </div>

          {/* Bottom Controls */}
          <div className="h-16 border-t border-white/5 bg-astro-black/80 flex items-center justify-center gap-8 px-8 z-20">
             
             {/* Strategy Slider */}
             <div className="flex items-center gap-4">
                <span className={`text-xs font-mono font-bold transition-colors ${mode === 'stealth' ? 'text-astro-cyan' : 'text-gray-600'}`}>
                  STEALTH
                </span>
                
                <div 
                  className="w-16 h-8 bg-gray-900 rounded-full p-1 cursor-pointer border border-gray-700 relative"
                  onClick={() => !isKilled && setMode(m => m === 'stealth' ? 'blitz' : 'stealth')}
                >
                   <div 
                      className={`w-6 h-6 rounded-full shadow-lg transition-transform duration-300 transform flex items-center justify-center
                        ${mode === 'stealth' ? 'translate-x-0 bg-astro-cyan' : 'translate-x-8 bg-astro-green'}
                        ${isKilled ? 'grayscale' : ''}
                      `}
                   >
                     {mode === 'stealth' ? <Shield size={12} className="text-black" /> : <Zap size={12} className="text-black" />}
                   </div>
                </div>

                <span className={`text-xs font-mono font-bold transition-colors ${mode === 'blitz' ? 'text-astro-green' : 'text-gray-600'}`}>
                  BLITZ
                </span>
             </div>

             <div className="hidden md:block w-px h-8 bg-white/10 mx-4" />

             <div className="hidden md:flex items-center gap-2 text-xs text-gray-500 font-mono">
               <div className="w-2 h-2 rounded-full bg-astro-green animate-pulse"></div>
               SYSTEM OPTIMAL
             </div>

          </div>
        </div>

        {/* Sidebar */}
        <div className="hidden lg:block h-full relative">
           <AgentSidebar metrics={metrics} isKilled={isKilled} />
        </div>

      </div>
    </div>
  );
};