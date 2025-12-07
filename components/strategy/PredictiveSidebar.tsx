import React from 'react';
import { Target, Users, DollarSign, Activity } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';

interface Props {
  velocity: number;
  tonality: number;
  budget: number;
  channels: number[];
}

export const PredictiveSidebar: React.FC<Props> = ({ velocity, tonality, budget, channels }) => {
  
  // Fake Simulation Logic
  const riskFactor = Math.max(0, (velocity - 60) / 100);
  const efficiency = (channels[0] * 1.5 + channels[1] * 0.8 + channels[2] * 1.2 + channels[3] * 1.0) / 300;
  
  const leads = Math.floor(budget * (2 + efficiency) * (velocity / 50));
  const meetings = Math.floor(leads * 0.04 * (tonality > 80 ? 1.2 : 0.9)); // Aggressive gets more meetings but maybe less conversion
  const revenue = meetings * 1500; // $1.5k LTV assumption
  const probability = Math.min(98, Math.max(12, 85 - (riskFactor * 100) + (budget / 100)));

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="h-full flex flex-col p-6">
      <div className="text-xs font-mono text-gray-500 tracking-widest mb-8 uppercase flex items-center gap-2">
         <Activity size={14} className="text-astro-cyan animate-pulse" /> Simulation (30 Days)
      </div>

      <div className="space-y-8 flex-1">
        
        <Metric 
          label="Leads Contacted" 
          value={leads} 
          icon={Users} 
          color="text-white"
        />

        <Metric 
          label="Projected Meetings" 
          value={meetings} 
          icon={Target} 
          color="text-yellow-400"
        />

        <Metric 
          label="Estimated Revenue" 
          value={revenue} 
          icon={DollarSign} 
          color="text-astro-green"
          isCurrency
        />

        <div className="pt-8 border-t border-white/10">
          <div className="flex justify-between items-end mb-2">
             <span className="text-sm text-gray-400">Success Probability</span>
             <span className={`text-3xl font-bold font-mono ${probability > 70 ? 'text-astro-green' : 'text-astro-red'}`}>
               {Math.round(probability)}%
             </span>
          </div>
          <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
             <div 
               className={`h-full transition-all duration-500 ${probability > 70 ? 'bg-astro-green' : 'bg-astro-red'}`} 
               style={{ width: `${probability}%` }}
             />
          </div>
          {probability < 50 && (
             <div className="mt-2 text-xs text-astro-red bg-astro-red/10 p-2 rounded border border-astro-red/20">
               ⚠️ High risk of market burnout. Reduce velocity or increase budget.
             </div>
          )}
        </div>

      </div>

      {/* Mini Log */}
      <div className="mt-auto h-40 bg-black/40 rounded border border-white/5 p-3 font-mono text-[10px] text-gray-500 overflow-hidden">
         <div className="mb-2 text-gray-300 border-b border-white/5 pb-1">SIMULATION LOG</div>
         <div className="space-y-1 opacity-70">
           <p>{'>'} Initializing predictive models...</p>
           <p>{'>'} Analyzing target density in LATAM...</p>
           <p>{'>'} Calculating channel saturation...</p>
           <p>{'>'} Burn rate optimal.</p>
           <p className="text-astro-cyan">{'>'} Ready for launch.</p>
         </div>
      </div>
    </div>
  );
};

const Metric = ({ label, value, icon: Icon, color, isCurrency }: any) => (
  <div>
    <div className="flex items-center gap-2 mb-1 text-gray-500 text-xs uppercase font-mono tracking-wider">
      <Icon size={12} /> {label}
    </div>
    <div className={`text-3xl font-mono font-bold ${color}`}>
       <AnimatedNumber 
         value={value} 
         format={isCurrency ? (v) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v) : undefined} 
        />
    </div>
  </div>
);