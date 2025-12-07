import React from 'react';
import { Pickaxe, TrendingUp, PackagePlus, Zap } from 'lucide-react';

export const UpsellMap: React.FC = () => {
  const opportunities = [
    { id: 1, type: 'expansion', client: 'Alpha Bank', signal: '98% License Utilization', action: 'Prop: +20 Seats', value: '$5k', risk: 'low' },
    { id: 2, type: 'cross-sell', client: 'Beta Logistics', signal: 'Asked about Billing Module', action: 'Send Demo Video', value: '$2k', risk: 'low' },
    { id: 3, type: 'expansion', client: 'Gamma Health', signal: 'New Regional Office opened', action: 'Schedule Expansion Call', value: '$12k', risk: 'medium' },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="h-12 border-b border-white/5 flex items-center justify-between px-4 bg-white/5">
        <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
           <Pickaxe size={14} className="text-yellow-400" /> The Gold Mine
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
         {opportunities.map(opp => (
            <div 
               key={opp.id}
               className="bg-black/40 border border-white/5 rounded-lg p-3 hover:bg-white/5 transition-colors group"
            >
               <div className="flex justify-between items-start mb-2">
                  <div>
                     <div className="text-[10px] font-mono uppercase text-gray-500 mb-0.5 flex items-center gap-1">
                        {opp.type === 'expansion' ? <TrendingUp size={10} className="text-astro-green"/> : <PackagePlus size={10} className="text-astro-cyan"/>}
                        {opp.type}
                     </div>
                     <div className="font-bold text-white text-sm">{opp.client}</div>
                  </div>
                  <div className="text-astro-green font-mono font-bold">{opp.value}</div>
               </div>

               <div className="bg-astro-green/5 border border-astro-green/20 rounded p-2 mb-3">
                  <div className="text-[10px] text-astro-green mb-1 flex items-center gap-1">
                     <Zap size={10} /> Signal Detected
                  </div>
                  <p className="text-xs text-gray-300 leading-tight">"{opp.signal}"</p>
               </div>

               <div className="flex items-center justify-between">
                   <span className="text-[10px] text-gray-500 font-mono">Suggested: {opp.action}</span>
                   <button className="px-3 py-1 bg-white/5 hover:bg-astro-green hover:text-black border border-white/10 rounded text-[10px] font-bold transition-all">
                      APPROVE
                   </button>
               </div>
            </div>
         ))}
      </div>

      {/* Auto Harvest Button */}
      <div className="p-4 border-t border-white/5 bg-black/20">
         <button className="w-full py-3 bg-astro-green/10 border border-astro-green/30 text-astro-green font-mono font-bold text-xs rounded hover:bg-astro-green hover:text-black transition-all shadow-[0_0_15px_rgba(0,255,148,0.1)] hover:shadow-[0_0_20px_rgba(0,255,148,0.3)] flex items-center justify-center gap-2">
            <Pickaxe size={14} /> AUTO-HARVEST LOW RISK
         </button>
      </div>
    </div>
  );
};