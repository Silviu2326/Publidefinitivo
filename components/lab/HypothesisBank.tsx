import React, { useState } from 'react';
import { FlaskConical, Plus, Loader2, CheckCircle2 } from 'lucide-react';

export const HypothesisBank: React.FC = () => {
  const [newHypothesis, setNewHypothesis] = useState('');

  const experiments = [
    { id: 402, type: 'Subject Line', text: 'Does adding emojis increase open rate in Finance sector?', status: 'active', confidence: 45 },
    { id: 405, type: 'Voice Tone', text: 'Female vs Male voice for Insurance sales', status: 'winning', confidence: 82, winner: 'Female' },
    { id: 410, type: 'Opening', text: 'Direct vs Rapport building intro', status: 'failed', confidence: 90 },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="h-12 border-b border-white/5 flex items-center justify-between px-4 bg-white/5">
        <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
           <FlaskConical size={14} /> Hypothesis Bank
        </h2>
        <span className="text-[10px] bg-white/10 px-1.5 rounded text-gray-300">3 Active</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
         {experiments.map(exp => (
           <div key={exp.id} className="bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-white/10 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                 <span className="text-[10px] font-mono text-astro-cyan opacity-70">EXP #{exp.id}</span>
                 <StatusBadge status={exp.status} />
              </div>
              <div className="text-[10px] font-mono uppercase text-gray-500 mb-1">{exp.type}</div>
              <p className="text-sm text-gray-300 mb-3 leading-snug">{exp.text}</p>
              
              <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden flex items-center relative">
                 <div className={`h-full ${exp.status === 'winning' ? 'bg-astro-green' : exp.status === 'failed' ? 'bg-astro-red' : 'bg-astro-cyan'}`} style={{ width: `${exp.confidence}%` }} />
              </div>
              <div className="text-[9px] text-right text-gray-600 mt-1 font-mono">{exp.confidence}% Confidence</div>
           </div>
         ))}
      </div>

      {/* Force Hypothesis Input */}
      <div className="p-4 border-t border-white/5 bg-black/20">
         <label className="text-[10px] uppercase text-gray-500 font-mono mb-2 block">Force Human Hypothesis</label>
         <div className="relative">
            <textarea 
               value={newHypothesis}
               onChange={(e) => setNewHypothesis(e.target.value)}
               placeholder="e.g. Try mentioning competitor X in intro..."
               className="w-full bg-astro-dark border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-astro-cyan resize-none h-20"
            />
            <button className="absolute bottom-2 right-2 p-1 bg-astro-cyan text-black rounded hover:bg-white transition-colors">
               <Plus size={14} />
            </button>
         </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const styles: any = {
    active: 'text-astro-cyan border-astro-cyan/30 bg-astro-cyan/10',
    winning: 'text-astro-green border-astro-green/30 bg-astro-green/10',
    failed: 'text-astro-red border-astro-red/30 bg-astro-red/10',
  };
  
  return (
    <span className={`text-[9px] uppercase font-mono px-1.5 py-0.5 rounded border ${styles[status] || styles.active} flex items-center gap-1`}>
       {status === 'active' && <Loader2 size={8} className="animate-spin" />}
       {status === 'winning' && <CheckCircle2 size={8} />}
       {status}
    </span>
  );
};