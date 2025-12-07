import React, { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';

export const SystemLog: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initialLogs = [
      `[10:45:02] AstroLaw: Email #4928 blocked. Keyword "Guaranteed" flagged.`,
      `[10:46:15] DataSync: Robinson List updated. 450 records removed from queue.`,
      `[10:50:00] Admin: User "Juan" changed daily call limits.`,
    ];
    setLogs(initialLogs);

    const interval = setInterval(() => {
      const msgs = [
         `[${new Date().toLocaleTimeString()}] AstroVoice: Call ID #8829 started (Consent Verified).`,
         `[${new Date().toLocaleTimeString()}] AuditTrail: Hash 0x92...a29 verified on ledger.`,
         `[${new Date().toLocaleTimeString()}] AstroGuard: Prevented call to DNC number +1 (555) ***-9921.`,
      ];
      const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
      setLogs(prev => [...prev.slice(-15), randomMsg]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="h-full w-full bg-black p-4 font-mono text-xs flex flex-col">
       <div className="flex items-center gap-2 text-gray-500 mb-2 uppercase tracking-widest text-[10px]">
          <Terminal size={12} /> System Audit Log
       </div>
       <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
          {logs.map((log, i) => (
             <div key={i} className="text-gray-400 hover:text-white transition-colors cursor-text">
                <span className="text-gray-600 mr-2">{'>'}</span>
                {log}
             </div>
          ))}
          <div className="animate-pulse text-astro-cyan">_</div>
       </div>
    </div>
  );
};