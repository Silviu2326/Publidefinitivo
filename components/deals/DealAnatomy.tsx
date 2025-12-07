import React from 'react';
import { X, Clock, MessageSquare, DollarSign, FileSignature, ShieldCheck, PieChart } from 'lucide-react';

interface DealAnatomyProps {
  dealId: string;
  onClose: () => void;
}

export const DealAnatomy: React.FC<DealAnatomyProps> = ({ dealId, onClose }) => {
  return (
    <div className="h-full w-full bg-[#0A0A0A] border-t border-astro-cyan/30 flex flex-col shadow-[0_-20px_50px_rgba(0,0,0,0.8)]">
       
       {/* Header */}
       <div className="h-12 bg-astro-cyan/5 border-b border-astro-cyan/10 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
             <h2 className="text-white font-bold text-lg tracking-tight">Coca-Cola FEMSA</h2>
             <span className="text-xs font-mono text-astro-cyan bg-astro-cyan/10 px-2 py-0.5 rounded border border-astro-cyan/20">Deal Anatomy</span>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
             <X size={20} />
          </button>
       </div>

       <div className="flex-1 flex overflow-hidden">
          
          {/* Timeline (Left) */}
          <div className="flex-1 p-8 overflow-y-auto custom-scrollbar border-r border-white/5">
             <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest mb-6 flex items-center gap-2">
                <Clock size={14} /> Negotiation Chronology
             </h3>
             
             <div className="space-y-6 pl-2">
                <TimelineItem 
                  time="Day 1 - 09:00 AM" 
                  icon={FileSignature} 
                  title="Proposal Sent" 
                  desc="Initial offer: $55,000. Sent via AstroCloser." 
                />
                <TimelineItem 
                   time="Day 2 - 02:15 PM" 
                   icon={DollarSign} 
                   title="Client Viewed Pricing" 
                   desc="Detected 4 views on pricing page. Heatmap indicates focus on 'Enterprise' tier." 
                   highlight
                />
                <TimelineItem 
                   time="Day 3 - 10:30 AM" 
                   icon={MessageSquare} 
                   title="Objection Received" 
                   desc="Email from CFO: 'Competitor X is 20% cheaper.'" 
                   color="text-astro-red"
                />
                <TimelineItem 
                   time="Day 3 - 10:40 AM" 
                   icon={ShieldCheck} 
                   title="AI Counter-Measure" 
                   desc="AstroCloser deployed 'Value Defense' script + 5% discount for Net-30 payment terms." 
                   color="text-astro-cyan"
                />
             </div>
          </div>

          {/* Profitability (Right) */}
          <div className="w-[400px] bg-black/20 p-8 flex flex-col">
             <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest mb-6 flex items-center gap-2">
                <PieChart size={14} /> Unit Economics
             </h3>

             <div className="flex-1 flex flex-col items-center justify-center">
                <div className="relative w-48 h-48 rounded-full border-8 border-gray-800 flex items-center justify-center mb-6">
                   <div className="absolute inset-0 border-8 border-astro-green rounded-full" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 75%, 0 75%)' }}></div>
                   <div className="text-center">
                      <div className="text-xs text-gray-500 uppercase">LTV / CAC</div>
                      <div className="text-3xl font-bold text-white">4.2x</div>
                   </div>
                </div>

                <div className="w-full space-y-4">
                   <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-gray-400 text-sm">Contract Value (LTV)</span>
                      <span className="text-white font-mono">$50,000</span>
                   </div>
                   <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-gray-400 text-sm">Acquisition Cost (CAC)</span>
                      <span className="text-astro-red font-mono">$11,900</span>
                   </div>
                   <div className="flex justify-between pb-2">
                      <span className="text-gray-400 text-sm">Margin impact</span>
                      <span className="text-yellow-500 font-mono">-10% (Discount)</span>
                   </div>
                </div>
             </div>
          </div>

       </div>

    </div>
  );
};

const TimelineItem = ({ time, icon: Icon, title, desc, highlight, color = 'text-gray-300' }: any) => (
  <div className="relative pl-8 border-l border-white/10 last:border-0 pb-2">
     <div className={`absolute left-[-9px] top-0 w-4 h-4 rounded-full border-2 border-[#0A0A0A] ${highlight ? 'bg-astro-cyan shadow-[0_0_10px_#00E0FF]' : 'bg-gray-800'}`} />
     <div className="mb-1 text-[10px] font-mono text-gray-500">{time}</div>
     <div className={`font-bold text-sm mb-1 flex items-center gap-2 ${color}`}>
        <Icon size={14} /> {title}
     </div>
     <p className="text-xs text-gray-400 leading-relaxed max-w-md">{desc}</p>
  </div>
);