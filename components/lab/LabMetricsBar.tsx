import React from 'react';
import { Rocket, TrendingUp, FlaskConical } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';

export const LabMetricsBar: React.FC = () => {
  return (
    <div className="h-16 bg-black/80 backdrop-blur-md flex items-center justify-between px-6 z-20">
      
      {/* Metrics */}
      <div className="flex items-center gap-8">
         <div className="flex items-center gap-2 text-white">
            <FlaskConical size={18} className="text-astro-cyan" />
            <span className="text-sm font-bold font-mono tracking-wide">EXPERIMENTATION GRID</span>
         </div>

         <div className="h-8 w-px bg-white/10" />

         <div className="flex items-center gap-3">
            <div className="p-1.5 bg-purple-500/10 rounded border border-purple-500/30 text-purple-400">
               <Rocket size={16} />
            </div>
            <div>
               <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider">Learning Velocity</div>
               <div className="font-mono font-bold text-white text-sm">
                 <AnimatedNumber value={45} /> Iterations/day
               </div>
            </div>
         </div>

         <div className="flex items-center gap-3">
            <div className="p-1.5 bg-astro-green/10 rounded border border-astro-green/30 text-astro-green">
               <TrendingUp size={16} />
            </div>
            <div>
               <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider">Conversion Lift</div>
               <div className="font-mono font-bold text-white text-sm flex items-center gap-1">
                 +<AnimatedNumber value={18} />% <span className="text-xs font-normal text-gray-400">vs last mo</span>
               </div>
            </div>
         </div>
      </div>

      {/* Exploration Slider */}
      <div className="flex flex-col items-end gap-1 w-64">
         <div className="flex justify-between w-full text-[10px] font-mono text-gray-500 uppercase">
            <span>Exploration</span>
            <span>Exploitation</span>
         </div>
         <div className="w-full h-2 bg-gray-800 rounded-full relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-astro-green w-full opacity-30" />
            {/* Indicator */}
            <div className="absolute top-0 bottom-0 bg-white w-1 left-[70%] shadow-[0_0_10px_white]" />
         </div>
         <div className="text-[10px] text-astro-green font-mono">
            System Mode: Optimizing Winners
         </div>
      </div>

    </div>
  );
};