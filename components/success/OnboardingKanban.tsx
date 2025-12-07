import React from 'react';
import { Rocket, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export const OnboardingKanban: React.FC = () => {
  const columns = [
    { id: 'kickoff', label: 'Kick-off', color: 'border-white/20', items: [{ id: 1, name: 'NewWave Ltd', days: 1 }] },
    { id: 'integration', label: 'Tech Integration', color: 'border-astro-cyan/50', items: [
       { id: 2, name: 'Solaris Energy', days: 2 },
       { id: 3, name: 'Global Foods', days: 7, stalled: true }, // Stalled
    ] },
    { id: 'training', label: 'Team Training', color: 'border-purple-500/50', items: [{ id: 4, name: 'FinBank', days: 3 }] },
    { id: 'golive', label: 'Go Live', color: 'border-astro-green/50', items: [{ id: 5, name: 'EduTech Pro', days: 0, done: true }] },
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <div className="h-12 border-b border-white/5 flex items-center justify-between px-6 bg-white/5">
        <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
           <Rocket size={14} className="text-white" /> The Assembly Line (Onboarding)
        </h3>
      </div>

      <div className="flex-1 p-6 overflow-x-auto">
         <div className="flex h-full gap-4 min-w-[800px]">
            {columns.map(col => (
               <div key={col.id} className="flex-1 flex flex-col bg-white/[0.02] rounded-lg border border-white/5">
                  {/* Column Header */}
                  <div className={`p-3 border-b-2 ${col.color} bg-white/5`}>
                     <h4 className="text-xs font-bold text-gray-300 uppercase font-mono">{col.label}</h4>
                     <div className="text-[10px] text-gray-600 mt-1">{col.items.length} Clients</div>
                  </div>

                  {/* Cards */}
                  <div className="flex-1 p-2 space-y-3 overflow-y-auto custom-scrollbar">
                     {col.items.map(item => (
                        <div 
                           key={item.id} 
                           className={`
                              p-3 rounded border bg-black/40 shadow-lg relative overflow-hidden group transition-transform hover:-translate-y-1
                              ${item.stalled 
                                 ? 'border-yellow-500/50 animate-pulse' 
                                 : item.done 
                                    ? 'border-astro-green/30 opacity-70' 
                                    : 'border-white/10 hover:border-astro-cyan/30'}
                           `}
                        >
                           {/* Stall Warning */}
                           {item.stalled && (
                              <div className="absolute top-0 right-0 p-1">
                                 <AlertCircle size={12} className="text-yellow-500" />
                              </div>
                           )}

                           <div className="font-bold text-white text-sm mb-2">{item.name}</div>
                           
                           <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono">
                              <Clock size={10} />
                              <span className={item.stalled ? 'text-yellow-500 font-bold' : ''}>
                                 {item.days}d in stage
                              </span>
                           </div>

                           {/* Tooltip for stalled */}
                           {item.stalled && (
                              <div className="mt-2 text-[9px] text-yellow-500 bg-yellow-500/10 p-1 rounded border border-yellow-500/20">
                                 Stuck {item.days} days. Auto-nudges sent: 3
                              </div>
                           )}

                           {/* Progress Bar Visual */}
                           <div className="absolute bottom-0 left-0 h-0.5 bg-gray-800 w-full">
                              <div 
                                 className={`h-full ${item.done ? 'bg-astro-green' : item.stalled ? 'bg-yellow-500' : 'bg-astro-cyan'}`} 
                                 style={{ width: item.done ? '100%' : '60%' }}
                              />
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};