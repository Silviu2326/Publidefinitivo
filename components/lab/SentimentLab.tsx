import React from 'react';
import { ChevronUp, Activity, Sparkles, AlertTriangle } from 'lucide-react';

interface SentimentLabProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const SentimentLab: React.FC<SentimentLabProps> = ({ isOpen, onToggle }) => {
  return (
    <div className={`
       h-full w-full bg-[#080808] border-t border-astro-cyan/30 flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.8)]
    `}>
       
       {/* Tab Handle */}
       <div 
         onClick={onToggle}
         className="h-10 bg-astro-cyan/5 border-b border-astro-cyan/10 flex items-center justify-between px-6 cursor-pointer hover:bg-astro-cyan/10 transition-colors"
       >
          <div className="flex items-center gap-2 text-astro-cyan text-xs font-bold font-mono uppercase tracking-widest">
             <Activity size={14} /> Sentiment Lab
          </div>
          <ChevronUp size={16} className={`text-astro-cyan transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
       </div>

       {/* Content */}
       <div className="flex-1 p-8 flex gap-12 overflow-hidden">
          
          {/* Left: Trigger Map */}
          <div className="flex-1">
             <h3 className="text-sm font-bold text-gray-300 mb-4 flex items-center gap-2">
               Emotional Trigger Map
             </h3>
             <div className="flex flex-wrap gap-4">
                <TriggerWord word="Annual Contract" emotion="Anxiety" score={85} type="negative" />
                <TriggerWord word="Pilot Program" emotion="Curiosity" score={70} type="positive" />
                <TriggerWord word="Implementation" emotion="Fatigue" score={40} type="neutral" />
                <TriggerWord word="Cost Savings" emotion="Relief" score={92} type="positive" />
                <TriggerWord word="Competitor Name" emotion="Defensiveness" score={60} type="negative" />
             </div>
          </div>

          {/* Right: AI Insight */}
          <div className="w-[400px] bg-astro-cyan/5 border border-astro-cyan/20 rounded-lg p-6 relative">
             <div className="absolute top-0 right-0 p-4 opacity-10"><Sparkles size={64} className="text-astro-cyan"/></div>
             <h4 className="text-astro-cyan font-bold font-mono text-sm mb-3 flex items-center gap-2">
                <AlertTriangle size={14} /> ASTRO OPTIMIZATION TIP
             </h4>
             <p className="text-gray-300 text-sm leading-relaxed">
                Replace <span className="text-red-400 font-mono bg-red-400/10 px-1 rounded">"Annual Contract"</span> with <span className="text-astro-green font-mono bg-astro-green/10 px-1 rounded">"Partnership Agreement"</span> in the opening pitch. 
             </p>
             <p className="text-gray-400 text-xs mt-2">
                This simple swap has reduced client anxiety signals by <b>20%</b> in recent A/B cohorts.
             </p>

             <button className="mt-4 px-4 py-2 bg-astro-cyan text-black text-xs font-bold rounded hover:bg-white transition-colors">
                AUTO-APPLY GLOBALLY
             </button>
          </div>

       </div>
    </div>
  );
};

const TriggerWord = ({ word, emotion, score, type }: any) => {
  const colors = {
    negative: 'border-red-500/50 text-red-400 bg-red-500/5',
    positive: 'border-astro-green/50 text-astro-green bg-astro-green/5',
    neutral: 'border-gray-500/50 text-gray-400 bg-gray-500/5',
  };
  
  return (
    <div className={`flex flex-col items-center p-3 rounded border ${colors[type as keyof typeof colors]} min-w-[120px]`}>
       <span className="font-bold text-sm mb-1">"{word}"</span>
       <span className="text-[10px] uppercase font-mono opacity-80 mb-1">{emotion}</span>
       <div className="w-full h-1 bg-black/50 rounded-full overflow-hidden">
          <div className={`h-full ${type === 'negative' ? 'bg-red-500' : type === 'positive' ? 'bg-astro-green' : 'bg-gray-500'}`} style={{ width: `${score}%` }} />
       </div>
    </div>
  );
};