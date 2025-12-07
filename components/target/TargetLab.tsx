import React, { useState } from 'react';
import { MarketScope } from './MarketScope';
import { FilterDeck } from './FilterDeck';
import { ProspectList } from './ProspectList';
import { SafetyShield } from './SafetyShield';
import { AnimatedNumber } from '../AnimatedNumber';
import { Radar, Crosshair } from 'lucide-react';

export const TargetLab: React.FC = () => {
  const [totalProspects, setTotalProspects] = useState(3420);
  const [isShieldOpen, setIsShieldOpen] = useState(false);

  // Function to simulate filtering reducing the count
  const handleFilterChange = () => {
    // Simulate a calculation delay then reduction
    const randomReduction = Math.floor(Math.random() * 200);
    setTotalProspects(prev => Math.max(100, prev - randomReduction));
  };

  return (
    <div className="flex flex-col h-full w-full bg-astro-black relative overflow-hidden">
      
      {/* Background Sonar Effect */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-astro-cyan/5 rounded-full animate-[ping_4s_linear_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-astro-cyan/10 rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
      </div>

      {/* 1. Top Section: Market Scope (25% Height) */}
      <div className="h-[25%] min-h-[180px] border-b border-white/5 bg-black/40 backdrop-blur-sm relative z-10">
        <MarketScope currentCount={totalProspects} />
      </div>

      {/* Main Content: Split Layout */}
      <div className="flex flex-1 overflow-hidden relative z-10">
        
        {/* 2. Left Panel: Filter Deck */}
        <div className="w-[320px] border-r border-white/5 bg-astro-dark/50 overflow-y-auto custom-scrollbar">
          <FilterDeck onFilterChange={handleFilterChange} />
        </div>

        {/* 3. Center Stage: Live Preview */}
        <div className="flex-1 bg-black/20 overflow-y-auto custom-scrollbar p-6 pb-32 relative">
          <ProspectList />
        </div>

      </div>

      {/* 4. Bottom Overlay: Safety Shield */}
      <div className={`absolute bottom-0 left-0 right-0 z-30 transition-all duration-300 ease-out ${isShieldOpen ? 'h-[300px]' : 'h-10'}`}>
         <SafetyShield isOpen={isShieldOpen} onToggle={() => setIsShieldOpen(!isShieldOpen)} />
      </div>

      {/* 5. Floating Action Button (FAB) */}
      <div className="absolute bottom-8 right-8 z-40 flex flex-col items-end gap-3 pointer-events-none">
        
        {/* Dynamic Counter */}
        <div className="bg-black/80 backdrop-blur border border-astro-green/30 px-4 py-2 rounded-lg shadow-lg pointer-events-auto flex flex-col items-end">
           <span className="text-[10px] text-gray-500 font-mono uppercase">Target Verified</span>
           <div className="text-3xl font-mono font-bold text-astro-green tracking-tighter flex items-center gap-2">
             <Crosshair size={24} className="animate-pulse" />
             <AnimatedNumber value={totalProspects} />
           </div>
        </div>

        {/* Main Button */}
        <button 
           onClick={() => alert("Target Locked! Agents dispatched.")}
           className="bg-astro-green hover:bg-emerald-400 text-black font-bold font-mono py-4 px-8 rounded shadow-[0_0_30px_rgba(0,255,148,0.4)] hover:shadow-[0_0_50px_rgba(0,255,148,0.6)] transition-all transform hover:scale-105 pointer-events-auto flex items-center gap-2"
        >
          <Radar size={20} className={totalProspects > 0 ? "animate-spin" : ""} style={{ animationDuration: '3s' }} />
          LOCK TARGET & SYNC 🎯
        </button>
      </div>

    </div>
  );
};