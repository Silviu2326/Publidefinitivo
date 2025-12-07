import React from 'react';
import { HeartPulse, Activity, AlertOctagon, TrendingUp, Users } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';

export const HealthPulseBar: React.FC = () => {
  return (
    <div className="h-20 bg-black/80 backdrop-blur-md flex items-center justify-between px-6 z-20 relative overflow-hidden">
      
      {/* Header */}
      <div className="flex items-center gap-3">
         <div className="p-2 bg-astro-green/10 rounded border border-astro-green/30 text-astro-green animate-pulse">
            <HeartPulse size={20} />
         </div>
         <div>
            <h2 className="text-sm font-bold text-white font-mono uppercase tracking-widest">AstroKeeper</h2>
            <div className="text-[10px] text-gray-500 font-mono">Success Autopilot</div>
         </div>
      </div>

      {/* Metrics Deck */}
      <div className="flex items-center gap-12">
         
         {/* NRR */}
         <div className="flex flex-col items-center group">
            <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider mb-1 flex items-center gap-1">
               <TrendingUp size={10} /> Net Revenue Retention
            </div>
            <div className="text-2xl font-mono font-bold text-astro-green drop-shadow-[0_0_8px_rgba(0,255,148,0.5)]">
               <AnimatedNumber value={115} />%
            </div>
         </div>

         {/* Churn Prediction */}
         <div className="flex flex-col items-center">
            <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider mb-1 flex items-center gap-1">
               <Activity size={10} /> Predicted Churn
            </div>
            <div className="text-2xl font-mono font-bold text-white">
               <AnimatedNumber value={1.2} />%
            </div>
         </div>

         {/* Synthetic NPS */}
         <div className="flex flex-col items-center">
            <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider mb-1 flex items-center gap-1">
               <Users size={10} /> Synthetic NPS
            </div>
            <div className="text-2xl font-mono font-bold text-astro-cyan">
               +<AnimatedNumber value={45} />
            </div>
         </div>

         <div className="h-8 w-px bg-white/10" />

         {/* Critical Risk */}
         <div className="flex items-center gap-3 px-4 py-2 bg-astro-red/10 border border-astro-red/30 rounded animate-pulse">
            <AlertOctagon size={18} className="text-astro-red" />
            <div>
               <div className="text-[9px] uppercase text-astro-red font-mono font-bold">Critical Risk</div>
               <div className="text-xl font-mono font-bold text-white leading-none">3 Clients</div>
            </div>
         </div>

      </div>

      {/* Decor */}
      <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-astro-green/5 to-transparent pointer-events-none" />

    </div>
  );
};