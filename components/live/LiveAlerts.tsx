import React, { useState, useEffect } from 'react';
import { DollarSign, AlertTriangle } from 'lucide-react';

export const LiveAlerts: React.FC = () => {
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    // Simulate incoming critical alerts
    const interval = setInterval(() => {
       if (Math.random() > 0.7) {
          const type = Math.random() > 0.5 ? 'sale' : 'warning';
          const newAlert = {
             id: Date.now(),
             type,
             message: type === 'sale' ? `New Contract: $${(Math.random()*10).toFixed(1)}k closed!` : 'High disconnect rate on Voice Node 4',
          };
          setAlerts(prev => [...prev, newAlert]);
          
          // Auto remove after 5s
          setTimeout(() => {
             setAlerts(prev => prev.filter(a => a.id !== newAlert.id));
          }, 5000);
       }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 w-full max-w-md pointer-events-none">
       {alerts.map(alert => (
         <div 
           key={alert.id}
           className={`
             animate-bounce flex items-center gap-3 px-6 py-3 rounded-full shadow-2xl backdrop-blur-md border pointer-events-auto cursor-pointer
             ${alert.type === 'sale' ? 'bg-astro-green/20 border-astro-green text-white' : 'bg-red-500/20 border-red-500 text-red-200'}
           `}
         >
           <div className={`p-1 rounded-full ${alert.type === 'sale' ? 'bg-astro-green text-black' : 'bg-red-500 text-white'}`}>
              {alert.type === 'sale' ? <DollarSign size={16} /> : <AlertTriangle size={16} />}
           </div>
           <span className="font-bold text-sm">{alert.message}</span>
         </div>
       ))}
    </div>
  );
};