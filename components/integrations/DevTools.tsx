import React from 'react';
    import { Code2, Key, Webhook, Copy } from 'lucide-react';
    
    export const DevTools: React.FC = () => {
      return (
        <div className="flex flex-col h-full">
          <div className="h-12 border-b border-white/10 flex items-center justify-between px-4 bg-[#0F0F0F]">
            <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
               <Code2 size={14} /> Developer Tools
            </h3>
          </div>
    
          <div className="flex-1 overflow-y-auto p-4 space-y-8 custom-scrollbar">
             
             {/* API Keys */}
             <div>
                <h4 className="text-[10px] text-gray-500 font-mono uppercase mb-3 flex items-center gap-2">
                   <Key size={12} /> API Credentials
                </h4>
                <div className="bg-black border border-white/10 rounded p-3 mb-2">
                   <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] text-white font-mono">sk_live_...9f2a</span>
                      <Copy size={10} className="text-gray-500 cursor-pointer hover:text-white" />
                   </div>
                   <div className="text-[9px] text-astro-green uppercase">Admin Access</div>
                </div>
                <button className="w-full py-1.5 border border-dashed border-gray-700 rounded text-[10px] text-gray-500 hover:text-white hover:border-gray-500 transition-colors uppercase font-mono">
                   Generate New Key
                </button>
             </div>
    
             {/* Webhook Listener */}
             <div>
                <h4 className="text-[10px] text-gray-500 font-mono uppercase mb-3 flex items-center gap-2">
                   <Webhook size={12} /> Incoming Webhooks
                </h4>
                <div className="bg-white/5 border border-white/10 rounded p-3 mb-2">
                   <label className="text-[9px] text-gray-500 block mb-1">Endpoint URL</label>
                   <div className="text-[10px] text-astro-cyan font-mono break-all mb-2">
                      https://api.astroorbit.ai/v1/hooks/829a...
                   </div>
                   <p className="text-[10px] text-gray-400 italic">
                      "Trigger welcome sequence when Shopify order placed."
                   </p>
                </div>
             </div>
    
             {/* Outgoing Webhooks */}
             <div>
                <h4 className="text-[10px] text-gray-500 font-mono uppercase mb-3">Outgoing Events</h4>
                <div className="space-y-2">
                   <div className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="accent-astro-cyan" />
                      <span className="text-xs text-gray-300 font-mono">deal.closed_won</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <input type="checkbox" className="accent-astro-cyan" />
                      <span className="text-xs text-gray-300 font-mono">lead.qualified</span>
                   </div>
                </div>
                <input 
                  type="text" 
                  placeholder="https://your-server.com/callback"
                  className="w-full bg-black border border-white/10 rounded p-2 text-[10px] text-white mt-3 focus:border-astro-cyan outline-none font-mono"
                />
             </div>
    
          </div>
        </div>
      );
    };