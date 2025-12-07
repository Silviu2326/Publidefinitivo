import React from 'react';
import { ShieldCheck, FileText, Settings2, MoreHorizontal, Bot } from 'lucide-react';

interface Deal {
  id: string;
  client: string;
  logo: string;
  value: string;
  stage: 'Legal' | 'Negotiation' | 'Signing' | 'Offer';
  discount: number;
  aiStatus: string;
  legalCheck: boolean;
}

const DEALS: Deal[] = [
  { id: '1', client: 'Coca-Cola FEMSA', logo: 'C', value: '$50,000', stage: 'Negotiation', discount: 10, aiStatus: 'Counter-offering -10% + Free Onboarding', legalCheck: true },
  { id: '2', client: 'Logistics S.A.', logo: 'L', value: '$24,000', stage: 'Offer', discount: 18, aiStatus: 'Flagged: High discount requested', legalCheck: false },
  { id: '3', client: 'TechFlow Inc', logo: 'T', value: '$120,000', stage: 'Signing', discount: 2, aiStatus: 'Awaiting signature (Biometric)', legalCheck: true },
  { id: '4', client: 'Banco Uno', logo: 'B', value: '$85,000', stage: 'Legal', discount: 5, aiStatus: 'Parsing redlines from client counsel', legalCheck: true },
];

export const NegotiationFloor: React.FC<{ onSelectDeal: (id: string) => void }> = ({ onSelectDeal }) => {
  return (
    <div className="flex flex-col h-full">
      
      {/* Header */}
      <div className="h-12 border-b border-white/5 flex items-center justify-between px-6 bg-white/5">
        <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
           <span className="w-2 h-2 bg-astro-red rounded-full animate-pulse"/> Kill Zone (Active Negotiations)
        </h3>
        <div className="flex gap-2 text-[10px] font-mono text-gray-500">
           <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-astro-green"/> 0-5%</span>
           <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-400"/> 6-15%</span>
           <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-astro-red"/> {'>'}15%</span>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
         {DEALS.map(deal => (
           <div 
             key={deal.id}
             onClick={() => onSelectDeal(deal.id)}
             className="bg-black/40 border border-white/5 rounded-lg p-4 hover:bg-white/5 hover:border-white/10 transition-all cursor-pointer group relative overflow-hidden"
           >
              {/* Left Stripe for Margin Health */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${deal.discount <= 5 ? 'bg-astro-green' : deal.discount <= 15 ? 'bg-yellow-400' : 'bg-astro-red'}`} />

              <div className="flex items-center justify-between mb-3 pl-3">
                 <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center font-bold text-white">{deal.logo}</div>
                    <div>
                       <div className="font-bold text-white text-sm">{deal.client}</div>
                       <div className="text-xs text-gray-500 font-mono">{deal.value} / yr</div>
                    </div>
                 </div>
                 
                 {/* Progress Bar */}
                 <div className="flex flex-col items-end w-32">
                    <span className="text-[10px] uppercase text-astro-cyan font-mono mb-1">{deal.stage}</span>
                    <div className="w-full h-1 bg-gray-800 rounded-full">
                       <div 
                         className="h-full bg-astro-cyan rounded-full shadow-[0_0_5px_#00E0FF]" 
                         style={{ width: deal.stage === 'Offer' ? '25%' : deal.stage === 'Legal' ? '50%' : deal.stage === 'Negotiation' ? '75%' : '95%' }}
                       />
                    </div>
                 </div>
              </div>

              {/* AI Activity Row */}
              <div className="pl-3 flex items-center justify-between border-t border-white/5 pt-3">
                 <div className="flex items-center gap-2">
                    <Bot size={14} className={deal.discount > 15 ? 'text-astro-red' : 'text-astro-cyan'} />
                    <span className={`text-xs font-mono ${deal.discount > 15 ? 'text-astro-red' : 'text-gray-400'}`}>
                       {deal.aiStatus}
                    </span>
                 </div>
                 
                 <div className="flex items-center gap-2">
                    {deal.legalCheck && (
                       <div className="text-astro-green" title="AstroLaw Approved">
                          <ShieldCheck size={16} />
                       </div>
                    )}
                    <button className="p-1.5 hover:bg-white/10 rounded text-gray-500 hover:text-white" title="View Proposal">
                       <FileText size={14} />
                    </button>
                    <button 
                       onClick={(e) => { e.stopPropagation(); alert(`Overriding AI for ${deal.client}`); }}
                       className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-[10px] text-gray-300 font-mono flex items-center gap-1"
                    >
                       <Settings2 size={12} /> Override
                    </button>
                 </div>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
};