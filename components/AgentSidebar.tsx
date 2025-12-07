import React from 'react';
import { Phone, Crosshair, PenTool, Handshake } from 'lucide-react';
import { AgentMetrics, AgentType, AgentStatus } from '../types';

interface AgentSidebarProps {
  metrics: AgentMetrics[];
  isKilled: boolean;
}

const iconMap = {
  [AgentType.VOICE]: Phone,
  [AgentType.HUNTER]: Crosshair,
  [AgentType.SCRIBE]: PenTool,
  [AgentType.CLOSER]: Handshake
};

const colorMap = {
  [AgentType.VOICE]: 'text-astro-cyan',
  [AgentType.HUNTER]: 'text-purple-500',
  [AgentType.SCRIBE]: 'text-yellow-400',
  [AgentType.CLOSER]: 'text-astro-green'
};

const statusColorMap = {
  [AgentStatus.ONLINE]: 'bg-astro-green shadow-[0_0_8px_rgba(0,255,148,0.5)]',
  [AgentStatus.SCANNING]: 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]',
  [AgentStatus.WARMING_UP]: 'bg-yellow-400',
  [AgentStatus.CLOSING]: 'bg-astro-green animate-pulse',
  [AgentStatus.OFFLINE]: 'bg-gray-600',
  [AgentStatus.ERROR]: 'bg-red-500'
};

export const AgentSidebar: React.FC<AgentSidebarProps> = ({ metrics, isKilled }) => {
  return (
    <div className="w-80 bg-astro-dark/50 border-l border-white/5 h-full flex flex-col p-4 backdrop-blur-sm z-30">
      <div className="text-xs font-mono text-gray-500 tracking-widest mb-6 uppercase">Swarm Health</div>
      
      <div className="space-y-4">
        {metrics.map((agent) => {
          const Icon = iconMap[agent.id];
          const isOff = isKilled;

          return (
            <div 
              key={agent.id} 
              className={`
                bg-[#0F0F0F] border border-white/5 rounded p-4 relative overflow-hidden transition-all duration-300
                ${isOff ? 'opacity-40 grayscale' : 'hover:border-white/10'}
              `}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Icon size={18} className={colorMap[agent.id]} />
                  <span className="font-bold text-sm text-gray-200">{agent.id}</span>
                </div>
                <div className={`w-2 h-2 rounded-full ${isOff ? 'bg-red-900' : statusColorMap[agent.status]}`} />
              </div>

              {/* Status Text */}
              <div className="flex justify-between items-end mb-2">
                <span className="text-[10px] font-mono text-gray-500">
                   {isOff ? 'TERMINATED' : agent.status}
                </span>
                <span className="text-xs font-mono text-white">
                  {isOff ? '0' : agent.metricValue}
                </span>
              </div>

              {/* Load Bar */}
              <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${colorMap[agent.id].replace('text-', 'bg-')}`} 
                  style={{ width: isOff ? '0%' : `${agent.load}%` }}
                />
              </div>
              
              {/* Decorative scanline */}
              {!isOff && agent.status === AgentStatus.SCANNING && (
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent animate-scan pointer-events-none" />
              )}
            </div>
          );
        })}
      </div>
      
      <div className="mt-auto">
        <div className="p-4 rounded border border-dashed border-gray-800 text-center">
             <span className="text-[10px] text-gray-600 font-mono">SYSTEM INTEGRITY: 100%</span>
        </div>
      </div>
    </div>
  );
};