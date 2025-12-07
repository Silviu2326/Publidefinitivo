import React from 'react';
import { LiveMetricsBar } from './LiveMetricsBar';
import { EventFeed } from './EventFeed';
import { AudioDeck } from './AudioDeck';
import { OmniChat } from './OmniChat';
import { LiveAlerts } from './LiveAlerts';

export const LiveOps: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full bg-astro-black relative overflow-hidden">
      {/* Background Noise Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none z-0"></div>

      {/* Top Bar */}
      <LiveMetricsBar />

      {/* Main 3-Column Layout */}
      <div className="flex flex-1 overflow-hidden relative z-10 border-t border-white/5">
        
        {/* Left: Event Feed (25%) */}
        <div className="w-[25%] border-r border-white/5 bg-astro-dark/40 flex flex-col">
          <EventFeed />
        </div>

        {/* Center: Audio Deck (50%) */}
        <div className="w-[50%] bg-black/50 relative flex flex-col">
          <AudioDeck />
        </div>

        {/* Right: Omni-Chat (25%) */}
        <div className="w-[25%] border-l border-white/5 bg-astro-dark/40 flex flex-col">
          <OmniChat />
        </div>

      </div>

      {/* Bottom Overlay Toasts */}
      <LiveAlerts />
    </div>
  );
};