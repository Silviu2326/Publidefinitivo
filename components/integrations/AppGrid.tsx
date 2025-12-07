import React from 'react';
import { Database, DollarSign, MessageSquare, Calendar, ArrowRight, RefreshCw, CheckCircle2, ShieldAlert } from 'lucide-react';

export const AppGrid: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 gap-6 custom-scrollbar">
      
      {/* CRM */}
      <ConnectorCard 
         title="Salesforce" 
         category="CRM Legacy"
         icon={Database}
         status="connected"
         metrics={["150 Leads Created", "30 Contacts Updated"]}
         flow="push"
         rules={["Sync only if Score > 80"]}
      />

      {/* ERP */}
      <ConnectorCard 
         title="NetSuite ERP" 
         category="Finance & Ledger"
         icon={DollarSign}
         status="connected"
         metrics={["Inventory Read", "Invoice Created"]}
         flow="bidirectional"
         rules={["Refunds Blocked (Human Only)"]}
         warning="Read-Only Mode for certain tables"
      />

      {/* Slack */}
      <ConnectorCard 
         title="Slack Enterprise" 
         category="Internal Comms"
         icon={MessageSquare}
         status="connected"
         metrics={["#wins-celebration", "#support-urgent"]}
         flow="push"
         rules={["Alert on Risk > 90"]}
      />

      {/* Calendar */}
      <ConnectorCard 
         title="Google Workspace" 
         category="Scheduling"
         icon={Calendar}
         status="connected"
         metrics={["Availability Read", "Links Generated"]}
         flow="bidirectional"
         rules={["Buffer time: 15min"]}
      />

    </div>
  );
};

const ConnectorCard = ({ title, category, icon: Icon, status, metrics, flow, rules, warning }: any) => {
   return (
      <div className="bg-[#0F0F0F] border border-white/5 rounded-lg p-5 flex flex-col hover:border-white/20 transition-all group relative">
         {/* Active Indicator */}
         <div className="absolute top-4 right-4">
             <div className="w-10 h-5 bg-astro-green/20 rounded-full border border-astro-green/30 flex items-center px-0.5 cursor-pointer">
                <div className="w-4 h-4 bg-astro-green rounded-full shadow-[0_0_10px_#00FF94] ml-auto"></div>
             </div>
         </div>

         {/* Header */}
         <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-white">
               <Icon size={20} />
            </div>
            <div>
               <h3 className="text-sm font-bold text-white">{title}</h3>
               <div className="text-[10px] text-gray-500 font-mono uppercase">{category}</div>
            </div>
         </div>

         {/* Status Line */}
         <div className="flex items-center gap-2 mb-4 bg-black/40 p-2 rounded border border-white/5">
            <CheckCircle2 size={12} className="text-astro-green" />
            <span className="text-[10px] font-mono text-gray-300 uppercase">OAuth 2.0 Verified</span>
            <span className="ml-auto text-[10px] font-mono text-gray-600 flex items-center gap-1">
               <RefreshCw size={10} /> Auto-Sync
            </span>
         </div>

         {/* Flow Visual */}
         <div className="flex items-center gap-2 mb-4 text-[10px] font-mono text-gray-500 justify-center py-2 border-t border-b border-white/5 border-dashed">
             <span>AstroOrbit</span>
             <div className="flex-1 h-px bg-gray-700 relative">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0F0F0F] px-1">
                    {flow === 'push' ? <ArrowRight size={10} /> : <RefreshCw size={10} />}
                 </div>
             </div>
             <span>{title}</span>
         </div>

         {/* Metrics */}
         <div className="flex-1 space-y-2 mb-4">
            {metrics.map((m: string, i: number) => (
               <div key={i} className="text-xs text-gray-300 flex items-center gap-2">
                  <div className="w-1 h-1 bg-astro-cyan rounded-full" />
                  {m}
               </div>
            ))}
         </div>

         {/* Rules/Warnings */}
         <div className="mt-auto">
            {warning && (
               <div className="text-[10px] text-yellow-500 flex items-center gap-1 mb-2">
                  <ShieldAlert size={10} /> {warning}
               </div>
            )}
            <div className="text-[10px] text-gray-600 font-mono italic">
               Config: {rules[0]}
            </div>
         </div>
      </div>
   );
};