import React from 'react';
import { Globe, Users, Filter } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';

export const MarketScope: React.FC<{ currentCount: number }> = ({ currentCount }) => {
  return (
    <div className="h-full flex items-center px-8 gap-12">
      
      {/* Horizontal Funnel */}
      <div className="flex-1 flex flex-col justify-center h-full max-w-4xl">
         <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
           <Filter size={12} className="text-astro-cyan" /> Market Penetration Radar
         </h3>
         
         {/* Bars Container */}
         <div className="flex flex-col gap-3">
            
            {/* TAM */}
            <div className="group">
               <div className="flex justify-between text-[10px] text-gray-500 font-mono mb-1 uppercase">
                 <span>Total Addressable Market (TAM)</span>
                 <span>1.5M Entities</span>
               </div>
               <div className="w-full h-2 bg-gray-800 rounded-sm overflow-hidden relative">
                  <div className="absolute inset-0 bg-gray-700 w-full" />
               </div>
            </div>

            {/* SAM */}
            <div className="group">
               <div className="flex justify-between text-[10px] text-gray-500 font-mono mb-1 uppercase">
                 <span className="text-blue-400">Serviceable Market (LATAM)</span>
                 <span className="text-blue-400">50k Entities</span>
               </div>
               <div className="w-[80%] h-3 bg-gray-800 rounded-sm overflow-hidden relative">
                  <div className="absolute inset-0 bg-blue-500 w-[60%] animate-pulse" />
               </div>
            </div>

            {/* Target */}
            <div className="group">
               <div className="flex justify-between text-[10px] font-mono mb-1 uppercase">
                 <span className="text-astro-green font-bold">Current Target Selection</span>
                 <span className="text-astro-green font-bold">
                   <AnimatedNumber value={currentCount} /> Entities
                 </span>
               </div>
               <div className="w-[60%] h-4 bg-gray-800 rounded-sm overflow-hidden relative border border-astro-green/30 shadow-[0_0_15px_rgba(0,255,148,0.2)]">
                  {/* Dynamic width based on random factor for demo */}
                  <div className="absolute inset-0 bg-astro-green w-[15%] transition-all duration-500" />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.8),transparent)] w-full animate-[scan_2s_linear_infinite] opacity-30" />
               </div>
            </div>
         </div>
      </div>

      {/* Mini Heatmap */}
      <div className="w-64 h-32 bg-black/40 border border-white/5 rounded-lg relative overflow-hidden hidden lg:block group">
         <div className="absolute inset-0 opacity-30 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-cover bg-no-repeat bg-center invert filter brightness-50 contrast-200"></div>
         
         {/* Hotspots */}
         <div className="absolute top-[40%] left-[25%] w-16 h-16 bg-astro-green/20 rounded-full blur-xl animate-pulse"></div>
         <div className="absolute top-[50%] left-[32%] w-10 h-10 bg-astro-cyan/20 rounded-full blur-lg"></div>

         {/* Overlay Info */}
         <div className="absolute bottom-2 left-2 text-[10px] font-mono text-gray-400">
            <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-astro-green rounded-full"></span> Mexico DF: 1,200</div>
            <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-astro-cyan rounded-full"></span> Bogota: 800</div>
         </div>
         
         <div className="absolute top-2 right-2 text-xs font-bold text-white bg-black/60 px-2 py-1 rounded backdrop-blur-sm border border-white/10">
           2.4% Saturation
         </div>
      </div>

    </div>
  );
};