import React, { useState } from 'react';
import { X, Image, User, Monitor } from 'lucide-react';

interface AvatarEditorProps {
  onClose: () => void;
}

export const AvatarEditor: React.FC<AvatarEditorProps> = ({ onClose }) => {
  const [selectedActor, setSelectedActor] = useState(0);
  const [selectedBg, setSelectedBg] = useState(0);

  const actors = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-astro-dark border border-white/10 w-[800px] h-[600px] rounded-lg shadow-2xl flex overflow-hidden">
        
        {/* Preview Area (Left) */}
        <div className="flex-1 bg-black relative flex items-center justify-center">
           <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{ backgroundImage: selectedBg === 0 ? 'url("https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80")' : 'none', backgroundColor: selectedBg === 1 ? '#1a1a1a' : 'transparent' }} />
           
           {/* Avatar Overlay */}
           <div className="relative z-10 w-64 h-64 rounded-full overflow-hidden border-4 border-astro-cyan shadow-[0_0_50px_rgba(0,224,255,0.3)]">
              <img src={actors[selectedActor]} className="w-full h-full object-cover" alt="Actor" />
           </div>

           <div className="absolute top-4 left-4 bg-black/50 px-2 py-1 rounded text-xs text-white font-mono border border-white/10">
              Preview Mode
           </div>
        </div>

        {/* Controls (Right) */}
        <div className="w-80 bg-astro-dark border-l border-white/10 flex flex-col">
           <div className="p-4 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-bold text-white text-sm uppercase font-mono">AstroAvatar Studio</h3>
              <button onClick={onClose} className="text-gray-500 hover:text-white"><X size={18} /></button>
           </div>

           <div className="flex-1 overflow-y-auto p-4 space-y-6">
              
              {/* Actor Selector */}
              <div>
                 <label className="text-xs text-astro-cyan font-mono uppercase mb-3 flex items-center gap-2">
                    <User size={12} /> Select Actor
                 </label>
                 <div className="grid grid-cols-4 gap-2">
                    {actors.map((src, idx) => (
                       <div 
                         key={idx}
                         onClick={() => setSelectedActor(idx)}
                         className={`aspect-square rounded-full overflow-hidden border-2 cursor-pointer transition-all ${selectedActor === idx ? 'border-astro-cyan scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                       >
                          <img src={src} className="w-full h-full object-cover" />
                       </div>
                    ))}
                 </div>
                 <button className="w-full mt-3 py-2 border border-dashed border-white/20 rounded text-xs text-gray-400 hover:text-white hover:border-white/40 transition-colors">
                    + Upload Custom Clone
                 </button>
              </div>

              {/* Background Selector */}
              <div>
                 <label className="text-xs text-purple-400 font-mono uppercase mb-3 flex items-center gap-2">
                    <Image size={12} /> Environment
                 </label>
                 <div className="space-y-2">
                    <Option 
                      label="Modern Office" 
                      active={selectedBg === 0} 
                      onClick={() => setSelectedBg(0)}
                    />
                    <Option 
                      label="Studio Dark" 
                      active={selectedBg === 1} 
                      onClick={() => setSelectedBg(1)}
                    />
                    <Option 
                      label="Client Website Overlay" 
                      active={selectedBg === 2} 
                      onClick={() => setSelectedBg(2)}
                      icon={Monitor}
                    />
                 </div>
              </div>

           </div>

           <div className="p-4 border-t border-white/5 bg-black/20">
              <button 
                 onClick={onClose}
                 className="w-full bg-astro-cyan text-black font-bold py-3 rounded hover:bg-white transition-colors font-mono tracking-wide"
              >
                 APPLY CHANGES
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};

const Option = ({ label, active, onClick, icon: Icon }: any) => (
  <div 
    onClick={onClick}
    className={`
      flex items-center gap-3 p-3 rounded cursor-pointer border transition-all
      ${active ? 'bg-white/10 border-white/30 text-white' : 'bg-transparent border-white/5 text-gray-500 hover:bg-white/5'}
    `}
  >
     {Icon && <Icon size={14} />}
     <span className="text-xs font-medium">{label}</span>
     {active && <div className="ml-auto w-2 h-2 rounded-full bg-astro-cyan shadow-[0_0_8px_#00E0FF]" />}
  </div>
);