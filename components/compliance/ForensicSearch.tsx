import React, { useState } from 'react';
import { Search, FileText, Phone, StopCircle, Fingerprint, Download, CheckCircle2, Globe } from 'lucide-react';

export const ForensicSearch: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [hasResults, setHasResults] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.length > 2) {
      setHasResults(true);
    }
  };

  return (
    <div className="flex flex-col h-full">
      
      {/* Search Header */}
      <div className="p-8 border-b border-white/10 bg-[#080808]">
         <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
               <Search size={18} className="text-astro-cyan" />
            </div>
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Email, Phone, Transaction Hash or Keyword..."
              className="w-full bg-[#0F0F0F] border border-white/10 rounded-lg py-4 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-astro-cyan/50 focus:shadow-[0_0_20px_rgba(0,224,255,0.1)] transition-all font-mono text-sm"
            />
            {hasResults && (
               <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-astro-green font-mono flex items-center gap-1">
                  <CheckCircle2 size={12} /> RECORD FOUND
               </div>
            )}
         </form>
         <div className="text-center mt-3 text-[10px] text-gray-600 font-mono">
            SECURE QUERY • IMMUTABLE LOGS • FORENSIC READY
         </div>
      </div>

      {/* Results Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar relative">
         {!hasResults ? (
            <div className="flex flex-col items-center justify-center h-full opacity-30">
               <Fingerprint size={64} className="text-gray-500 mb-4" />
               <p className="text-gray-400 font-mono text-xs tracking-widest">WAITING FOR QUERY...</p>
            </div>
         ) : (
            <div className="max-w-3xl mx-auto py-12 px-8">
               
               {/* Header Info */}
               <div className="flex justify-between items-end mb-12 pb-4 border-b border-white/10">
                  <div>
                     <h3 className="text-xl font-bold text-white mb-1">Evidence Chain: {searchTerm}</h3>
                     <div className="text-xs text-gray-500 font-mono">Target ID: <span className="text-white">usr_8f92a001</span> | Status: <span className="text-astro-red">BLOCKED (DNC)</span></div>
                  </div>
                  <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded text-xs font-bold font-mono hover:bg-gray-200 transition-colors">
                     <Download size={14} /> EXPORT LEGAL PACKAGE (.ZIP)
                  </button>
               </div>

               {/* Timeline */}
               <div className="relative border-l-2 border-white/10 pl-8 space-y-12">
                  
                  <TimelineEvent 
                     date="01 Feb 2025" time="10:00:22 AM"
                     type="INBOUND OPT-IN"
                     icon={Globe}
                     details="Lead captured via Web Form (Pricing Page). Checked 'I agree to terms'."
                     meta="IP: 192.168.1.45 | User-Agent: Chrome/120.0"
                     proof="View Screenshot"
                     status="verified"
                  />

                  <TimelineEvent 
                     date="02 Feb 2025" time="09:15:00 AM"
                     type="OUTBOUND EMAIL"
                     icon={FileText}
                     details="Email sent by AstroScribe. Subject: 'Your pricing inquiry'."
                     meta="SMTP ID: 4921-A | Opened: Yes"
                     proof="View Email Copy"
                     status="verified"
                  />

                  <TimelineEvent 
                     date="02 Feb 2025" time="09:20:15 AM"
                     type="USER RESPONSE"
                     icon={StopCircle}
                     details="User replied with keyword: 'STOP'."
                     meta="Sentiment: Negative | Intent: Unsubscribe"
                     proof="View Thread"
                     status="alert"
                  />

                  <TimelineEvent 
                     date="02 Feb 2025" time="09:20:16 AM"
                     type="AUTO-COMPLIANCE"
                     icon={Fingerprint}
                     details="AstroGuard executed block. Added to Global DNC List."
                     meta="Hash: 0x892...129 | Latency: 1s"
                     proof="Ledger Verified"
                     status="success"
                  />

               </div>

            </div>
         )}
      </div>

    </div>
  );
};

const TimelineEvent = ({ date, time, type, icon: Icon, details, meta, proof, status }: any) => {
   const colors = {
      verified: 'text-astro-cyan border-astro-cyan',
      alert: 'text-astro-red border-astro-red',
      success: 'text-astro-green border-astro-green',
   };

   // @ts-ignore
   const colorClass = colors[status] || 'text-gray-400 border-gray-600';

   return (
      <div className="relative group">
         {/* Dot */}
         <div className={`absolute -left-[41px] top-0 w-5 h-5 bg-[#080808] border-2 rounded-full flex items-center justify-center ${colorClass}`}>
            <div className={`w-1.5 h-1.5 rounded-full ${status === 'verified' ? 'bg-astro-cyan' : status === 'alert' ? 'bg-astro-red' : 'bg-astro-green'}`} />
         </div>

         {/* Content */}
         <div className="bg-[#0F0F0F] border border-white/5 rounded p-4 relative group-hover:border-white/20 transition-colors">
            <div className="flex justify-between items-start mb-2">
               <div className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border bg-opacity-10 ${colorClass}`}>
                  {type}
               </div>
               <div className="text-right">
                  <div className="text-xs text-white font-mono">{date}</div>
                  <div className="text-[10px] text-gray-500 font-mono">{time}</div>
               </div>
            </div>
            
            <div className="flex gap-3 mb-3">
               <Icon size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
               <p className="text-sm text-gray-300 leading-snug">{details}</p>
            </div>

            <div className="border-t border-white/5 pt-2 mt-2 flex justify-between items-center">
               <div className="text-[10px] text-gray-600 font-mono">{meta}</div>
               <button className="text-[10px] text-astro-cyan hover:underline font-mono flex items-center gap-1">
                  [{proof}]
               </button>
            </div>
         </div>
      </div>
   );
}