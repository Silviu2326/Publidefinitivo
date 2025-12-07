import React from 'react';
import { SyncPulseBar } from './SyncPulseBar';
import { AppGrid } from './AppGrid';
import { FieldMapper } from './FieldMapper';
import { DevTools } from './DevTools';
import { TransactionDebugger } from './TransactionDebugger';

export const IntegrationsNexus: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full bg-[#050505] relative overflow-hidden font-mono">
      
      {/* Background Texture - Technical Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0"></div>

      {/* 1. Top Bar: Sync Pulse */}
      <SyncPulseBar />

      {/* Main Content: 3-Column Layout */}
      <div className="flex flex-1 overflow-hidden relative z-10 border-t border-white/10">
        
        {/* 2. Left Panel: Field Mapper (25%) */}
        <div className="w-[25%] min-w-[300px] border-r border-white/10 bg-[#0A0A0A] flex flex-col">
          <FieldMapper />
        </div>

        {/* 3. Center Stage: App Grid (50%) */}
        <div className="w-[50%] bg-[#080808] flex flex-col relative overflow-hidden">
          <AppGrid />
        </div>

        {/* 4. Right Panel: Dev Tools (25%) */}
        <div className="w-[25%] min-w-[300px] border-l border-white/10 bg-[#0A0A0A] flex flex-col">
          <DevTools />
        </div>

      </div>

      {/* 5. Bottom Overlay: Transaction Debugger */}
      <div className="h-[200px] border-t border-white/10 bg-black relative z-20">
         <TransactionDebugger />
      </div>

    </div>
  );
};