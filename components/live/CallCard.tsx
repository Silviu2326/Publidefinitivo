import React, { useState, useEffect, useRef } from 'react';
import { Mic, Headphones, Ban, User, Building2 } from 'lucide-react';

export const CallCard: React.FC<{ data: any }> = ({ data }) => {
  const [mode, setMode] = useState<'monitor' | 'whisper' | 'takeover'>('monitor');
  const [transcript, setTranscript] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Fake transcript generation
  useEffect(() => {
    const lines = [
        "Absolutely, we can integrate with SAP.",
        "What about the pricing for 50 seats?",
        "Our enterprise plan covers that fully.",
        "I need to check with my team first.",
        "We can schedule a demo for next Tuesday."
    ];
    
    const interval = setInterval(() => {
      const line = lines[Math.floor(Math.random() * lines.length)];
      setTranscript(prev => [...prev.slice(-4), line]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className={`
        relative h-64 rounded-lg bg-black border transition-all duration-300 overflow-hidden group
        ${mode === 'takeover' ? 'border-astro-red shadow-[0_0_30px_rgba(255,46,46,0.2)]' : 'border-white/10 hover:border-astro-cyan/50'}
      `}
    >
      {/* Header */}
      <div className={`p-4 border-b flex justify-between items-start transition-colors ${mode === 'takeover' ? 'bg-astro-red/10 border-astro-red/30' : 'bg-white/5 border-white/5'}`}>
        <div>
           <h3 className="font-bold text-white text-lg flex items-center gap-2">
             {data.prospect}
             {mode === 'takeover' && <span className="text-[10px] bg-astro-red text-black px-1 rounded font-mono animate-pulse">HUMAN CONTROL</span>}
           </h3>
           <div className="text-xs text-gray-400 flex items-center gap-2 mt-1">
             <span className="flex items-center gap-1"><Building2 size={10} /> {data.company}</span>
             <span className="w-1 h-1 bg-gray-600 rounded-full"/>
             <span>{data.role}</span>
           </div>
        </div>
        <div className="text-right">
           <div className="text-xs font-mono text-gray-500">{data.duration}</div>
           <div className="text-lg mt-1" title="Sentiment">
             {data.sentiment === 'positive' ? '🙂' : data.sentiment === 'negative' ? '😠' : '😐'}
           </div>
        </div>
      </div>

      {/* Visualizer Area */}
      <div className="relative h-24 bg-black/50 flex items-center justify-center gap-1 px-4">
         {/* Fake Waveform Bars */}
         {Array.from({ length: 40 }).map((_, i) => (
           <div 
             key={i}
             className={`w-1 rounded-full transition-all duration-75 ${mode === 'takeover' ? 'bg-astro-red' : 'bg-astro-cyan'}`}
             style={{ 
               height: `${Math.max(10, Math.random() * 100)}%`,
               opacity: Math.random() > 0.5 ? 1 : 0.3 
             }}
           />
         ))}
      </div>

      {/* Transcript */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black via-black/90 to-transparent p-4 flex flex-col justify-end pointer-events-none">
         {transcript.map((line, i) => (
           <p key={i} className={`text-xs truncate ${i === transcript.length - 1 ? 'text-white font-medium' : 'text-gray-600'}`}>
             {i % 2 === 0 ? 'AI: ' : 'Human: '}{line}
           </p>
         ))}
      </div>

      {/* Hover Overlay Controls (God Mode) */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-4 z-10">
         
         {/* Listen */}
         <ControlBtn 
           icon={Headphones} 
           label="Listen" 
           active={mode === 'monitor'} 
           onClick={() => setMode('monitor')}
           color="hover:text-astro-cyan hover:border-astro-cyan" 
         />

         {/* Whisper */}
         <ControlBtn 
           icon={Mic} 
           label="Whisper" 
           active={mode === 'whisper'} 
           onClick={() => setMode('whisper')}
           color="hover:text-yellow-400 hover:border-yellow-400" 
         />

         {/* Takeover */}
         <ControlBtn 
           icon={Ban} 
           label="Takeover" 
           active={mode === 'takeover'} 
           onClick={() => setMode(mode === 'takeover' ? 'monitor' : 'takeover')}
           color="hover:text-astro-red hover:border-astro-red" 
         />

      </div>

      {/* Whisper Indicator Overlay */}
      {mode === 'whisper' && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[10px] font-bold px-3 py-1 rounded-full animate-bounce z-20 shadow-lg pointer-events-none">
           WHISPERING TO AI...
        </div>
      )}

    </div>
  );
};

const ControlBtn = ({ icon: Icon, label, active, onClick, color }: any) => (
  <button 
    onClick={onClick}
    className={`
      flex flex-col items-center gap-2 p-3 rounded-lg border bg-black/50 transition-all w-20
      ${active ? 'border-white text-white' : 'border-white/20 text-gray-500'}
      ${color}
    `}
  >
    <Icon size={20} />
    <span className="text-[10px] font-mono uppercase tracking-wider">{label}</span>
  </button>
);