import React from 'react';
import { Volume2, MessageSquare, Zap, Activity } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';

export const LiveMetricsBar: React.FC = () => {
  return (
    <div className="h-12 bg-black/80 backdrop-blur-md flex items-center justify-between px-6 z-20">
      
      <div className="flex items-center gap-2">
         <div className="w-2 h-2 rounded-full bg-astro-green animate-pulse"></div>
         <span className="text-[10px] font-mono text-astro-green tracking-widest uppercase">Live Ops Studio</span>
      </div>

      <div className="flex items-center gap-8">
        
        {/* Active Calls */}
        <MetricItem 
           icon={Volume2} 
           value={342} 
           label="Active Calls" 
           color="text-astro-cyan"
           animate 
        />

        {/* Active Chats */}
        <MetricItem 
           icon={MessageSquare} 
           value={1205} 
           label="Active Chats" 
           color="text-yellow-400" 
        />

        {/* Latency */}
        <MetricItem 
           icon={Zap} 
           value={320} 
           label="Avg Latency (ms)" 
           color="text-gray-400"
           suffix="ms" 
        />

        {/* Sentiment */}
        <div className="flex items-center gap-2 border-l border-white/10 pl-6">
           <Activity size={14} className="text-gray-500" />
           <span className="text-xs text-gray-400 font-mono">Global Sentiment</span>
           <span className="text-sm">😐</span>
        </div>

      </div>
      
      <div className="text-[10px] font-mono text-gray-600">
         SERVER: US-EAST-1
      </div>

    </div>
  );
};

const MetricItem = ({ icon: Icon, value, label, color, suffix, animate }: any) => (
  <div className="flex items-center gap-3">
    <Icon size={14} className={color} />
    <div className="flex items-baseline gap-1.5">
       <span className={`font-mono font-bold text-sm text-gray-200 ${animate ? 'animate-pulse' : ''}`}>
         <AnimatedNumber value={value} />
         {suffix}
       </span>
       <span className="text-[10px] text-gray-500 uppercase font-mono hidden xl:inline-block">{label}</span>
    </div>
  </div>
);