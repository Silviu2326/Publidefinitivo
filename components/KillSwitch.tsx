import React, { useState, useRef, useEffect } from 'react';
import { OctagonX, AlertTriangle } from 'lucide-react';

interface KillSwitchProps {
  onTrigger: () => void;
  isTriggered: boolean;
}

export const KillSwitch: React.FC<KillSwitchProps> = ({ onTrigger, isTriggered }) => {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<number | null>(null);
  
  const HOLD_DURATION = 2000; // 2 seconds to activate
  const STEP = 50;

  const startHolding = () => {
    if (isTriggered) return;
    setHolding(true);
    setProgress(0);
    
    intervalRef.current = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (STEP / HOLD_DURATION) * 100;
        if (next >= 100) {
          trigger();
          return 100;
        }
        return next;
      });
    }, STEP);
  };

  const stopHolding = () => {
    if (isTriggered) return;
    setHolding(false);
    setProgress(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const trigger = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    onTrigger();
  };

  return (
    <div className="relative group">
      <button
        onMouseDown={startHolding}
        onMouseUp={stopHolding}
        onMouseLeave={stopHolding}
        onTouchStart={startHolding}
        onTouchEnd={stopHolding}
        className={`
          relative overflow-hidden flex items-center gap-2 px-4 py-2 rounded-sm border transition-all duration-200
          ${isTriggered 
            ? 'bg-astro-red/20 border-astro-red text-astro-red cursor-not-allowed' 
            : 'bg-astro-black border-astro-red/50 text-astro-red hover:bg-astro-red/10 cursor-pointer'}
        `}
      >
        <div 
          className="absolute left-0 top-0 bottom-0 bg-astro-red/30 transition-all ease-linear"
          style={{ width: `${progress}%`, transitionDuration: holding ? '50ms' : '200ms' }}
        />
        
        {isTriggered ? <AlertTriangle size={18} /> : <OctagonX size={18} />}
        <span className="relative z-10 font-bold tracking-wider font-mono text-sm">
          {isTriggered ? 'SYSTEM HALTED' : 'EMERGENCY STOP'}
        </span>
      </button>
      
      {/* Tooltip */}
      {!isTriggered && (
        <div className="absolute top-full right-0 mt-2 w-48 text-xs text-astro-red/70 bg-black/90 border border-astro-red/20 p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-right">
          Hold 2s to kill all ops
        </div>
      )}
    </div>
  );
};