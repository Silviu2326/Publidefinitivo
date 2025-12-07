import React from 'react';
import { IntegrityBar } from './IntegrityBar';
import { ForensicSearch } from './ForensicSearch';
import { OptInLedger } from './OptInLedger';
import { RulesEngine } from './RulesEngine';
import { SystemLog } from './SystemLog';

export const ComplianceVault: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full bg-[#050505] relative overflow-hidden font-mono">
      
      {/* Background Texture - Grid/Safe */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none z-0"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none z-0"></div>

      {/* 1. Top Bar: Integrity Status */}
      <IntegrityBar />

      {/* Main Content: 3-Column Layout */}
      <div className="flex flex-1 overflow-hidden relative z-10 border-t border-white/10">
        
        {/* 2. Left Panel: Opt-in Ledger (20%) */}
        <div className="w-[20%] min-w-[260px] border-r border-white/10 bg-[#0A0A0A] flex flex-col">
          <OptInLedger />
        </div>

        {/* 3. Center Stage: Forensic Search (60%) */}
        <div className="w-[60%] bg-[#080808] flex flex-col relative overflow-hidden">
          <ForensicSearch />
        </div>

        {/* 4. Right Panel: Rules Engine (20%) */}
        <div className="w-[20%] min-w-[260px] border-l border-white/10 bg-[#0A0A0A] flex flex-col">
          <RulesEngine />
        </div>

      </div>

      {/* 5. Bottom Overlay: System Log */}
      <div className="h-[180px] border-t border-white/10 bg-black relative z-20">
         <SystemLog />
      </div>

    </div>
  );
};