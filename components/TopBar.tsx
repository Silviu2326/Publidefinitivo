import React from 'react';
import { TrendingUp, Activity, DollarSign, Cpu } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';
import { KillSwitch } from './KillSwitch';

interface TopBarProps {
  revenue: number;
  isKilled: boolean;
  onKill: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ revenue, isKilled, onKill }) => {
  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="h-20 bg-astro-black/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-40 w-full">
      
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-astro-cyan/20 rounded border border-astro-cyan flex items-center justify-center">
          <Cpu size={18} className="text-astro-cyan" />
        </div>
        <div>
          <h1 className="text-white font-bold tracking-tight leading-none">ASTRO</h1>
          <span className="text-[10px] text-astro-cyan/80 tracking-[0.2em] font-mono">MISSION CONTROL</span>
        </div>
      </div>

      {/* Metrics Deck */}
      <div className={`flex items-center gap-8 transition-opacity duration-500 ${isKilled ? 'opacity-20 blur-sm' : 'opacity-100'}`}>
        
        {/* Revenue */}
        <div className="group relative">
           <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider mb-1">Revenue Today</div>
           <div className="flex items-baseline gap-2">
              <span className="text-2xl font-mono font-bold text-white tracking-tighter">
                <AnimatedNumber value={revenue} format={formatCurrency} />
              </span>
              <span className="text-xs text-astro-green flex items-center font-mono">
                <TrendingUp size={12} className="mr-1" /> 12%
              </span>
           </div>
        </div>

        {/* Forecast */}
        <div className="hidden md:block">
           <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider mb-1">EOM Forecast</div>
           <div className="text-xl font-mono font-bold text-gray-300 tracking-tighter">
              <AnimatedNumber value={340000} format={formatCurrency} />
           </div>
        </div>

        {/* ROI */}
        <div className="hidden lg:block border-l border-white/10 pl-8">
           <div className="text-[10px] uppercase text-gray-500 font-mono tracking-wider mb-1">Real-Time ROI</div>
           <div className="text-xl font-mono font-bold text-astro-green tracking-tighter flex items-center gap-1">
              <Activity size={16} /> 4.5x
           </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col items-end mr-4">
          <span className="text-[10px] text-gray-500 font-mono">UPTIME</span>
          <span className="text-xs font-mono text-astro-cyan">14d 02h 12m</span>
        </div>
        <KillSwitch onTrigger={onKill} isTriggered={isKilled} />
      </div>
    </div>
  );
};