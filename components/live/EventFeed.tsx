import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, Filter } from 'lucide-react';

interface FeedEvent {
  id: string;
  type: 'success' | 'progress' | 'risk' | 'system';
  message: string;
  target: string;
  timestamp: Date;
}

export const EventFeed: React.FC = () => {
  const [events, setEvents] = useState<FeedEvent[]>([
    { id: '1', type: 'success', message: 'Appointment Scheduled', target: '@JuanPerez', timestamp: new Date() },
    { id: '2', type: 'progress', message: 'Email Opened (2nd time)', target: '@AnaGomez', timestamp: new Date() },
    { id: '3', type: 'risk', message: 'Abrupt Hangup (>10s)', target: '@LogisticsCo', timestamp: new Date() },
  ]);
  const [filter, setFilter] = useState<'all' | 'success' | 'risk'>('all');

  // Simulate live feed
  useEffect(() => {
    const interval = setInterval(() => {
       const types: FeedEvent['type'][] = ['success', 'progress', 'risk', 'system'];
       const type = types[Math.floor(Math.random() * types.length)];
       const msgs = {
         success: ['Deal Closed', 'Payment Received', 'Meeting Booked'],
         progress: ['Email Clicked', 'Link Visited', 'Call Connected'],
         risk: ['Sentiment Drop', 'Competitor Mentioned', 'Call Failed'],
         system: ['A/B Test Complete', 'Latency Spike', 'Re-routing traffic']
       };
       const targets = ['@TechCorp', '@SolarSystems', '@FinBank', '@EduPlus', '@HealthCareInc'];
       
       const newEvent: FeedEvent = {
         id: Math.random().toString(36),
         type,
         message: msgs[type][Math.floor(Math.random() * msgs[type].length)],
         target: type === 'system' ? 'System' : targets[Math.floor(Math.random() * targets.length)],
         timestamp: new Date()
       };

       setEvents(prev => [newEvent, ...prev].slice(0, 50));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredEvents = filter === 'all' ? events : events.filter(e => e.type === filter);

  return (
    <div className="flex flex-col h-full">
      {/* Header & Filters */}
      <div className="p-4 border-b border-white/5 bg-white/5">
         <div className="flex justify-between items-center mb-3">
           <h2 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest">The Pulse</h2>
           <Filter size={12} className="text-gray-600" />
         </div>
         <div className="flex gap-2">
            <FilterBtn label="All" active={filter === 'all'} onClick={() => setFilter('all')} />
            <FilterBtn label="Sales" active={filter === 'success'} onClick={() => setFilter('success')} color="text-astro-green" />
            <FilterBtn label="Risks" active={filter === 'risk'} onClick={() => setFilter('risk')} color="text-astro-red" />
         </div>
      </div>

      {/* Timeline */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2">
         {filteredEvents.map(event => (
           <EventCard key={event.id} event={event} />
         ))}
      </div>
    </div>
  );
};

const FilterBtn = ({ label, active, onClick, color }: any) => (
  <button 
    onClick={onClick}
    className={`px-3 py-1 rounded text-[10px] font-mono border transition-all ${active ? 'bg-white/10 border-white/20 text-white' : 'bg-transparent border-transparent text-gray-600 hover:text-gray-400'}`}
  >
    <span className={active ? color : ''}>{label}</span>
  </button>
);

const EventCard: React.FC<{ event: FeedEvent }> = ({ event }) => {
  const styles = {
    success: { border: 'border-l-astro-green', icon: CheckCircle2, color: 'text-astro-green', bg: 'hover:bg-astro-green/5' },
    progress: { border: 'border-l-yellow-400', icon: Info, color: 'text-yellow-400', bg: 'hover:bg-yellow-400/5' },
    risk: { border: 'border-l-astro-red', icon: XCircle, color: 'text-astro-red', bg: 'hover:bg-astro-red/5' },
    system: { border: 'border-l-astro-cyan', icon: AlertTriangle, color: 'text-astro-cyan', bg: 'hover:bg-astro-cyan/5' },
  };
  
  const style = styles[event.type];
  const Icon = style.icon;

  return (
    <div className={`
      relative flex flex-col p-3 bg-black/40 border border-white/5 border-l-2 rounded-sm cursor-pointer transition-colors group
      ${style.border} ${style.bg}
    `}>
      <div className="flex justify-between items-start mb-1">
         <div className="flex items-center gap-2">
            <Icon size={12} className={style.color} />
            <span className="text-xs font-bold text-gray-200">{event.target}</span>
         </div>
         <span className="text-[9px] font-mono text-gray-600">{event.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
      </div>
      <p className="text-xs text-gray-400 pl-5">{event.message}</p>
    </div>
  );
};