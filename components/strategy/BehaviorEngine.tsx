import React from 'react';
import { Volume2, Mic, Mail, Linkedin, Video, Gauge } from 'lucide-react';

interface Props {
  velocity: number;
  setVelocity: (v: number) => void;
  tonality: number;
  setTonality: (t: number) => void;
  channels: number[];
  setChannels: (c: number[]) => void;
}

export const BehaviorEngine: React.FC<Props> = ({ velocity, setVelocity, tonality, setTonality, channels, setChannels }) => {
  
  const handleChannelChange = (index: number, val: number) => {
    const newChannels = [...channels];
    newChannels[index] = val;
    setChannels(newChannels);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      
      {/* Left Column: Sliders */}
      <div className="space-y-10">
        
        {/* Velocity Control */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Gauge size={16} className="text-astro-cyan" /> VELOCITY CONTROL
            </h3>
            <span className={`text-xs font-mono py-1 px-2 rounded ${velocity > 80 ? 'bg-astro-red/20 text-astro-red border border-astro-red/50' : 'bg-gray-800 text-gray-300'}`}>
               {velocity > 80 ? '⚠️ BLITZSCALING (HIGH RISK)' : velocity < 40 ? 'STEALTH MODE' : 'BALANCED GROWTH'}
            </span>
          </div>
          <input 
            type="range" 
            min="0" max="100" 
            value={velocity} 
            onChange={(e) => setVelocity(Number(e.target.value))}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-astro-cyan hover:accent-white transition-all"
            style={{ 
              background: `linear-gradient(to right, #00E0FF 0%, ${velocity > 80 ? '#FF2E2E' : '#00E0FF'} ${velocity}%, #1F1F1F ${velocity}%)` 
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 font-mono mt-2">
             <span>ORGANIC</span>
             <span>MARKET DOMINATION</span>
          </div>
        </div>

        {/* Tonality Tuner */}
        <div>
           <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Mic size={16} className="text-astro-green" /> PERSONA TUNER
            </h3>
            <span className="text-xs font-mono text-gray-300">
               {tonality < 30 ? 'CONSULTATIVE / HELPFUL' : tonality > 70 ? 'AGGRESSIVE / CLOSER' : 'PROFESSIONAL'}
            </span>
          </div>
          <div className="relative pt-6 pb-2">
             <input 
              type="range" 
              min="0" max="100" 
              value={tonality} 
              onChange={(e) => setTonality(Number(e.target.value))}
              className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-astro-green"
            />
            {/* Ticks */}
            <div className="absolute top-0 left-0 w-full flex justify-between px-1">
               {[0, 25, 50, 75, 100].map(t => (
                 <div key={t} className="w-px h-2 bg-gray-700"></div>
               ))}
            </div>
          </div>
           <div className="flex justify-between text-xs text-gray-500 font-mono mt-1">
             <span>EMPATHETIC</span>
             <span>WOLF OF WALL ST.</span>
          </div>
        </div>
      </div>

      {/* Right Column: Equalizer */}
      <div>
         <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Volume2 size={16} className="text-purple-400" /> CHANNEL EQUALIZER
            </h3>
            <span className="text-xs text-gray-500 font-mono">MIX PRIORITY</span>
          </div>

          <div className="flex justify-between items-end h-[160px] gap-4 px-4 bg-black/20 rounded-lg border border-white/5 pb-4 pt-8">
            <EQBar icon={Mic} label="VOICE" value={channels[0]} color="bg-astro-cyan" onChange={(v) => handleChannelChange(0, v)} />
            <EQBar icon={Mail} label="EMAIL" value={channels[1]} color="bg-yellow-400" onChange={(v) => handleChannelChange(1, v)} />
            <EQBar icon={Linkedin} label="SOCIAL" value={channels[2]} color="bg-blue-500" onChange={(v) => handleChannelChange(2, v)} />
            <EQBar icon={Video} label="AVATAR" value={channels[3]} color="bg-purple-500" onChange={(v) => handleChannelChange(3, v)} />
          </div>
      </div>

    </div>
  );
};

const EQBar = ({ icon: Icon, label, value, color, onChange }: any) => (
  <div className="flex flex-col items-center gap-2 h-full w-full group">
    <div className="relative w-full flex-1 bg-gray-800/50 rounded-t-sm overflow-hidden flex items-end group-hover:bg-gray-800 transition-colors cursor-ns-resize">
       {/* Input overlay for drag */}
       <input 
         type="range" min="0" max="100" value={value} 
         onChange={(e) => onChange(Number(e.target.value))}
         className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
         style={{ transform: 'rotate(-90deg)' }} // Hacky vertical slider or just use overlay
       />
       <div 
         className={`w-full transition-all duration-200 ${color}`} 
         style={{ height: `${value}%`, boxShadow: `0 0 10px ${color}80` }}
       />
    </div>
    <div className="text-center z-20">
      <Icon size={14} className="mx-auto mb-1 text-gray-400" />
      <span className="text-[9px] font-mono text-gray-500 tracking-wider block">{label}</span>
    </div>
  </div>
);