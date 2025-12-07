import React from 'react';
import { XCircle, TrendingDown, Lightbulb, Edit3 } from 'lucide-react';

export const ObjectionRanking: React.FC = () => {
  const objections = [
    { id: 1, text: "Too expensive", freq: 45, strategy: "Offer 10% Discount", result: "Failed", mutation: "Pivot to ROI / Savings", mutationStatus: "promising" },
    { id: 2, text: "Have existing vendor", freq: 30, strategy: "Ask for contract end date", result: "Neutral", mutation: "Ask 'What do you hate most about them?'", mutationStatus: "testing" },
    { id: 3, text: "Not right time", freq: 15, strategy: "Send nurture drip", result: "Slow", mutation: null, mutationStatus: null },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="h-12 border-b border-white/5 flex items-center justify-between px-4 bg-white/5">
        <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
           <XCircle size={14} className="text-astro-red" /> Failure Analysis
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
         {objections.map(obj => (
           <div key={obj.id} className="group">
              <div className="flex justify-between items-center mb-2">
                 <span className="text-sm font-bold text-gray-200">"{obj.text}"</span>
                 <span className="text-xs font-mono text-astro-red">{obj.freq}%</span>
              </div>
              <div className="w-full bg-gray-800 h-1 rounded-full mb-3 overflow-hidden">
                 <div className="bg-astro-red h-full" style={{ width: `${obj.freq}%` }} />
              </div>

              {/* Strategy Card */}
              <div className="bg-white/5 border border-white/10 rounded p-3 text-xs space-y-2">
                 <div className="flex justify-between text-gray-400">
                    <span className="uppercase text-[9px]">Current Strategy</span>
                    <span className="text-red-400">{obj.result}</span>
                 </div>
                 <p className="text-gray-300 font-mono pl-2 border-l-2 border-gray-600">{obj.strategy}</p>

                 {obj.mutation && (
                   <div className="pt-2 border-t border-white/5 mt-2">
                      <div className="flex justify-between text-astro-cyan mb-1">
                         <span className="uppercase text-[9px] flex items-center gap-1"><Lightbulb size={10} /> Testing Mutation</span>
                         <span className={obj.mutationStatus === 'promising' ? 'text-astro-green' : 'text-yellow-500'}>{obj.mutationStatus}</span>
                      </div>
                      <p className="text-white font-mono pl-2 border-l-2 border-astro-cyan">{obj.mutation}</p>
                   </div>
                 )}
                 
                 <button className="w-full mt-2 py-1.5 border border-dashed border-gray-600 rounded text-[10px] text-gray-500 hover:text-white hover:border-white transition-colors flex items-center justify-center gap-1">
                    <Edit3 size={10} /> Suggest Human Strategy
                 </button>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
};