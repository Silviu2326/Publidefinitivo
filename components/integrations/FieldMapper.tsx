import React, { useState } from 'react';
import { Database, ArrowRight, AlertTriangle, Check, RefreshCw } from 'lucide-react';

export const FieldMapper: React.FC = () => {
  const [hasError, setHasError] = useState(true);

  const handleFix = () => {
     setHasError(false);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="h-12 border-b border-white/10 flex items-center justify-between px-4 bg-[#0F0F0F]">
        <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
           <Database size={14} /> Data Translator
        </h3>
        {hasError && (
           <span className="text-[10px] bg-astro-red/10 text-astro-red px-1.5 py-0.5 rounded border border-astro-red/20 font-mono animate-pulse">
             1 ISSUE
           </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
         
         {/* Context */}
         <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono uppercase mb-2">
            <span>Source (Astro)</span>
            <span>Target (Salesforce)</span>
         </div>

         {/* Mappings */}
         <div className="space-y-2">
            <MappingRow source="Lead_Score" target="Custom_Score__c" />
            <MappingRow source="Company_Name" target="Account_Name" />
            <MappingRow source="Contact_Email" target="Email" />
            
            {/* The Error */}
            {hasError ? (
               <div className="border border-astro-red/30 bg-astro-red/5 rounded p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                     <span className="text-xs text-white font-mono">Industry_Detected</span>
                     <ArrowRight size={12} className="text-astro-red" />
                     <span className="text-xs text-astro-red font-mono italic">Unmapped</span>
                  </div>
                  <div className="text-[10px] text-astro-red flex items-center gap-1">
                     <AlertTriangle size={10} /> Validation Error: Required Field
                  </div>
                  <button 
                    onClick={handleFix}
                    className="w-full py-1.5 bg-astro-red/10 hover:bg-astro-red/20 border border-astro-red/30 rounded text-[10px] text-astro-red font-bold uppercase transition-colors"
                  >
                     Auto-Link to 'Industry'
                  </button>
               </div>
            ) : (
               <MappingRow source="Industry_Detected" target="Industry" highlight />
            )}
            
            <MappingRow source="Phone" target="Phone" />
         </div>

         {/* Conflict Resolution */}
         <div className="pt-4 border-t border-white/10">
            <label className="text-[10px] text-gray-500 font-mono uppercase block mb-2">Conflict Strategy</label>
            <select className="w-full bg-black border border-white/10 rounded text-xs text-gray-300 p-2 outline-none focus:border-astro-cyan">
               <option>Master: AstroOrbit (Overwrite)</option>
               <option>Master: Salesforce (Preserve)</option>
               <option>Latest Timestamp Wins</option>
            </select>
         </div>

         {!hasError && (
            <button className="w-full py-2 bg-astro-green text-black font-bold font-mono text-xs rounded flex items-center justify-center gap-2 hover:bg-emerald-400">
               <RefreshCw size={12} /> RE-SYNC RECORDS
            </button>
         )}

      </div>
    </div>
  );
};

const MappingRow = ({ source, target, highlight }: any) => (
   <div className={`
      flex items-center justify-between p-2 rounded border transition-colors
      ${highlight ? 'bg-astro-green/10 border-astro-green/30' : 'bg-white/5 border-white/5'}
   `}>
      <span className="text-xs text-gray-300 font-mono truncate max-w-[40%]">{source}</span>
      <ArrowRight size={10} className="text-gray-600" />
      <span className="text-xs text-gray-300 font-mono truncate max-w-[40%]">{target}</span>
      {highlight && <Check size={12} className="text-astro-green" />}
   </div>
);