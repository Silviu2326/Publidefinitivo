import React, { useState } from 'react';
import { UploadCloud, FileText, Link, Database, Trash2, CheckCircle2, Loader2, RefreshCw } from 'lucide-react';

export const DataFeed: React.FC = () => {
  const [files, setFiles] = useState([
    { name: 'Sales_Playbook_v3.pdf', status: 'done', tags: ['Pricing', 'Objections'] },
    { name: 'Q4_Webinar_Transcript.txt', status: 'done', tags: ['Case Studies'] },
  ]);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="flex flex-col h-full p-6 overflow-y-auto custom-scrollbar">
      <h2 className="text-sm font-bold text-white mb-6 font-mono flex items-center gap-2">
        <Database size={14} className="text-astro-cyan" /> DATA INGESTION FEED
      </h2>

      {/* Drag & Drop Area */}
      <div 
        className={`
          border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 mb-8 relative overflow-hidden group
          ${isDragging 
            ? 'border-astro-cyan bg-astro-cyan/10' 
            : 'border-white/10 hover:border-white/30 bg-white/5'}
        `}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => { e.preventDefault(); setIsDragging(false); /* Handle drop logic */ }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)] bg-[length:250%_250%] animate-[scan_3s_linear_infinite] opacity-0 group-hover:opacity-100 pointer-events-none" />
        
        <UploadCloud size={32} className={`mx-auto mb-3 transition-colors ${isDragging ? 'text-astro-cyan' : 'text-gray-500'}`} />
        <p className="text-sm text-gray-300 font-medium">Drag neural assets here</p>
        <p className="text-xs text-gray-600 mt-2">PDF, DOCX, MP3, MP4</p>
      </div>

      {/* Live Connectors */}
      <div className="space-y-4 mb-8">
        <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Live Connectors</h3>
        
        <div className="bg-black/20 border border-white/5 rounded p-3">
           <div className="flex items-center gap-2 mb-2">
              <Link size={14} className="text-astro-cyan" />
              <input type="text" placeholder="https://website.com" className="bg-transparent text-sm text-white focus:outline-none placeholder-gray-700 w-full" />
           </div>
           <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
              <span className="flex items-center gap-1"><RefreshCw size={10} /> Auto-scan 24h</span>
              <span className="text-astro-green">ACTIVE</span>
           </div>
        </div>

        <div className="flex gap-2">
           <ConnectorButton icon="Drive" connected />
           <ConnectorButton icon="Notion" />
           <ConnectorButton icon="Slack" />
        </div>
      </div>

      {/* Ingested Assets */}
      <div className="flex-1">
        <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">Ingested Cortex</h3>
        <div className="space-y-2">
           {files.map((file, idx) => (
             <div key={idx} className="group flex flex-col bg-white/5 hover:bg-white/10 border border-white/5 rounded p-3 transition-colors">
                <div className="flex items-center justify-between mb-2">
                   <div className="flex items-center gap-2 overflow-hidden">
                      <FileText size={14} className="text-gray-400 flex-shrink-0" />
                      <span className="text-sm text-gray-200 truncate">{file.name}</span>
                   </div>
                   {file.status === 'done' ? (
                     <CheckCircle2 size={14} className="text-astro-green flex-shrink-0" />
                   ) : (
                     <Loader2 size={14} className="text-astro-cyan animate-spin flex-shrink-0" />
                   )}
                </div>
                <div className="flex gap-1 flex-wrap">
                   {file.tags.map(tag => (
                     <span key={tag} className="text-[9px] bg-black/50 border border-white/10 px-1.5 py-0.5 rounded text-gray-400 font-mono">
                       {tag}
                     </span>
                   ))}
                </div>
             </div>
           ))}
        </div>
      </div>

    </div>
  );
};

const ConnectorButton = ({ icon, connected }: any) => (
  <button className={`flex-1 py-2 rounded text-xs border transition-colors ${connected ? 'bg-astro-cyan/10 border-astro-cyan/30 text-astro-cyan' : 'bg-transparent border-white/10 text-gray-500 hover:border-white/30'}`}>
     {icon}
  </button>
);