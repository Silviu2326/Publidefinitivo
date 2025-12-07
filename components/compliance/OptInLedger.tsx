import React from 'react';
import { Database, Plus, ShieldAlert, RefreshCw } from 'lucide-react';

export const OptInLedger: React.FC = () => {
  return (
    <div className="flex flex-col h-full">
      <div className="h-12 border-b border-white/10 flex items-center justify-between px-4 bg-[#0F0F0F]">
        <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
           <Database size={14} /> Opt-In Ledger
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8 custom-scrollbar">
         
         {/* Source Matrix */}
         <div>
            <h4 className="text-[10px] text-gray-500 font-mono uppercase mb-4">Source Risk Matrix</h4>
            <div className="space-y-4">
               <SourceBar label="Inbound (Verified)" percent={45} color="bg-astro-green" />
               <SourceBar label="LinkedIn (Legitimate Interest)" percent={30} color="bg-yellow-500" />
               <SourceBar label="Bought Lists (High Risk)" percent={25} color="bg-astro-red" />
            </div>
         </div>

         {/* Master DNC List */}
         <div>
            <div className="flex justify-between items-center mb-4">
               <h4 className="text-[10px] text-gray-500 font-mono uppercase">Global DNC List</h4>
               <span className="text-[10px] text-astro-red font-mono bg-astro-red/10 px-1 rounded">1,204 Active</span>
            </div>
            
            <div className="bg-black border border-white/10 rounded overflow-hidden mb-3">
               <div className="p-2 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] text-gray-400">
                     <ShieldAlert size={12} /> External Sync
                  </div>
                  <RefreshCw size={10} className="text-gray-600" />
               </div>
               <div className="p-2 space-y-1">
                  <SyncItem name="Robinson List (ES)" status="Synced" />
                  <SyncItem name="Do Not Call Registry (US)" status="Synced" />
               </div>
            </div>

            <button className="w-full py-2 border border-dashed border-gray-700 rounded text-[10px] text-gray-500 hover:text-white hover:border-gray-500 transition-colors flex items-center justify-center gap-2 uppercase font-mono">
               <Plus size={12} /> Add Manual Block
            </button>
         </div>

      </div>
    </div>
  );
};

const SourceBar = ({ label, percent, color }: any) => (
  <div>
     <div className="flex justify-between text-[10px] text-gray-400 mb-1 font-mono">
        <span>{label}</span>
        <span>{percent}%</span>
     </div>
     <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percent}%` }} />
     </div>
  </div>
);

const SyncItem = ({ name, status }: any) => (
   <div className="flex justify-between items-center text-[10px] font-mono">
      <span className="text-gray-300">{name}</span>
      <span className="text-astro-green">{status}</span>
   </div>
);