import React, { useState } from 'react';
import { ForecastOracle } from './ForecastOracle';
import { NegotiationFloor } from './NegotiationFloor';
import { Ledger } from './Ledger';
import { DealAnatomy } from './DealAnatomy';

export const DealRoom: React.FC = () => {
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-full w-full bg-astro-black relative overflow-hidden">
      
      {/* Background Texture - Vault Theme */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808] to-[#020202] pointer-events-none z-0"></div>

      {/* 1. Top Section: The Oracle (30%) */}
      <div className="h-[30%] min-h-[220px] border-b border-white/5 relative z-10 bg-black/20">
        <ForecastOracle />
      </div>

      {/* Main Content: Split Layout */}
      <div className="flex flex-1 overflow-hidden relative z-10">
        
        {/* 2. Left/Center: Negotiation Floor (60%) */}
        <div className="w-[60%] border-r border-white/5 bg-astro-dark/20 relative flex flex-col">
          <NegotiationFloor onSelectDeal={setSelectedDealId} />
        </div>

        {/* 3. Right: The Ledger (40%) */}
        <div className="w-[40%] bg-[#050505] flex flex-col relative">
          <Ledger />
        </div>

      </div>

      {/* 4. Bottom Overlay: Deal Anatomy */}
      <div className={`absolute bottom-0 left-0 right-0 z-30 transition-all duration-500 ease-out ${selectedDealId ? 'h-[400px]' : 'h-0'}`}>
         {selectedDealId && (
           <DealAnatomy dealId={selectedDealId} onClose={() => setSelectedDealId(null)} />
         )}
      </div>

    </div>
  );
};