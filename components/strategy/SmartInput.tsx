import React, { useState, useEffect } from 'react';
import { Target, MapPin, Package, Cpu } from 'lucide-react';

export const SmartInput: React.FC = () => {
  const [text, setText] = useState('');
  const [entities, setEntities] = useState({
    target: 'Unknown',
    geo: 'Global',
    offer: 'General Outreach'
  });

  // Simple mock NLP logic
  useEffect(() => {
    const lowerText = text.toLowerCase();
    
    let newTarget = 'Unknown';
    if (lowerText.includes('bank')) newTarget = 'Financial Sector';
    else if (lowerText.includes('doctor') || lowerText.includes('health')) newTarget = 'Healthcare Providers';
    else if (lowerText.includes('saas') || lowerText.includes('startup')) newTarget = 'Tech Startups';
    
    let newGeo = 'Global';
    if (lowerText.includes('brazil') || lowerText.includes('chile')) newGeo = 'LATAM South (BR, CL)';
    else if (lowerText.includes('usa') || lowerText.includes('us')) newGeo = 'North America';
    else if (lowerText.includes('spain') || lowerText.includes('europe')) newGeo = 'EMEA (Spain)';

    let newOffer = 'General Outreach';
    if (lowerText.includes('cybershield')) newOffer = 'CyberShield Enterprise';
    else if (lowerText.includes('loan')) newOffer = 'Commercial Lending';
    
    setEntities({ target: newTarget, geo: newGeo, offer: newOffer });
  }, [text]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <label className="text-xs font-mono text-astro-cyan uppercase tracking-widest mb-2 block">
          Mission Objective (Smart Prompt)
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g., Sell CyberShield Pro to Banks in Brazil and Chile with a budget of $500..."
          className="w-full bg-astro-dim/50 border border-white/10 rounded-lg p-4 text-xl md:text-2xl text-white placeholder-gray-600 focus:outline-none focus:border-astro-cyan/50 focus:ring-1 focus:ring-astro-cyan/50 transition-all min-h-[120px] resize-none font-light"
        />
        <Cpu className="absolute top-10 right-4 text-astro-cyan/30 animate-pulse" size={20} />
      </div>

      {/* Entity Cards */}
      <div className="flex gap-4 flex-wrap">
        <EntityCard 
          icon={Target} 
          label="TARGET AUDIENCE" 
          value={text ? entities.target : 'Waiting for input...'} 
          active={text.length > 0 && entities.target !== 'Unknown'}
        />
        <EntityCard 
          icon={MapPin} 
          label="GEO REGION" 
          value={text ? entities.geo : 'Waiting for input...'} 
          active={text.length > 0 && entities.geo !== 'Global'}
        />
        <EntityCard 
          icon={Package} 
          label="OFFER / PRODUCT" 
          value={text ? entities.offer : 'Waiting for input...'} 
          active={text.length > 0 && entities.offer !== 'General Outreach'}
        />
      </div>
    </div>
  );
};

const EntityCard = ({ icon: Icon, label, value, active }: any) => (
  <div className={`
    flex items-center gap-3 p-3 rounded border transition-all duration-300 min-w-[200px]
    ${active 
      ? 'bg-astro-cyan/10 border-astro-cyan/40 shadow-[0_0_15px_rgba(0,224,255,0.1)]' 
      : 'bg-white/5 border-white/5 text-gray-500'}
  `}>
    <div className={`p-2 rounded ${active ? 'bg-astro-cyan/20 text-astro-cyan' : 'bg-gray-800'}`}>
      <Icon size={16} />
    </div>
    <div>
      <div className="text-[10px] font-mono uppercase tracking-wider opacity-70">{label}</div>
      <div className={`font-medium text-sm ${active ? 'text-white' : 'text-gray-500'}`}>{value}</div>
    </div>
  </div>
);