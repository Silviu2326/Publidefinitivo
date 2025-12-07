import React, { useState } from 'react';
import { DataFeed } from './DataFeed';
import { NeuralGraph } from './NeuralGraph';
import { TuringSimulator } from './TuringSimulator';
import { Shield, BrainCircuit } from 'lucide-react';

export const KnowledgeBase: React.FC = () => {
  const [graphData, setGraphData] = useState<any>({
    nodes: [
      { id: 'Product', group: 'core', val: 20 },
      { id: 'Pricing', group: 'feature', val: 10 },
      { id: 'Objections', group: 'risk', val: 15 },
      { id: 'Enterprise', group: 'feature', val: 8 },
    ],
    links: [
      { source: 'Product', target: 'Pricing' },
      { source: 'Product', target: 'Objections' },
      { source: 'Pricing', target: 'Enterprise' },
    ]
  });

  const [confidenceScore, setConfidenceScore] = useState(65);

  // Function called when user "Teaches" the AI in the Turing Simulator
  const handleRewire = () => {
    // Simulate neural plasticity
    const newNodes = [...graphData.nodes, { id: 'Fidelity Discount', group: 'benefit', val: 12 }];
    const newLinks = [...graphData.links, { source: 'Objections', target: 'Fidelity Discount' }];
    setGraphData({ nodes: newNodes, links: newLinks });
    setConfidenceScore(prev => Math.min(99, prev + 15));
  };

  return (
    <div className="flex flex-col h-full w-full bg-astro-black relative overflow-hidden">
      
      {/* Header */}
      <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-black/40 backdrop-blur-sm z-20">
        <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
           <BrainCircuit className="text-astro-cyan" /> KNOWLEDGE INGESTION NODE
        </h1>
        <div className="flex items-center gap-4">
           <div className="text-xs font-mono text-gray-500">NEURAL PLASTICITY: <span className="text-astro-green">ACTIVE</span></div>
        </div>
      </div>

      {/* Main 3-Column Layout */}
      <div className="flex flex-1 overflow-hidden relative z-10">
        
        {/* Left: Data Feed (30%) */}
        <div className="w-[30%] border-r border-white/5 bg-astro-dark/30 flex flex-col">
          <DataFeed />
        </div>

        {/* Center: Neural Graph (40%) */}
        <div className="w-[40%] relative bg-gradient-to-b from-black via-[#050505] to-black">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
          <NeuralGraph data={graphData} />
        </div>

        {/* Right: Turing Simulator (30%) */}
        <div className="w-[30%] border-l border-white/5 bg-astro-dark/30 flex flex-col">
          <TuringSimulator onRewire={handleRewire} />
        </div>

      </div>

      {/* Bottom Bar: Guardrails */}
      <div className="h-16 border-t border-white/10 bg-black flex items-center justify-between px-8 z-20">
         <div className="flex items-center gap-4 flex-1">
            <Shield size={18} className="text-astro-red" />
            <div className="flex flex-col">
               <span className="text-[10px] uppercase text-gray-500 font-mono">Guardrails (Forbidden Terms)</span>
               <input 
                 type="text" 
                 placeholder="Enter prohibited words (e.g., 'CompetitorX', 'Guarantee')..."
                 className="bg-transparent border-b border-white/10 text-sm text-white focus:outline-none focus:border-astro-red w-96 placeholder-gray-700"
               />
            </div>
         </div>

         <div className="flex items-center gap-6">
            <div className="text-right">
               <div className="text-[10px] uppercase text-gray-500 font-mono">Confidence Score</div>
               <div className={`text-2xl font-mono font-bold ${confidenceScore > 85 ? 'text-astro-green' : 'text-yellow-500'}`}>
                 {confidenceScore}%
               </div>
            </div>
            
            <button 
              disabled={confidenceScore < 85}
              className={`
                px-6 py-2 rounded font-mono font-bold tracking-wide transition-all
                ${confidenceScore >= 85 
                  ? 'bg-astro-green text-black hover:scale-105 shadow-[0_0_20px_rgba(0,255,148,0.4)]' 
                  : 'bg-gray-800 text-gray-500 cursor-not-allowed opacity-50'}
              `}
            >
              PUBLISH TO PROD 🧠
            </button>
         </div>
      </div>

    </div>
  );
};