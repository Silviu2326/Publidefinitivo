import React, { useState } from 'react';
import { ControlBar } from './ControlBar';
import { SegmentNav } from './SegmentNav';
import { AssetGallery } from './AssetGallery';
import { ApprovalQueue } from './ApprovalQueue';
import { AvatarEditor } from './AvatarEditor';

export const CampaignHub: React.FC = () => {
  const [mode, setMode] = useState<'autonomous' | 'human'>('human');
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [showAvatarEditor, setShowAvatarEditor] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState('Logistics / Fleet Mgr');

  return (
    <div className="flex flex-col h-full w-full bg-astro-black relative overflow-hidden">
      
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none z-0"></div>

      {/* Top Bar */}
      <ControlBar mode={mode} setMode={setMode} />

      {/* Main 3-Column Layout */}
      <div className="flex flex-1 overflow-hidden relative z-10 border-t border-white/5">
        
        {/* Left: Context / Segments (20%) */}
        <div className="w-[20%] min-w-[240px] border-r border-white/5 bg-astro-dark/30 flex flex-col">
          <SegmentNav selected={selectedSegment} onSelect={setSelectedSegment} />
        </div>

        {/* Center: Asset Gallery (50%) */}
        <div className="flex-1 bg-black/20 flex flex-col relative overflow-hidden">
          <AssetGallery 
            onSelect={(id) => setSelectedAssetId(id)} 
            onOpenAvatarEditor={() => setShowAvatarEditor(true)}
            segment={selectedSegment}
          />
        </div>

        {/* Right: Approval Queue (30%) - Only visible in Human Mode or when asset selected */}
        <div className={`
          w-[30%] min-w-[320px] border-l border-white/5 bg-astro-dark/30 flex flex-col transition-all duration-500
          ${mode === 'human' ? 'translate-x-0' : 'translate-x-full absolute right-0 h-full'}
        `}>
          <ApprovalQueue selectedAssetId={selectedAssetId} onClose={() => setSelectedAssetId(null)} />
        </div>

      </div>

      {/* Avatar Editor Modal/Overlay */}
      {showAvatarEditor && (
        <AvatarEditor onClose={() => setShowAvatarEditor(false)} />
      )}
      
    </div>
  );
};