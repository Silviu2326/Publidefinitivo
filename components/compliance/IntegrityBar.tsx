import React from 'react';
import { ShieldCheck, Lock, FileKey, AlertOctagon } from 'lucide-react';

export const IntegrityBar: React.FC = () => {
  return (
    <div className="h-16 bg-[#050505] border-b border-white/10 flex items-center justify-between px-6 z-20">
      
      {/* Brand / Title */}
      <div className="flex items-center gap-3">
         <div className="p-2 bg-white/5 rounded border border-white/10 text-gray-300">
            <ShieldCheck size={20} />
         </div>
         <div>
            <h2 className="text-sm font-bold text-gray-200 font-mono uppercase tracking-widest">AstroVault</h2>
            <div className="text-[10px] text-gray-500 font-mono">Audit & Compliance Node</div>
         </div>
      </div>

      {/* Shields Status */}
      <div className="flex items-center gap-6">
         <StatusBadge label="GDPR" active country="EU" />
         <StatusBadge label="CCPA" active country="US-CA" />
         <StatusBadge label="TCPA" active country="US" />
         <StatusBadge label="CAN-SPAM" active country="GLOBAL" />
      </div>

      {/* Security Certs */}
      <div className="flex items-center gap-6">
         <div className="flex items-center gap-2 text-[10px] text-astro-cyan font-mono bg-astro-cyan/5 px-3 py-1.5 rounded border border-astro-cyan/20">
            <Lock size={12} />
            AES-256 ENCRYPTED
         </div>
         <div className="flex items-center gap-2 text-[10px] text-gray-400 font-mono">
            <FileKey size={12} />
            <span className="opacity-50">BLOCKCHAIN LEDGER:</span>
            <span className="text-white">ACTIVE</span>
         </div>
      </div>

      {/* Risk Counter */}
      <div className="flex items-center gap-3 pl-6 border-l border-white/10">
         <AlertOctagon size={18} className="text-astro-green" />
         <div>
            <div className="text-[9px] uppercase text-gray-500 font-mono font-bold">Injections Detected</div>
            <div className="text-lg font-mono font-bold text-astro-green leading-none">0</div>
         </div>
      </div>

    </div>
  );
};

const StatusBadge = ({ label, active, country }: any) => (
  <div className={`flex flex-col items-center opacity-${active ? '100' : '30'}`}>
     <div className="text-[10px] font-bold text-white tracking-wider mb-1 flex items-center gap-1">
        {active && <div className="w-1.5 h-1.5 bg-astro-green rounded-full shadow-[0_0_5px_#00FF94]" />}
        {label}
     </div>
     <div className="text-[9px] text-gray-600 font-mono">{country}</div>
  </div>
);