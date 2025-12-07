import React, { useState } from 'react';
import { Building2, Search, Code2, LineChart, Briefcase, Zap, MapPin } from 'lucide-react';

interface FilterDeckProps {
  onFilterChange: () => void;
}

export const FilterDeck: React.FC<FilterDeckProps> = ({ onFilterChange }) => {
  const [techInput, setTechInput] = useState('');
  const [showTechAI, setShowTechAI] = useState(false);

  const handleTechChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTechInput(e.target.value);
    if (e.target.value.toLowerCase().includes('salesforce') && !showTechAI) {
      setShowTechAI(true);
    }
    if (e.target.value === '') setShowTechAI(false);
    onFilterChange();
  };

  return (
    <div className="p-4 space-y-8">
      
      {/* Header */}
      <h2 className="text-xs font-bold text-white font-mono uppercase tracking-widest flex items-center gap-2 pb-4 border-b border-white/5">
        <Search size={14} className="text-astro-cyan" /> Filter Deck
      </h2>

      {/* Layer 1: Firmographics */}
      <div className="space-y-4">
         <div className="flex items-center gap-2 text-astro-cyan text-sm font-bold">
            <Building2 size={16} /> LAYER 1: FIRMOGRAPHICS
         </div>
         
         <div className="space-y-3">
            <div className="space-y-1">
               <label className="text-[10px] uppercase text-gray-500 font-mono">Industry</label>
               <select className="w-full bg-white/5 border border-white/10 rounded text-sm text-gray-300 p-2 focus:border-astro-cyan outline-none" onChange={onFilterChange}>
                  <option>Select Industry...</option>
                  <option>SaaS & Software</option>
                  <option>Logistics & Supply Chain</option>
                  <option>Fintech</option>
               </select>
            </div>

            <div className="space-y-1">
               <label className="text-[10px] uppercase text-gray-500 font-mono">Employee Count</label>
               <div className="flex items-center gap-2">
                 <input type="range" className="flex-1 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-astro-cyan" onChange={onFilterChange} />
                 <span className="text-xs font-mono text-white">50-1k</span>
               </div>
            </div>

            <div className="space-y-1">
               <label className="text-[10px] uppercase text-gray-500 font-mono">Location</label>
               <div className="relative">
                  <MapPin size={12} className="absolute left-2 top-2.5 text-gray-500" />
                  <input type="text" placeholder="e.g. EMEA, NAFTA" className="w-full bg-white/5 border border-white/10 rounded text-sm text-gray-300 pl-7 p-2 focus:border-astro-cyan outline-none" onChange={onFilterChange} />
               </div>
            </div>
         </div>
      </div>

      {/* Layer 2: Technographics */}
      <div className="space-y-4">
         <div className="flex items-center gap-2 text-purple-400 text-sm font-bold">
            <Code2 size={16} /> LAYER 2: TECHNOGRAPHICS
         </div>
         
         <div className="space-y-1 relative">
            <label className="text-[10px] uppercase text-gray-500 font-mono">Tech Stack</label>
            <input 
              type="text" 
              value={techInput}
              onChange={handleTechChange}
              placeholder="e.g. Salesforce, HubSpot" 
              className="w-full bg-white/5 border border-white/10 rounded text-sm text-gray-300 p-2 focus:border-purple-400 outline-none" 
            />
            
            {/* AI Question Prompt */}
            {showTechAI && (
              <div className="mt-2 bg-purple-500/10 border border-purple-500/30 rounded p-3 animate-[scan_0.3s_ease-out]">
                 <div className="flex items-start gap-2">
                    <Zap size={14} className="text-purple-400 mt-0.5" />
                    <div>
                       <p className="text-xs text-purple-200 mb-2">Intent Detective:</p>
                       <p className="text-[11px] text-gray-300 leading-tight mb-2">
                         Are we targeting companies currently <b>USING</b> Salesforce (Integration) or those who <b>DROPPED</b> it (Switching)?
                       </p>
                       <div className="flex gap-2">
                          <button className="text-[10px] bg-purple-500 text-white px-2 py-1 rounded hover:bg-purple-400">Current Users</button>
                          <button className="text-[10px] bg-white/10 text-gray-300 px-2 py-1 rounded hover:bg-white/20">Dropped Recently</button>
                       </div>
                    </div>
                 </div>
              </div>
            )}
         </div>

         <div className="space-y-1">
            <label className="text-[10px] uppercase text-gray-500 font-mono">Keywords</label>
            <input type="text" placeholder="e.g. ISO 27001" className="w-full bg-white/5 border border-white/10 rounded text-sm text-gray-300 p-2 focus:border-purple-400 outline-none" onChange={onFilterChange} />
         </div>
      </div>

      {/* Layer 3: Intent Signals */}
      <div className="space-y-4">
         <div className="flex items-center gap-2 text-astro-green text-sm font-bold">
            <LineChart size={16} /> LAYER 3: INTENT SIGNALS
         </div>
         
         <div className="bg-astro-green/5 border border-astro-green/20 rounded p-3 space-y-3">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <Briefcase size={14} className="text-astro-green" />
                  <span className="text-xs text-gray-300">Hiring Signal</span>
               </div>
               <input type="checkbox" className="accent-astro-green" onChange={onFilterChange} />
            </div>
            <input type="text" placeholder="Role: e.g. Java Dev" className="w-full bg-black/40 border border-white/10 rounded text-xs text-gray-300 p-2" />
            
            <div className="flex items-center justify-between pt-2 border-t border-white/5">
               <div className="flex items-center gap-2">
                  <LineChart size={14} className="text-astro-green" />
                  <span className="text-xs text-gray-300">Funding (Series A/B)</span>
               </div>
               <input type="checkbox" className="accent-astro-green" onChange={onFilterChange} />
            </div>
         </div>
      </div>

    </div>
  );
};