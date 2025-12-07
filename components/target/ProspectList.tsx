import React, { useState } from 'react';
import { Building2, Linkedin, Mail, Phone, ExternalLink, ChevronDown, CheckCircle2, User, Sparkles } from 'lucide-react';

const MOCK_PROSPECTS = [
  { 
    id: 1, name: 'LogisticsOne', location: 'Mexico City', employees: '500-1k', 
    tech: ['SAP', 'AWS'], badges: ['🔥 High Intent', '💼 Hiring VP Sales'], 
    logo: 'L', color: 'bg-blue-600',
    contacts: [
      { role: 'CTO', name: 'Roberto Alva', verified: true },
      { role: 'CEO', name: 'Maria Gonzalez', verified: true },
    ]
  },
  { 
    id: 2, name: 'FinTech Now', location: 'Bogota', employees: '200-500', 
    tech: ['Salesforce', 'Stripe'], badges: ['🛠 Uses Salesforce', '💰 Series B'], 
    logo: 'F', color: 'bg-purple-600',
    contacts: [
      { role: 'Head of Eng', name: 'James Smith', verified: true },
    ]
  },
  { 
    id: 3, name: 'HealthPlus', location: 'Sao Paulo', employees: '1k-5k', 
    tech: ['Oracle', 'Azure'], badges: ['🔥 High Intent'], 
    logo: 'H', color: 'bg-red-500',
    contacts: []
  },
  { 
    id: 4, name: 'EduGlobal', location: 'Madrid', employees: '50-200', 
    tech: ['HubSpot'], badges: ['💼 Hiring Devs'], 
    logo: 'E', color: 'bg-yellow-500',
    contacts: []
  },
];

export const ProspectList: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full">
      
      {/* Utility Bar */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-bold text-white font-mono">LIVE PREVIEW</h3>
        
        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all text-xs font-mono text-astro-cyan">
           <Sparkles size={14} />
           Lookalike Finder (Clone Best Clients)
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {MOCK_PROSPECTS.map(p => (
          <div 
            key={p.id} 
            className={`
               bg-white/5 border border-white/5 rounded-lg overflow-hidden transition-all duration-300
               ${expandedId === p.id ? 'ring-1 ring-astro-cyan bg-white/[0.07]' : 'hover:bg-white/[0.07]'}
            `}
          >
             {/* Card Header */}
             <div className="p-4 flex items-start gap-4 cursor-pointer" onClick={() => toggleExpand(p.id)}>
                <div className={`w-12 h-12 rounded flex items-center justify-center font-bold text-xl text-white ${p.color}`}>
                   {p.logo}
                </div>
                
                <div className="flex-1">
                   <div className="flex justify-between items-start">
                      <h4 className="text-white font-bold text-lg">{p.name}</h4>
                      <div className="flex items-center gap-2">
                         {p.badges.map((b, i) => (
                           <span key={i} className={`text-[10px] px-2 py-0.5 rounded font-mono ${b.includes('High Intent') ? 'bg-astro-red/20 text-astro-red' : 'bg-astro-cyan/10 text-astro-cyan'}`}>
                             {b}
                           </span>
                         ))}
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-4 mt-1 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><ExternalLink size={10} /> {p.location}</span>
                      <span>•</span>
                      <span>{p.employees}</span>
                      <span>•</span>
                      <div className="flex gap-1">
                        {p.tech.map(t => <span key={t} className="bg-black/40 px-1 rounded">{t}</span>)}
                      </div>
                   </div>
                </div>

                <button className={`text-gray-500 transition-transform duration-300 ${expandedId === p.id ? 'rotate-180' : ''}`}>
                   <ChevronDown size={20} />
                </button>
             </div>

             {/* Expanded Area: Persona Details */}
             <div className={`transition-[max-height] duration-300 ease-in-out overflow-hidden ${expandedId === p.id ? 'max-h-64' : 'max-h-0'}`}>
                <div className="p-4 pt-0 border-t border-white/5 bg-black/20">
                   <h5 className="text-[10px] font-mono text-gray-500 uppercase mb-3 mt-3">Identified Decision Makers</h5>
                   
                   <div className="grid grid-cols-2 gap-3">
                      {p.contacts.length > 0 ? p.contacts.map((c, i) => (
                        <div key={i} className="flex items-center gap-3 bg-white/5 p-2 rounded border border-white/5">
                           <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                              <User size={14} className="text-gray-400" />
                           </div>
                           <div className="flex-1">
                              <div className="text-xs text-white font-bold">{c.name}</div>
                              <div className="text-[10px] text-gray-400">{c.role}</div>
                           </div>
                           <div className="flex gap-1">
                              {c.verified && <CheckCircle2 size={12} className="text-astro-green" title="Verified" />}
                              <Linkedin size={12} className="text-blue-400" />
                              <Mail size={12} className="text-gray-500" />
                           </div>
                        </div>
                      )) : (
                        <div className="col-span-2 text-xs text-gray-500 italic py-2">Scanning for contacts...</div>
                      )}
                   </div>
                   
                   <button className="w-full mt-3 py-2 text-[10px] font-mono text-astro-cyan border border-astro-cyan/30 rounded hover:bg-astro-cyan/10 transition-colors">
                      VIEW FULL ORG CHART
                   </button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};