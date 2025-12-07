import React from 'react';
import { Zap, UserCheck, BarChart3 } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';

interface ControlBarProps {
  mode: 'autonomous' | 'human';
  setMode: (m: 'autonomous' | 'human') => void;
}

export const ControlBar: React.FC<ControlBarProps> = ({ mode, setMode }) => {
  return (
    <div className="h-16 bg-black/80 backdrop-blur-md flex items-center justify-between px-6 z-20">
      
      {/* Metrics */}
      <div className="flex items-center gap-8">
         <div className="flex items-center gap-3">
            <div className="p-1.5 bg-astro-cyan/10 rounded border border-astro-cyan/30 text-astro-cyan">
               <BarChart3 size={16} />
            </div>
            <div>
               <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider">Assets Generated</div>
               <div className="font-mono font-bold text-white leading-none">
                 <AnimatedNumber value={1420} />
               </div>
            </div>
         </div>

         <div className="h-8 w-px bg-white/10" />

         <div className="flex items-center gap-3">
            <div>
               <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider">Approval Rate</div>
               <div className="font-mono font-bold text-astro-green leading-none">98%</div>
            </div>
         </div>
      </div>

      {/* Mode Toggle */}
      <div className="flex items-center gap-4">
         <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Publishing Mode:</span>
         
         <div className="flex bg-white/5 border border-white/10 rounded-lg p-1">
            <button 
              onClick={() => setMode('autonomous')}
              className={`
                flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold font-mono transition-all
                ${mode === 'autonomous' ? 'bg-astro-red text-black shadow-[0_0_15px_rgba(255,46,46,0.4)]' : 'text-gray-500 hover:text-gray-300'}
              `}
            >
               <Zap size={12} className={mode === 'autonomous' ? "fill-black" : ""} /> AUTONOMOUS
            </button>
            <button 
              onClick={() => setMode('human')}
              className={`
                flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold font-mono transition-all
                ${mode === 'human' ? 'bg-astro-cyan text-black shadow-[0_0_15px_rgba(0,224,255,0.4)]' : 'text-gray-500 hover:text-gray-300'}
              `}
            >
               <UserCheck size={14} /> HUMAN-IN-LOOP
            </button>
         </div>
      </div>

    </div>
  );
};