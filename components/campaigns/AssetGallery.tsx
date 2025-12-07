import React, { useState } from 'react';
import { Mail, Video, Globe, Play, Layers } from 'lucide-react';

interface AssetGalleryProps {
  segment: string;
  onSelect: (id: string) => void;
  onOpenAvatarEditor: () => void;
}

const MOCK_ASSETS = [
  { id: '1', type: 'email', variant: 'A', title: 'Cold Intro - Fuel', badge: 'Formal Tone' },
  { id: '2', type: 'video', variant: 'A', title: 'Avatar Pitch 45s', badge: 'Deepfake Ethical' },
  { id: '3', type: 'web', variant: 'A', title: 'Landing Page v1', badge: 'High Conversion' },
  { id: '4', type: 'email', variant: 'B', title: 'Cold Intro - Urgency', badge: 'Aggressive' },
  { id: '5', type: 'video', variant: 'B', title: 'Avatar Follow-up', badge: 'Office BG' },
  { id: '6', type: 'email', variant: 'C', title: 'Breakup Email', badge: 'Last Attempt' },
];

export const AssetGallery: React.FC<AssetGalleryProps> = ({ segment, onSelect, onOpenAvatarEditor }) => {
  return (
    <div className="flex flex-col h-full">
      
      {/* Header */}
      <div className="h-14 border-b border-white/5 bg-white/5 px-6 flex items-center justify-between">
         <div className="flex items-center gap-2">
            <span className="text-gray-500 text-xs font-mono uppercase">Viewing Assets For:</span>
            <span className="text-astro-cyan text-sm font-bold bg-astro-cyan/10 px-2 py-0.5 rounded border border-astro-cyan/20">
               {segment}
            </span>
         </div>
         <button className="text-xs font-mono text-gray-500 flex items-center gap-1 hover:text-white">
            <Layers size={12} /> Group by Variant
         </button>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {MOCK_ASSETS.map(asset => (
              <AssetCard 
                key={asset.id} 
                asset={asset} 
                onClick={() => onSelect(asset.id)}
                onEditVideo={onOpenAvatarEditor}
              />
            ))}
         </div>
         
         <div className="h-20" /> {/* Spacer */}
      </div>

    </div>
  );
};

const AssetCard = ({ asset, onClick, onEditVideo }: any) => {
  const [hover, setHover] = useState(false);

  return (
    <div 
      className="bg-[#0A0A0A] border border-white/5 rounded-lg overflow-hidden cursor-pointer group hover:border-astro-cyan/50 hover:shadow-[0_0_20px_rgba(0,224,255,0.1)] transition-all duration-300 relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
    >
      {/* Preview Area */}
      <div className="aspect-video bg-gray-900 relative overflow-hidden flex items-center justify-center">
         
         {asset.type === 'video' && (
           <>
              <div className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 ${hover ? 'scale-110' : ''}`} style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80")' }} />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              {hover ? (
                 <div className="absolute inset-0 flex items-center justify-center">
                    {/* Simulated Playback */}
                    <div className="w-full h-full object-cover opacity-80 animate-pulse bg-gradient-to-tr from-astro-cyan/20 to-purple-500/20" />
                    <button 
                      onClick={(e) => { e.stopPropagation(); onEditVideo(); }}
                      className="absolute bottom-2 right-2 text-[10px] bg-black/80 text-white px-2 py-1 rounded border border-white/20 hover:bg-white hover:text-black"
                    >
                      Config Avatar
                    </button>
                 </div>
              ) : (
                 <Play size={32} className="text-white opacity-80 relative z-10" fill="white" />
              )}
           </>
         )}

         {asset.type === 'email' && (
            <div className="p-4 text-xs text-gray-400 font-serif leading-relaxed w-full h-full bg-white text-black opacity-90">
               <p className="font-sans font-bold mb-2 border-b pb-1">Subject: Save 20% on fuel...</p>
               <p>Hi <span className="bg-astro-cyan/30 text-black px-0.5 rounded">{`{{Name}}`}</span>,</p>
               <p className="mt-2">I noticed <span className="bg-astro-cyan/30 text-black px-0.5 rounded">{`{{Company}}`}</span> is expanding in...</p>
            </div>
         )}

         {asset.type === 'web' && (
            <div className="w-full h-full bg-gray-800 flex flex-col">
               <div className="h-2 bg-gray-700 w-full flex items-center gap-1 px-2">
                  <div className="w-1 h-1 rounded-full bg-red-500"/>
                  <div className="w-1 h-1 rounded-full bg-yellow-500"/>
               </div>
               <div className="flex-1 bg-white p-2">
                  <div className="w-1/2 h-2 bg-gray-300 rounded mb-1"/>
                  <div className="w-3/4 h-2 bg-gray-200 rounded mb-4"/>
                  <div className="flex gap-1">
                     <div className="flex-1 h-12 bg-gray-100 rounded"/>
                     <div className="flex-1 h-12 bg-gray-100 rounded"/>
                  </div>
               </div>
            </div>
         )}

         {/* Type Badge */}
         <div className="absolute top-2 left-2 bg-black/80 backdrop-blur border border-white/10 rounded px-2 py-1 flex items-center gap-1.5 z-20">
            {asset.type === 'email' && <Mail size={10} className="text-yellow-400" />}
            {asset.type === 'video' && <Video size={10} className="text-purple-400" />}
            {asset.type === 'web' && <Globe size={10} className="text-astro-cyan" />}
            <span className="text-[9px] font-mono font-bold text-white uppercase">{asset.type}</span>
         </div>
      </div>

      {/* Info Footer */}
      <div className="p-3 border-t border-white/5 bg-white/[0.02]">
         <div className="flex justify-between items-start mb-1">
            <h3 className="text-sm font-bold text-gray-200 truncate pr-2">{asset.title}</h3>
            <span className="text-[10px] font-mono text-gray-500 border border-white/10 px-1 rounded">Var {asset.variant}</span>
         </div>
         <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${asset.type === 'email' ? 'bg-yellow-400' : asset.type === 'video' ? 'bg-purple-400' : 'bg-astro-cyan'}`} />
            <span className="text-[10px] text-gray-500">{asset.badge}</span>
         </div>
      </div>
    </div>
  );
};