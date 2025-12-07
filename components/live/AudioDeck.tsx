import React from 'react';
import { CallCard } from './CallCard';
import { Sliders } from 'lucide-react';

export const AudioDeck: React.FC = () => {
  // Mock Active Calls
  const calls = [
    { id: '1', prospect: 'Juan Perez', company: 'Logistics Co', role: 'Ops Mgr', sentiment: 'neutral', duration: '02:14' },
    { id: '2', prospect: 'Sarah Miller', company: 'TechFlow', role: 'CTO', sentiment: 'positive', duration: '05:45' },
    { id: '3', prospect: 'Carlos Ruiz', company: 'Banco Uno', role: 'VP Sales', sentiment: 'negative', duration: '00:42' },
    { id: '4', prospect: 'Emily Chen', company: 'RetailGiant', role: 'Buyer', sentiment: 'neutral', duration: '01:20' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="h-12 border-b border-white/5 flex items-center justify-between px-6 bg-black/20">
         <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"/> Audio Deck (Live)
         </h2>
         <button className="text-gray-600 hover:text-white transition-colors">
            <Sliders size={14} />
         </button>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 xl:grid-cols-2 gap-6 custom-scrollbar">
         {calls.map(call => (
           <CallCard key={call.id} data={call} />
         ))}
      </div>
    </div>
  );
};