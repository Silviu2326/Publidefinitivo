import React, { useState } from 'react';
import { Mail, MessageCircle, Smartphone, Pause, Edit3, Send } from 'lucide-react';

export const OmniChat: React.FC = () => {
  const [activeTab, setActiveTab] = useState('email');
  const [paused, setPaused] = useState(false);

  return (
    <div className="flex flex-col h-full bg-astro-dark/30">
       
       {/* Tabs */}
       <div className="flex border-b border-white/5 bg-white/5">
          <Tab icon={Mail} active={activeTab === 'email'} onClick={() => setActiveTab('email')} />
          <Tab icon={MessageCircle} active={activeTab === 'wa'} onClick={() => setActiveTab('wa')} />
          <Tab icon={Smartphone} active={activeTab === 'sms'} onClick={() => setActiveTab('sms')} />
       </div>

       {/* Chat History */}
       <div className="flex-1 p-4 space-y-4 overflow-y-auto custom-scrollbar">
          <ChatBubble side="left" text="Can you send me the case study for the Pharma industry?" time="10:42 AM" />
          <ChatBubble side="right" text="Sending it right now. I'm also including a comparison with competitors." time="10:43 AM" />
          <ChatBubble side="left" text="Thanks. What about pricing?" time="10:45 AM" />
       </div>

       {/* Ghost Text Area (Thinking) */}
       <div className="p-4 bg-black/40 border-t border-white/5 relative">
          
          {/* AI Thought Process */}
          <div className="text-[10px] text-gray-500 font-mono mb-2 flex items-center gap-2">
             <span className="w-1.5 h-1.5 bg-astro-cyan rounded-full animate-pulse" />
             AI THINKING PROCESS:
          </div>
          <div className="bg-gray-800/30 p-2 rounded text-[10px] text-astro-cyan font-mono mb-3 border border-dashed border-white/10">
             [Context: Pricing Inquiry] → [Check: Enterprise Tier] → [Action: Draft Response]
          </div>

          {/* Ghost Input */}
          <div className={`
             relative rounded-lg border p-3 transition-all
             ${paused ? 'border-yellow-400 bg-yellow-400/5' : 'border-white/10 bg-white/5'}
          `}>
             <textarea 
               className="w-full bg-transparent text-sm text-gray-300 focus:outline-none resize-none h-20"
               defaultValue="Our pricing starts at $20k/year. However, for your volume, we can discuss a custom tier."
             />
             
             {/* Controls */}
             <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/5">
                <button 
                  onClick={() => setPaused(!paused)}
                  className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded transition-colors ${paused ? 'bg-yellow-400 text-black' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
                >
                   {paused ? <Edit3 size={12} /> : <Pause size={12} />}
                   {paused ? 'EDITING MODE' : 'PAUSE & EDIT'}
                </button>
                <button className="text-astro-cyan hover:text-white">
                   <Send size={14} />
                </button>
             </div>
          </div>
       </div>

    </div>
  );
};

const Tab = ({ icon: Icon, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`flex-1 py-3 flex justify-center items-center border-b-2 transition-colors ${active ? 'border-astro-cyan text-astro-cyan bg-astro-cyan/5' : 'border-transparent text-gray-600 hover:text-gray-400'}`}
  >
     <Icon size={16} />
  </button>
);

const ChatBubble = ({ side, text, time }: any) => (
  <div className={`flex flex-col ${side === 'right' ? 'items-end' : 'items-start'}`}>
     <div className={`max-w-[85%] p-3 rounded-lg text-sm ${side === 'right' ? 'bg-astro-cyan/20 text-white border border-astro-cyan/30' : 'bg-gray-800 text-gray-300'}`}>
        {text}
     </div>
     <span className="text-[10px] text-gray-600 mt-1">{time}</span>
  </div>
);