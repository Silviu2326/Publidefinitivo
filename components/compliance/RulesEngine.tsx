import React from 'react';
import { Settings, Clock, PhoneOff, Mic } from 'lucide-react';

export const RulesEngine: React.FC = () => {
  return (
    <div className="flex flex-col h-full">
      <div className="h-12 border-b border-white/10 flex items-center justify-between px-4 bg-[#0F0F0F]">
        <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
           <Settings size={14} /> Rules of Engagement
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8 custom-scrollbar">
         
         {/* Curfew */}
         <div className="space-y-3">
            <h4 className="text-[10px] text-gray-500 font-mono uppercase flex items-center gap-2">
               <Clock size={12} /> Curfew Settings (Local Time)
            </h4>
            <div className="grid grid-cols-2 gap-2">
               <div className="bg-white/5 border border-white/10 rounded p-2 text-center">
                  <label className="text-[9px] text-gray-500 block mb-1">START</label>
                  <div className="text-white font-mono text-sm">09:00 AM</div>
               </div>
               <div className="bg-white/5 border border-white/10 rounded p-2 text-center">
                  <label className="text-[9px] text-gray-500 block mb-1">STOP</label>
                  <div className="text-white font-mono text-sm">06:00 PM</div>
               </div>
            </div>
            <div className="flex items-center gap-2">
               <input type="checkbox" defaultChecked className="accent-astro-cyan bg-transparent" />
               <span className="text-[10px] text-gray-400 font-mono">Skip National Holidays</span>
            </div>
         </div>

         {/* Harassment Limits */}
         <div className="space-y-4">
            <h4 className="text-[10px] text-gray-500 font-mono uppercase flex items-center gap-2">
               <PhoneOff size={12} /> Frequency Caps
            </h4>
            
            <div className="space-y-1">
               <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                  <span>Calls / Week</span>
                  <span className="text-white">3</span>
               </div>
               <input type="range" min="1" max="10" defaultValue="3" className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-astro-cyan" />
            </div>

            <div className="space-y-1">
               <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                  <span>Emails / 48h</span>
                  <span className="text-white">1</span>
               </div>
               <input type="range" min="1" max="5" defaultValue="1" className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-astro-cyan" />
            </div>

            <div className="bg-astro-red/5 border border-astro-red/20 rounded p-2 text-[10px] text-astro-red font-mono leading-tight">
               Rule: If hangup &lt; 5s, wait 30 days before retry.
            </div>
         </div>

         {/* Call Recording */}
         <div className="space-y-3 pt-4 border-t border-white/5">
            <div className="flex justify-between items-center">
               <h4 className="text-[10px] text-gray-500 font-mono uppercase flex items-center gap-2">
                  <Mic size={12} /> Two-Party Consent
               </h4>
               <div className="w-8 h-4 bg-astro-cyan rounded-full relative cursor-pointer"><div className="absolute right-1 top-0.5 w-3 h-3 bg-black rounded-full"></div></div>
            </div>
            <p className="text-[10px] text-gray-500 italic">
               "This call may be recorded for quality..." played automatically.
            </p>
         </div>

      </div>
    </div>
  );
};