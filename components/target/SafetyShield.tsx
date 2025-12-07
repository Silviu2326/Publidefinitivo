import React from 'react';
import { Shield, ChevronUp, AlertOctagon, Upload, Link } from 'lucide-react';

interface SafetyShieldProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const SafetyShield: React.FC<SafetyShieldProps> = ({ isOpen, onToggle }) => {
  return (
    <div className={`
       h-full w-full bg-[#080808] border-t border-astro-red/30 flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.8)]
    `}>
       
       {/* Tab Handle */}
       <div 
         onClick={onToggle}
         className="h-10 bg-astro-red/10 border-b border-astro-red/10 flex items-center justify-between px-6 cursor-pointer hover:bg-astro-red/20 transition-colors"
       >
          <div className="flex items-center gap-2 text-astro-red text-xs font-bold font-mono uppercase tracking-widest">
             <Shield size={14} /> Safety Shield Protocol
          </div>
          <ChevronUp size={16} className={`text-astro-red transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
       </div>

       {/* Content Area */}
       <div className="flex-1 p-8 grid grid-cols-3 gap-8 overflow-y-auto">
          
          {/* Column 1: Blacklist & CRM */}
          <div className="space-y-4">
             <h3 className="text-sm font-bold text-gray-300 flex items-center gap-2">
               <Link size={14} /> Exclusion Sources
             </h3>
             <div className="bg-white/5 border border-white/10 rounded p-4 space-y-3">
                <div className="flex items-center justify-between">
                   <span className="text-xs text-gray-400">Sync Closed-Won (CRM)</span>
                   <div className="w-8 h-4 bg-astro-green rounded-full relative cursor-pointer"><div className="absolute right-1 top-0.5 w-3 h-3 bg-black rounded-full"></div></div>
                </div>
                <div className="flex items-center justify-between">
                   <span className="text-xs text-gray-400">Active Deals (Pipeline)</span>
                   <div className="w-8 h-4 bg-gray-600 rounded-full relative cursor-pointer"><div className="absolute left-1 top-0.5 w-3 h-3 bg-black rounded-full"></div></div>
                </div>
                <button className="w-full py-2 border border-dashed border-gray-600 rounded text-xs text-gray-500 hover:text-white hover:border-white transition-colors flex items-center justify-center gap-2">
                   <Upload size={12} /> Upload CSV Blacklist
                </button>
             </div>
          </div>

          {/* Column 2: Competitor Detection */}
          <div className="space-y-4">
             <h3 className="text-sm font-bold text-gray-300 flex items-center gap-2">
               <AlertOctagon size={14} /> Competitor Shield
             </h3>
             <div className="bg-white/5 border border-white/10 rounded p-4">
                <label className="text-[10px] text-gray-500 uppercase font-mono mb-2 block">Enter Main Competitors</label>
                <textarea 
                  className="w-full bg-black/40 border border-white/10 rounded p-2 text-xs text-white h-20 focus:border-astro-red outline-none resize-none mb-2"
                  placeholder="e.g. competitor.com, rival.io"
                />
                <div className="flex items-center gap-2 text-[10px] text-astro-cyan bg-astro-cyan/10 p-2 rounded">
                   <span className="animate-pulse">●</span> AI detected 15 subsidiaries. Auto-blocking?
                </div>
             </div>
          </div>

          {/* Column 3: Frequency Rules */}
          <div className="space-y-4">
             <h3 className="text-sm font-bold text-gray-300">Touch Limits</h3>
             <div className="bg-white/5 border border-white/10 rounded p-4 space-y-4">
                <div className="space-y-1">
                   <label className="text-[10px] text-gray-500 uppercase">Global Frequency Cap</label>
                   <select className="w-full bg-black/40 text-xs text-white p-2 rounded border border-white/10">
                      <option>Max 1 contact per 3 months</option>
                      <option>Max 1 contact per month</option>
                   </select>
                </div>
                <div className="flex gap-2">
                   <input type="checkbox" defaultChecked className="accent-astro-red mt-0.5" />
                   <span className="text-xs text-gray-400">Never contact same domain if marked "Not Interested" within 6 months.</span>
                </div>
             </div>
          </div>

       </div>

    </div>
  );
};