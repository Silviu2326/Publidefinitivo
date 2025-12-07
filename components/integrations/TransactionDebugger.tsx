import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Bug, Filter, ChevronRight, ChevronDown } from 'lucide-react';

interface Log {
  id: number;
  time: string;
  method: string;
  target: string;
  status: number;
  latency: string;
  payload?: object;
  error?: string;
}

export const TransactionDebugger: React.FC = () => {
  const [logs, setLogs] = useState<Log[]>([
     { id: 1, time: '10:00:01', method: 'POST', target: 'Salesforce /api/lead', status: 400, latency: '120ms', error: "Validation Error: Field 'Industry' is missing" },
     { id: 2, time: '10:00:05', method: 'GET', target: 'Stripe /invoices', status: 200, latency: '85ms' },
  ]);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
       const newLog: Log = {
          id: Date.now(),
          time: new Date().toLocaleTimeString(),
          method: Math.random() > 0.5 ? 'POST' : 'GET',
          target: Math.random() > 0.5 ? 'Slack /hooks/notify' : 'Google /calendar/v3',
          status: 200,
          latency: `${Math.floor(Math.random() * 200)}ms`,
          payload: { id: "usr_123", event: "sync" }
       };
       setLogs(prev => [...prev.slice(-20), newLog]);
       
       if (scrollRef.current) {
         scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
       }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full w-full bg-black p-4 font-mono text-xs flex flex-col">
       
       {/* Toolbar */}
       <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
          <div className="flex items-center gap-2 text-gray-400 uppercase tracking-widest text-[10px]">
             <Terminal size={12} /> Real-Time HTTP Logs
          </div>
          <div className="flex gap-2">
             <button className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-white px-2 py-1 rounded border border-transparent hover:border-white/10">
                <Bug size={10} /> Errors Only
             </button>
             <button className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-white px-2 py-1 rounded border border-transparent hover:border-white/10">
                <Filter size={10} /> Filter
             </button>
          </div>
       </div>

       {/* Log List */}
       <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
          {logs.map((log) => (
             <div key={log.id} className="group">
                <div 
                   onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}
                   className="flex items-center gap-4 hover:bg-white/5 p-1 rounded cursor-pointer text-gray-400 hover:text-white transition-colors"
                >
                   <span className="text-gray-600 w-16">{log.time}</span>
                   <span className={`w-10 font-bold ${log.status >= 400 ? 'text-astro-red' : 'text-astro-green'}`}>{log.status}</span>
                   <span className="w-12 text-astro-cyan">{log.method}</span>
                   <span className="flex-1 truncate">{log.target}</span>
                   <span className="text-gray-600 w-16 text-right">{log.latency}</span>
                   <span className="text-gray-600">
                      {expandedId === log.id ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                   </span>
                </div>

                {/* Expanded Details */}
                {expandedId === log.id && (
                   <div className="bg-[#111] border-l-2 border-white/10 ml-2 pl-4 py-2 my-1 text-gray-500">
                      {log.error && (
                         <div className="text-astro-red mb-2 font-bold">Error: {log.error}</div>
                      )}
                      <div>Request Payload:</div>
                      <pre className="text-astro-cyan mt-1">
                         {JSON.stringify(log.payload || { note: "Standard payload" }, null, 2)}
                      </pre>
                   </div>
                )}
             </div>
          ))}
       </div>

    </div>
  );
};