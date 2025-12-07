import React from 'react';
import { Calculator, RefreshCw, FileSignature, CheckCircle2 } from 'lucide-react';

export const Ledger: React.FC = () => {
  const transactions = [
    { id: 'TX-992', date: '07/12/25', client: 'Acme Corp', amount: '$12,000', method: 'Stripe (Visa)', invoice: 'INV-2029' },
    { id: 'TX-991', date: '07/12/25', client: 'Global Logistics', amount: '$45,500', method: 'Wire Transfer', invoice: 'INV-2028' },
    { id: 'TX-990', date: '06/12/25', client: 'Omega Partners', amount: '$8,200', method: 'Stripe (Mastercard)', invoice: 'INV-2027' },
    { id: 'TX-989', date: '05/12/25', client: 'Beta Industries', amount: '$22,000', method: 'Wire Transfer', invoice: 'INV-2026' },
  ];

  return (
    <div className="flex flex-col h-full border-l border-white/5 bg-[#050505]">
       
       {/* Header */}
       <div className="h-12 border-b border-white/5 flex items-center justify-between px-6 bg-white/5">
          <h3 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest flex items-center gap-2">
             <Calculator size={14} className="text-astro-green" /> The Ledger (Booked)
          </h3>
          <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-astro-green animate-pulse" />
             <span className="text-[10px] font-mono text-astro-green">ERP SYNC: ON</span>
          </div>
       </div>

       {/* Table */}
       <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
             <thead className="bg-white/5 text-[10px] font-mono uppercase text-gray-500 sticky top-0">
                <tr>
                   <th className="p-3 pl-6 font-medium">Date</th>
                   <th className="p-3 font-medium">Client</th>
                   <th className="p-3 font-medium text-right">Amount</th>
                   <th className="p-3 font-medium text-right">Method</th>
                </tr>
             </thead>
             <tbody className="text-xs font-mono">
                {transactions.map((tx, i) => (
                   <tr key={tx.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                      <td className="p-3 pl-6 text-gray-500">{tx.date}</td>
                      <td className="p-3 text-white font-bold flex items-center gap-2">
                         {tx.client}
                         <CheckCircle2 size={10} className="text-astro-green opacity-0 group-hover:opacity-100 transition-opacity" />
                      </td>
                      <td className="p-3 text-right text-astro-green">{tx.amount}</td>
                      <td className="p-3 text-right text-gray-500">{tx.method}</td>
                   </tr>
                ))}
             </tbody>
          </table>
       </div>

       {/* Footer Action */}
       <div className="p-6 border-t border-white/5 bg-black/20">
          <button className="w-full py-3 bg-white/5 border border-white/10 rounded hover:bg-white/10 text-xs font-mono text-gray-300 flex items-center justify-center gap-2 transition-all group">
             <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
             FORCE SYNC TO SAP
          </button>
          <div className="text-center mt-2 text-[10px] text-gray-600 font-mono">
             Last sync: 2 minutes ago
          </div>
       </div>

    </div>
  );
};