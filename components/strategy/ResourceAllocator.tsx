import React from 'react';
import { DollarSign, RefreshCw } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';

interface Props {
  budget: number;
  setBudget: (b: number) => void;
  channels: number[];
}

export const ResourceAllocator: React.FC<Props> = ({ budget, setBudget, channels }) => {
  
  // Calculate segments based on channels
  const totalMix = channels.reduce((a, b) => a + b, 0) || 1;
  const pPhone = (channels[0] / totalMix) * 100;
  const pEmail = (channels[1] / totalMix) * 100;
  const pSocial = (channels[2] / totalMix) * 100;
  const pVideo = (channels[3] / totalMix) * 100;

  // CSS Conic Gradient for Pie Chart
  const pieGradient = `conic-gradient(
    #00E0FF 0% ${pPhone}%, 
    #FACC15 ${pPhone}% ${pPhone + pEmail}%, 
    #3B82F6 ${pPhone + pEmail}% ${pPhone + pEmail + pSocial}%, 
    #A855F7 ${pPhone + pEmail + pSocial}% 100%
  )`;

  return (
    <div className="flex flex-col md:flex-row gap-12 items-center">
      
      {/* Budget Input */}
      <div className="flex-1 space-y-6">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <DollarSign size={16} className="text-astro-green" /> RESOURCE ALLOCATION
        </h3>

        <div className="bg-black/30 border border-astro-green/30 p-6 rounded-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 p-2 opacity-10">
              <DollarSign size={100} />
           </div>
           
           <label className="text-xs text-astro-green uppercase font-mono mb-2 block">Daily Spend Cap</label>
           <div className="flex items-baseline gap-2">
             <span className="text-3xl text-astro-green font-mono">$</span>
             <input 
               type="number" 
               value={budget} 
               onChange={(e) => setBudget(Number(e.target.value))}
               className="bg-transparent text-5xl font-mono text-white focus:outline-none w-48 border-b border-white/10 focus:border-astro-green transition-all"
             />
             <span className="text-xl text-gray-500 font-mono">/ day</span>
           </div>
        </div>

        <div className="flex items-center gap-4">
           <div className="relative inline-flex items-center cursor-pointer group">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-astro-green"></div>
              <span className="ml-3 text-sm font-medium text-gray-300 flex items-center gap-2">
                <RefreshCw size={14} /> Auto-Reinvest Profits
              </span>
           </div>
        </div>
      </div>

      {/* Pie Visualization */}
      <div className="w-64 flex flex-col items-center">
        <div className="relative w-40 h-40 rounded-full shadow-2xl mb-6" style={{ background: pieGradient }}>
           {/* Inner donut hole */}
           <div className="absolute inset-4 bg-astro-black rounded-full flex items-center justify-center flex-col">
              <span className="text-[10px] text-gray-500 uppercase">Est. Cost</span>
              <span className="text-lg font-mono font-bold text-white">
                <AnimatedNumber value={budget * 30} format={(v) => `$${(v/1000).toFixed(1)}k`} />
              </span>
              <span className="text-[9px] text-gray-600">/mo</span>
           </div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs font-mono">
           <LegendItem color="bg-astro-cyan" label="VOICE (VoIP)" value={pPhone} />
           <LegendItem color="bg-yellow-400" label="EMAIL DATA" value={pEmail} />
           <LegendItem color="bg-blue-500" label="SOCIAL ADS" value={pSocial} />
           <LegendItem color="bg-purple-500" label="COMPUTE" value={pVideo} />
        </div>
      </div>

    </div>
  );
};

const LegendItem = ({ color, label, value }: any) => (
  <div className="flex items-center gap-2">
    <div className={`w-2 h-2 rounded-full ${color}`} />
    <span className="text-gray-400">{label}</span>
    <span className="text-white ml-auto">{Math.round(value)}%</span>
  </div>
);