import React from 'react';
import { HealthPulseBar } from './HealthPulseBar';
import { ChurnRadar } from './ChurnRadar';
import { OnboardingKanban } from './OnboardingKanban';
import { UpsellMap } from './UpsellMap';
import { CareLog } from './CareLog';

export const CustomerSuccess: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full bg-astro-black relative overflow-hidden">
      
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none z-0"></div>

      {/* 1. Top Bar: Health Pulse */}
      <HealthPulseBar />

      {/* Main Content: Split Layout */}
      <div className="flex flex-1 overflow-hidden relative z-10 border-t border-white/5">
        
        {/* 2. Left Panel: Churn Radar (30%) */}
        <div className="w-[30%] min-w-[300px] border-r border-white/5 bg-astro-dark/30 flex flex-col">
          <ChurnRadar />
        </div>

        {/* 3. Center Stage: Onboarding Assembly Line (40%) */}
        <div className="w-[40%] bg-black/20 flex flex-col relative overflow-hidden">
          <OnboardingKanban />
        </div>

        {/* 4. Right Panel: Upsell Map (30%) */}
        <div className="w-[30%] min-w-[300px] border-l border-white/5 bg-astro-dark/30 flex flex-col">
          <UpsellMap />
        </div>

      </div>

      {/* 5. Bottom Overlay: Care Log */}
      <div className="h-[200px] border-t border-white/5 bg-black/40 backdrop-blur-md relative z-20">
         <CareLog />
      </div>

    </div>
  );
};