import React from 'react';
import { Heart, Linkedin, Twitter, Mail } from 'lucide-react';

export const CareLog: React.FC = () => {
  const logs = [
    { id: 1, icon: Linkedin, text: "AstroKeeper congratulated Maria (CEO @ ClientX) on her promotion.", time: "2m ago", color: "text-blue-400" },
    { id: 2, icon: Mail, text: "Sent Monthly ROI Report to ClientY (Opened instantly).", time: "15m ago", color: "text-yellow-400" },
    { id: 3, icon: Twitter, text: "Detected complaint from ClientZ. Alerted support immediately.", time: "1h ago", color: "text-astro-red" },
  ];

  return (
    <div className="h-full flex flex-col p-4">
       <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2 mb-4">
          <Heart size={14} className="text-pink-500" /> Empathy Engine Log
       </h3>

       <div className="flex-1 space-y-2 overflow-y-auto custom-scrollbar">
          {logs.map(log => (
             <div key={log.id} className="flex items-center gap-4 p-2 rounded hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
                <div className={`p-1.5 bg-white/5 rounded-full ${log.color}`}>
                   <log.icon size={12} />
                </div>
                <div className="flex-1 text-xs text-gray-300">
                   {log.text}
                </div>
                <div className="text-[10px] font-mono text-gray-600">
                   {log.time}
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};