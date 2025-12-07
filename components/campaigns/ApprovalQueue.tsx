import React from 'react';
import { X, Check, RefreshCw, Edit3, Bot, ChevronRight } from 'lucide-react';

interface ApprovalQueueProps {
  selectedAssetId: string | null;
  onClose: () => void;
}

export const ApprovalQueue: React.FC<ApprovalQueueProps> = ({ selectedAssetId, onClose }) => {
  if (!selectedAssetId) return null;

  return (
    <div className="flex flex-col h-full bg-astro-dark border-l border-white/10 shadow-2xl">
      
      {/* Header */}
      <div className="h-14 border-b border-white/5 px-6 flex items-center justify-between">
         <h2 className="text-sm font-bold text-white font-mono uppercase tracking-widest flex items-center gap-2">
            Approval Queue <span className="bg-astro-cyan text-black px-1.5 rounded-full text-[10px]">15</span>
         </h2>
         <button onClick={onClose} className="text-gray-500 hover:text-white">
            <ChevronRight size={18} />
         </button>
      </div>

      {/* Main Review Area */}
      <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
         
         {/* Asset Preview (Mini Context) */}
         <div className="mb-6">
            <div className="text-[10px] text-gray-500 font-mono mb-2 uppercase">Current Asset</div>
            <div className="text-xl font-bold text-white mb-1">Cold Intro - Fuel Savings</div>
            <div className="text-xs text-gray-400">Variant A • Email • Logistics Segment</div>
         </div>

         {/* AI Rationale Box */}
         <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-astro-cyan" />
            <div className="flex items-center gap-2 mb-2">
               <Bot size={14} className="text-astro-cyan" />
               <span className="text-xs font-bold text-astro-cyan uppercase font-mono">AI Rationale</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed font-mono">
               I chose a <span className="text-white">formal tone</span> and emphasized "Fuel Savings" because this persona (Fleet Manager) has historically engaged 40% more with cost-reduction messaging during Q4. Also referenced local inflation news.
            </p>
         </div>

         {/* Content Preview (Text representation) */}
         <div className="bg-white text-black p-4 rounded-lg font-serif text-sm opacity-90 mb-4 shadow-lg">
            <p className="mb-2 font-bold">Subject: Your fleet costs in Mexico City...</p>
            <p className="mb-2">Hi {`{{Name}}`},</p>
            <p className="mb-2">With fuel prices rising 12% in CDMX last month, I wanted to share how LogisticsOne helps fleets cut waste.</p>
            <p>...</p>
         </div>

      </div>

      {/* Action Footer */}
      <div className="p-6 border-t border-white/10 bg-black/20 space-y-3">
         
         {/* Edit / Regen Row */}
         <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2 rounded border border-white/10 text-gray-400 text-xs hover:bg-white/5 hover:text-white transition-colors">
               <Edit3 size={14} /> Edit Text
            </button>
            <button className="flex items-center justify-center gap-2 py-2 rounded border border-white/10 text-gray-400 text-xs hover:bg-white/5 hover:text-white transition-colors">
               <RefreshCw size={14} /> Regenerate
            </button>
         </div>

         {/* Decision Row */}
         <div className="grid grid-cols-2 gap-4 pt-2">
            <button 
               className="flex items-center justify-center gap-2 py-4 rounded bg-astro-red/10 border border-astro-red/30 text-astro-red hover:bg-astro-red hover:text-black transition-all font-bold tracking-wide"
               onClick={onClose}
            >
               <X size={18} /> REJECT
            </button>
            <button 
               className="flex items-center justify-center gap-2 py-4 rounded bg-astro-green text-black shadow-[0_0_20px_rgba(0,255,148,0.3)] hover:bg-emerald-400 hover:scale-105 transition-all font-bold tracking-wide"
               onClick={onClose}
            >
               <Check size={18} /> APPROVE
            </button>
         </div>
         
         <div className="text-center">
            <span className="text-[10px] text-gray-600 font-mono">Next item loads automatically</span>
         </div>
      </div>

    </div>
  );
};