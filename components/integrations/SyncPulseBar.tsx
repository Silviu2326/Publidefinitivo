import React from 'react';
import { Activity, Zap, Server, Network } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';

export const SyncPulseBar: React.FC = () => {
  return (
    <div className="h-16 bg-[#050505] border-b border-white/10 flex items-center justify-between px-6 z-20">
      
      {/* Title */}
      <div className="flex items-center gap-3">
         <div className="p-2 bg-white/5 rounded border border-white/10 text-gray-300">
            <Network size={20} />
         </div>
         <div>
            <h2 className="text-sm font-bold text-gray-200 font-mono uppercase tracking-widest">AstroConnect</h2>
            <div className="text-[10px] text-gray-500 font-mono">Integrations Nexus</div>
         </div>
      </div>

      {/* Metrics */}
      <div className="flex items-center gap-8">
         
         {/* Call Volume */}
         <div className="flex flex-col items-center">
            <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider mb-1 flex items-center gap-1">
               <Zap size={10} /> API Volume / Hour
            </div>
            <div className="text-xl font-mono font-bold text-white">
               <AnimatedNumber value={14205} />
            </div>
         </div>

         {/* Latency */}
         <div className="flex flex-col items-center">
            <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider mb-1 flex items-center gap-1">
               <Activity size={10} /> Sync Latency
            </div>
            <div className="text-xl font-mono font-bold text-astro-green">
               {'<'}2s
            </div>
         </div>

         <div className="h-8 w-px bg-white/10" />

         {/* Rate Limits */}
         <div className="flex gap-6">
            <RateLimitBar label="Salesforce" percent={45} />
            <RateLimitBar label="Slack" percent={10} />
         </div>

      </div>

      {/* Status */}
      <div className="flex items-center gap-2 pl-6 border-l border-white/10">
         <div className="w-2 h-2 rounded-full bg-astro-green animate-pulse" />
         <span className="text-xs font-mono text-gray-400">PIPELINES HEALTHY</span>
      </div>

    </div>
  );
};

const RateLimitBar = ({ label, percent }: any) => (
  <div className="w-24">
     <div className="flex justify-between text-[9px] text-gray-500 font-mono mb-1 uppercase">
        <span>{label}</span>
        <span>{percent}%</span>
     </div>
     <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full bg-astro-cyan" style={{ width: `${percent}%` }} />
     </div>
  </div>
);