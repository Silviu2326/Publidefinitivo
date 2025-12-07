import React from 'react';
import { TrendingUp, Activity, AlertTriangle, Target } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';

export const ForecastOracle: React.FC = () => {
  const onTrack = true; // Toggle to test red state

  return (
    <div className={`h-full w-full flex relative overflow-hidden transition-colors duration-1000 ${!onTrack ? 'bg-astro-red/5' : ''}`}>
      
      {/* Chart Area */}
      <div className="flex-1 p-6 relative">
         <div className="flex justify-between items-start mb-2 relative z-20">
            <div>
               <h2 className="text-sm font-bold text-white font-mono uppercase tracking-widest flex items-center gap-2">
                 <Target size={16} className="text-astro-green" /> Autonomous Forecast
               </h2>
               <p className="text-xs text-gray-500 mt-1">Confidence Interval: 95%</p>
            </div>
            {!onTrack && (
              <div className="flex items-center gap-2 text-astro-red border border-astro-red/30 bg-astro-red/10 px-3 py-1 rounded">
                 <AlertTriangle size={14} />
                 <span className="text-xs font-bold font-mono">QUOTA RISK DETECTED</span>
              </div>
            )}
         </div>

         {/* SVG Chart */}
         <div className="absolute inset-0 top-16 bottom-4 left-6 right-6">
            <svg className="w-full h-full" preserveAspectRatio="none">
               {/* Grid Lines */}
               <line x1="0" y1="20%" x2="100%" y2="20%" stroke="#333" strokeDasharray="4 4" strokeWidth="0.5" />
               <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#333" strokeDasharray="4 4" strokeWidth="0.5" />
               <line x1="0" y1="80%" x2="100%" y2="80%" stroke="#333" strokeDasharray="4 4" strokeWidth="0.5" />

               {/* Cone of Uncertainty (Area) */}
               <path 
                 d="M0,80 Q50,70 100,50 L100,20 Q50,50 0,80 Z" 
                 fill="url(#coneGradient)" 
                 opacity="0.2" 
               />
               
               {/* Quota Line (Dotted Gray) */}
               <path 
                 d="M0,80 Q50,60 100,40" 
                 fill="none" 
                 stroke="#666" 
                 strokeWidth="2" 
                 strokeDasharray="5 5"
               />

               {/* AI Prediction (Solid Green) */}
               <path 
                 d="M0,80 Q50,65 100,45" 
                 fill="none" 
                 stroke="#00FF94" 
                 strokeWidth="3"
                 className="drop-shadow-[0_0_10px_rgba(0,255,148,0.5)]" 
               />
               
               {/* Definitions */}
               <defs>
                 <linearGradient id="coneGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                   <stop offset="0%" stopColor="#00FF94" stopOpacity="0.1" />
                   <stop offset="100%" stopColor="#00FF94" stopOpacity="0.5" />
                 </linearGradient>
               </defs>
            </svg>

            {/* Labels */}
            <div className="absolute top-[35%] right-0 text-astro-green text-xs font-mono font-bold">Projected $380k</div>
            <div className="absolute top-[30%] right-0 text-gray-500 text-[10px] font-mono transform -translate-y-full">Quota $350k</div>
         </div>
      </div>

      {/* KPI Cards (Right Side) */}
      <div className="w-80 border-l border-white/5 bg-black/20 flex flex-col justify-center p-6 space-y-6">
         
         {/* Metric 1 */}
         <div>
            <div className="text-[10px] text-gray-500 font-mono uppercase mb-1">Pipeline Probability</div>
            <div className="text-3xl font-mono font-bold text-astro-cyan">
               <AnimatedNumber value={78} />%
            </div>
            <div className="w-full h-1 bg-gray-800 rounded-full mt-2">
               <div className="w-[78%] h-full bg-astro-cyan rounded-full shadow-[0_0_10px_#00E0FF]" />
            </div>
         </div>

         {/* Metric 2 */}
         <div>
            <div className="text-[10px] text-gray-500 font-mono uppercase mb-1">Deal Velocity</div>
            <div className="text-3xl font-mono font-bold text-white flex items-baseline gap-1">
               <AnimatedNumber value={12} /> <span className="text-sm text-gray-400 font-normal">days</span>
            </div>
            <div className="text-[10px] text-astro-green flex items-center gap-1">
               <TrendingUp size={10} /> 15% faster vs avg
            </div>
         </div>

         {/* Metric 3 */}
         <div>
            <div className="text-[10px] text-gray-500 font-mono uppercase mb-1">Gap to Goal</div>
            <div className={`text-xl font-mono font-bold ${onTrack ? 'text-astro-green' : 'text-astro-red'}`}>
               {onTrack ? '+' : '-'}$<AnimatedNumber value={30000} />
            </div>
         </div>

      </div>
    </div>
  );
};