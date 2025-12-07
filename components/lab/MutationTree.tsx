import React, { useState } from 'react';
import { GitCommit, GitBranch, ArrowRight, X } from 'lucide-react';

interface Node {
  id: string;
  label: string;
  type: 'root' | 'variant' | 'mutation' | 'live';
  status: 'active' | 'dead' | 'winner';
  traffic: number; // 0-100 thickness
  x: number;
  y: number;
  parentId?: string;
  details?: {
    original: string;
    mutation: string;
    result: string;
    insight: string;
  }
}

const NODES: Node[] = [
  { id: 'root', label: 'Base Script (Human)', type: 'root', status: 'active', traffic: 100, x: 50, y: 300 },
  
  // Branch 1 (Top)
  { id: 'v1', label: 'Variant A', type: 'variant', status: 'dead', traffic: 20, x: 250, y: 150, parentId: 'root' },
  { id: 'm1', label: 'Aggressive Subject', type: 'mutation', status: 'dead', traffic: 10, x: 450, y: 150, parentId: 'v1', 
    details: { original: 'Quick Question', mutation: 'URGENT: Your Account', result: '+80% Open, +40% Spam', insight: 'Aggression triggers spam filters.' } 
  },
  
  // Branch 2 (Bottom)
  { id: 'v2', label: 'Variant B', type: 'variant', status: 'active', traffic: 80, x: 250, y: 450, parentId: 'root' },
  { id: 'm2', label: 'Recruitment Hook', type: 'mutation', status: 'winner', traffic: 80, x: 450, y: 450, parentId: 'v2',
    details: { original: 'Hope you are well', mutation: 'Saw you are hiring devs', result: '+12% Reply Rate', insight: 'Relevance to hiring needs beats generic courtesy.' }
  },
  
  // Sub-branch of V2
  { id: 'v2.1', label: 'Variant B.1', type: 'variant', status: 'active', traffic: 60, x: 650, y: 400, parentId: 'm2' },
  { id: 'live1', label: 'LIVE', type: 'live', status: 'active', traffic: 60, x: 850, y: 400, parentId: 'v2.1' },

  // New forced branch
  { id: 'v2.2', label: 'Variant B.2', type: 'variant', status: 'active', traffic: 20, x: 650, y: 550, parentId: 'm2' },
  { id: 'live2', label: 'LIVE', type: 'live', status: 'active', traffic: 20, x: 850, y: 550, parentId: 'v2.2' },
];

export const MutationTree: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  const renderPath = (start: Node, end: Node) => {
    // Cubic bezier curve
    const midX = (start.x + end.x) / 2;
    return `M${start.x},${start.y} C${midX},${start.y} ${midX},${end.y} ${end.x},${end.y}`;
  };

  return (
    <div className="flex-1 w-full h-full relative overflow-x-auto overflow-y-hidden custom-scrollbar bg-gradient-to-br from-[#0a0a0a] to-black">
      <div className="min-w-[1000px] h-full relative">
        <svg className="w-full h-full absolute inset-0 pointer-events-none">
          {NODES.map(node => {
            if (!node.parentId) return null;
            const parent = NODES.find(n => n.id === node.parentId);
            if (!parent) return null;
            
            const isDead = node.status === 'dead';
            const color = isDead ? '#333' : node.status === 'winner' ? '#00FF94' : '#00E0FF';
            
            return (
              <path 
                key={`${parent.id}-${node.id}`}
                d={renderPath(parent, node)}
                fill="none"
                stroke={color}
                strokeWidth={Math.max(1, node.traffic / 10)}
                strokeOpacity={isDead ? 0.2 : 0.6}
                className="transition-all duration-500"
              />
            );
          })}
        </svg>

        {NODES.map(node => (
          <div 
            key={node.id}
            onClick={() => node.type === 'mutation' && setSelectedNode(node)}
            className={`
               absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 group
               ${node.type === 'mutation' ? 'hover:scale-125 z-20' : 'z-10'}
            `}
            style={{ left: node.x, top: node.y }}
          >
             {node.type === 'root' && (
                <div className="bg-white/10 border border-white/20 px-3 py-1 rounded text-xs text-white font-mono whitespace-nowrap backdrop-blur-md">
                   {node.label}
                </div>
             )}

             {node.type === 'mutation' && (
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] bg-black ${node.status === 'dead' ? 'border-gray-700' : node.status === 'winner' ? 'border-astro-green bg-astro-green/10' : 'border-astro-cyan bg-astro-cyan/10'}`}>
                   <GitCommit size={14} className={node.status === 'dead' ? 'text-gray-700' : node.status === 'winner' ? 'text-astro-green' : 'text-astro-cyan'} />
                </div>
             )}

             {node.type === 'live' && (
                <div className="flex items-center gap-1 bg-astro-green text-black px-2 py-0.5 rounded text-[10px] font-bold font-mono animate-pulse shadow-[0_0_10px_rgba(0,255,148,0.5)]">
                   <div className="w-1.5 h-1.5 bg-black rounded-full" /> LIVE
                </div>
             )}

             {/* Hover Label for Mutation */}
             {node.type === 'mutation' && (
                <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-2 py-1 rounded border border-white/10 pointer-events-none">
                   {node.label}
                </div>
             )}
          </div>
        ))}
      </div>

      {/* Diff View Popover */}
      {selectedNode && selectedNode.details && (
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] bg-astro-dark border border-white/10 rounded-lg shadow-2xl p-6 z-50 animate-[scan_0.2s_ease-out]">
            <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
               <h3 className="font-bold text-white flex items-center gap-2">
                 <GitBranch size={16} className="text-astro-cyan" /> Mutation Analysis
               </h3>
               <button onClick={() => setSelectedNode(null)} className="text-gray-500 hover:text-white"><X size={16}/></button>
            </div>

            <div className="space-y-4 font-mono text-xs">
               <div className="grid grid-cols-[1fr,auto,1fr] gap-2 items-center">
                  <div className="p-2 bg-red-500/10 border border-red-500/20 rounded text-gray-300">
                     <div className="text-[9px] uppercase text-red-400 mb-1">Original</div>
                     "{selectedNode.details.original}"
                  </div>
                  <ArrowRight size={14} className="text-gray-600" />
                  <div className="p-2 bg-astro-green/10 border border-astro-green/20 rounded text-white">
                     <div className="text-[9px] uppercase text-astro-green mb-1">Mutation</div>
                     "{selectedNode.details.mutation}"
                  </div>
               </div>

               <div className="bg-white/5 p-3 rounded border border-white/5">
                  <div className="flex justify-between items-center mb-1">
                     <span className="text-gray-400">Result</span>
                     <span className={`font-bold ${selectedNode.status === 'dead' ? 'text-red-400' : 'text-astro-green'}`}>
                        {selectedNode.details.result}
                     </span>
                  </div>
                  <div className="text-astro-cyan mt-2 pt-2 border-t border-white/5 italic">
                     "AI Insight: {selectedNode.details.insight}"
                  </div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};