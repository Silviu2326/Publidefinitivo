import React, { useState, useEffect } from 'react';
import { CheckCircle, Loader2, Rocket } from 'lucide-react';

export const LaunchModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 500);
    const timer2 = setTimeout(() => setStep(2), 1500);
    const timer3 = setTimeout(() => setStep(3), 2500);
    
    return () => { clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3); };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-astro-dark border border-white/10 w-[500px] rounded-lg shadow-2xl p-8 relative overflow-hidden">
        
        <div className="mb-6 text-center">
           <div className="w-16 h-16 bg-astro-green/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-astro-green/30">
              <Rocket size={32} className="text-astro-green" />
           </div>
           <h2 className="text-2xl font-bold text-white">PRE-FLIGHT CHECK</h2>
           <p className="text-gray-500 text-sm">Validating mission parameters...</p>
        </div>

        <div className="space-y-4 mb-8">
           <CheckItem label="Compliance & Legal Safety" status={step >= 1 ? 'done' : 'waiting'} />
           <CheckItem label="Budget Allocation Check" status={step >= 2 ? 'done' : 'waiting'} />
           <CheckItem label="Identity & Domain Warmup" status={step >= 3 ? 'done' : 'waiting'} />
        </div>

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 border border-white/10 rounded text-gray-400 hover:bg-white/5 transition-colors">
            ABORT
          </button>
          <button 
             disabled={step < 3}
             className={`flex-1 py-3 rounded font-bold transition-all flex items-center justify-center gap-2
               ${step < 3 ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-astro-green text-black hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(0,255,148,0.4)]'}
             `}
             onClick={() => { alert('Mission Launched!'); onClose(); }}
          >
             {step < 3 ? <Loader2 size={18} className="animate-spin" /> : <Rocket size={18} />}
             CONFIRM LAUNCH
          </button>
        </div>

        {/* Decorative scanning line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-astro-green to-transparent animate-[scan_2s_linear_infinite]" />
      </div>
    </div>
  );
};

const CheckItem = ({ label, status }: any) => (
  <div className="flex items-center justify-between p-3 bg-black/20 rounded border border-white/5">
     <span className="text-gray-300 font-mono text-sm">{label}</span>
     {status === 'done' ? (
       <CheckCircle size={18} className="text-astro-green" />
     ) : (
       <Loader2 size={18} className="text-gray-600 animate-spin" />
     )}
  </div>
);