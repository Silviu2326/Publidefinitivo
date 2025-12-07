import React, { useState } from 'react';
import { SmartInput } from './SmartInput';
import { BehaviorEngine } from './BehaviorEngine';
import { ResourceAllocator } from './ResourceAllocator';
import { PredictiveSidebar } from './PredictiveSidebar';
import { LaunchModal } from './LaunchModal';

export const StrategyBuilder: React.FC = () => {
  const [velocity, setVelocity] = useState(30); // 0-100
  const [tonality, setTonality] = useState(50); // 0 (Consultative) - 100 (Aggressive)
  const [channels, setChannels] = useState([70, 40, 20, 10]); // Phone, Email, LinkedIn, Video
  const [budget, setBudget] = useState(500);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex h-full w-full bg-astro-black text-gray-200 font-sans overflow-hidden">
      
      {/* Left: Main Configuration */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto custom-scrollbar">
        
        {/* Header Title */}
        <div className="px-8 py-6 border-b border-white/5">
           <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
             <span className="text-astro-cyan">///</span> STRATEGY BUILDER
           </h1>
           <p className="text-gray-500 text-sm mt-1">Define autonomous mission parameters using natural language.</p>
        </div>

        {/* 1. Semantic Input */}
        <div className="p-8 pb-4">
          <SmartInput />
        </div>

        {/* 2. Behavior Engine */}
        <div className="px-8 py-6 border-t border-white/5">
          <BehaviorEngine 
            velocity={velocity} setVelocity={setVelocity}
            tonality={tonality} setTonality={setTonality}
            channels={channels} setChannels={setChannels}
          />
        </div>

        {/* 3. Resources */}
        <div className="px-8 py-6 border-t border-white/5 bg-white/[0.02]">
          <ResourceAllocator 
             budget={budget} 
             setBudget={setBudget} 
             channels={channels}
          />
        </div>

        {/* Footer Action */}
        <div className="mt-auto px-8 py-6 border-t border-white/10 flex justify-end gap-4 bg-astro-black/50 sticky bottom-0 backdrop-blur-md">
           <button className="px-6 py-3 rounded border border-white/10 hover:bg-white/5 text-gray-400 font-mono text-sm transition-colors">
             SAVE DRAFT
           </button>
           <button 
             onClick={() => setIsModalOpen(true)}
             className="px-8 py-3 bg-astro-green hover:bg-emerald-400 text-black font-bold font-mono tracking-wide rounded shadow-[0_0_20px_rgba(0,255,148,0.3)] transition-all transform hover:scale-105"
           >
             LAUNCH MISSION 🚀
           </button>
        </div>
      </div>

      {/* Right: Predictive Simulator */}
      <div className="w-[360px] border-l border-white/10 bg-black/40 backdrop-blur-md">
        <PredictiveSidebar 
          velocity={velocity} 
          tonality={tonality} 
          budget={budget} 
          channels={channels}
        />
      </div>

      {isModalOpen && <LaunchModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};