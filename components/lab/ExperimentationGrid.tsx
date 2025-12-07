import React, { useState } from 'react';
import { LabMetricsBar } from './LabMetricsBar';
import { HypothesisBank } from './HypothesisBank';
import { MutationTree } from './MutationTree';
import { ObjectionRanking } from './ObjectionRanking';
import { SentimentLab } from './SentimentLab';

export const ExperimentationGrid: React.FC = () => {
  const [isSentimentOpen, setIsSentimentOpen] = useState(false);

  return (
    <div className="flex flex-col h-full w-full bg-astro-black relative overflow-hidden">
      
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none z-0"></div>

      {/* Top Bar */}
      <LabMetricsBar />

      {/* Main 3-Column Layout */}
      <div className="flex flex-1 overflow-hidden relative z-10 border-t border-white/5">
        
        {/* Left: Hypothesis Bank (20%) */}
        <div className="w-[20%] min-w-[240px] border-r border-white/5 bg-astro-dark/30 flex flex-col">
          <HypothesisBank />
        </div>

        {/* Center: Mutation Tree (60%) */}
        <div className="w-[60%] bg-black/20 flex flex-col relative overflow-hidden">
          <MutationTree />
        </div>

        {/* Right: Objection Ranking (20%) */}
        <div className="w-[20%] min-w-[240px] border-l border-white/5 bg-astro-dark/30 flex flex-col">
          <ObjectionRanking />
        </div>

      </div>

      {/* Bottom Overlay: Sentiment Lab */}
      <div className={`absolute bottom-0 left-0 right-0 z-30 transition-all duration-300 ease-out ${isSentimentOpen ? 'h-[280px]' : 'h-10'}`}>
         <SentimentLab isOpen={isSentimentOpen} onToggle={() => setIsSentimentOpen(!isSentimentOpen)} />
      </div>

    </div>
  );
};