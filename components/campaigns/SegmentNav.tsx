import React, { useState } from 'react';
import { Folder, Users, ChevronRight, ChevronDown, Layers } from 'lucide-react';

interface SegmentNavProps {
  selected: string;
  onSelect: (id: string) => void;
}

export const SegmentNav: React.FC<SegmentNavProps> = ({ selected, onSelect }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ 'cmp1': true });

  const toggle = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const campaigns = [
    {
      id: 'cmp1',
      name: 'Logistics Mexico Q4',
      segments: [
        { id: 'seg1', name: 'Fleet Managers', focus: 'Fuel Savings' },
        { id: 'seg2', name: 'CFOs / Finance', focus: 'ROI & Leasing' },
        { id: 'seg3', name: 'SME Owners', focus: 'Ease of Use' },
      ]
    },
    {
      id: 'cmp2',
      name: 'Fintech Expansion BR',
      segments: [
        { id: 'seg4', name: 'CTOs', focus: 'API Security' },
        { id: 'seg5', name: 'Product Mgrs', focus: 'Time to Market' },
      ]
    }
  ];

  return (
    <div className="flex flex-col h-full p-4">
      <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
        <Layers size={14} className="text-astro-cyan" /> Campaign Context
      </h2>

      <div className="space-y-4 overflow-y-auto custom-scrollbar flex-1">
        {campaigns.map(cmp => (
          <div key={cmp.id}>
             <div 
               className="flex items-center gap-2 text-sm font-bold text-gray-200 cursor-pointer hover:text-white mb-2 group"
               onClick={() => toggle(cmp.id)}
             >
                {expanded[cmp.id] ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />}
                <Folder size={14} className="text-yellow-500 group-hover:brightness-110" />
                {cmp.name}
             </div>
             
             {expanded[cmp.id] && (
               <div className="ml-4 pl-4 border-l border-white/10 space-y-1">
                  {cmp.segments.map(seg => (
                    <div 
                      key={seg.id}
                      onClick={() => onSelect(`${cmp.name} / ${seg.name}`)}
                      className={`
                        cursor-pointer text-xs p-2 rounded flex flex-col gap-0.5 border border-transparent transition-all
                        ${selected.includes(seg.name) 
                          ? 'bg-astro-cyan/10 border-astro-cyan/30 text-white' 
                          : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}
                      `}
                    >
                       <div className="flex items-center gap-2">
                         <Users size={12} />
                         <span className="font-medium">{seg.name}</span>
                       </div>
                       <span className="text-[9px] font-mono opacity-60 pl-5">Focus: {seg.focus}</span>
                    </div>
                  ))}
               </div>
             )}
          </div>
        ))}
      </div>
    </div>
  );
};