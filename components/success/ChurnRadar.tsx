import React from 'react';
import { AlertTriangle, Siren, Activity, ArrowRight, LifeBuoy } from 'lucide-react';

export const ChurnRadar: React.FC = () => {
  const risks = [
    { id: 1, name: 'TechFlow Inc', score: 92, symptom: 'Decision Maker Left + Usage Drop (-40%)', action: 'Re-connection email sent to new POC', level: 'critical' },
    { id: 2, name: 'LogiTrans', score: 65, symptom: 'Support Ticket > 48h Unresolved', action: 'Escalated to Head of Support', level: 'medium' },
    { id: 3, name: 'RetailX', score: 60, symptom: 'Low login frequency this week', action: 'Sent usage tips video', level: 'medium' },
    { id: 4, name: 'Alpha Corp', score: 45, symptom: 'Sentiment dip in last call', action: 'Flagged for CSM review', level: 'low' },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="h-12 border-b border-white/5 flex items-center justify-between px-4 bg-white/5">
        <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
           <Siren size={14} className="text-astro-red" /> Churn Radar (ER)
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
         {risks.map(risk => (
            <div 
               key={risk.id}
               className={`
                  relative bg-black/40 border rounded-lg p-4 group transition-all hover:bg-white/5
                  ${risk.level === 'critical' ? 'border-astro-red/50 shadow-[0_0_15px_rgba(255,46,46,0.1)]' : 'border-yellow-500/30'}
               `}
            >
               {/* Header */}
               <div className="flex justify-between items-start mb-2">
                  <div className="font-bold text-white text-sm">{risk.name}</div>
                  <div className={`flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded ${risk.level === 'critical' ? 'bg-astro-red text-black' : 'bg-yellow-500 text-black'}`}>
                     Risk: {risk.score}
                  </div>
               </div>

               {/* Symptom */}
               <div className="flex gap-2 mb-3">
                  <Activity size={14} className={`mt-0.5 flex-shrink-0 ${risk.level === 'critical' ? 'text-astro-red' : 'text-yellow-500'}`} />
                  <p className="text-xs text-gray-300 leading-snug">{risk.symptom}</p>
               </div>

               {/* Action Taken */}
               <div className="bg-white/5 p-2 rounded border border-white/5 text-[10px] text-gray-400 font-mono mb-3">
                  <span className="text-astro-cyan">AstroKeeper:</span> {risk.action}
               </div>

               {/* Intervention Button */}
               <button className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded flex items-center justify-center gap-2 text-xs text-gray-300 transition-colors group-hover:border-white/30">
                  <LifeBuoy size={14} /> Run Rescue Playbook
               </button>
            </div>
         ))}
      </div>
    </div>
  );
};