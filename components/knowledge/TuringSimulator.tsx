import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, ThumbsUp, ThumbsDown, User, Bot, Mic, Send } from 'lucide-react';

interface TuringSimulatorProps {
  onRewire: () => void;
}

export const TuringSimulator: React.FC<TuringSimulatorProps> = ({ onRewire }) => {
  const [messages, setMessages] = useState<any[]>([
    { role: 'system', text: 'Simulator Active. Select persona to begin.' }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [thoughtProcess, setThoughtProcess] = useState('');
  const [persona, setPersona] = useState('cfo');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    // User Message
    const newMsgs = [...messages, { role: 'user', text: input }];
    setMessages(newMsgs);
    setInput('');
    setIsThinking(true);
    setThoughtProcess('');

    // Simulate AI Thinking Process visualization
    const steps = [
      "Identifying intent...",
      "Scanning knowledge graph...",
      "Detected objection: 'High Price'...",
      `Applying persona: ${persona === 'cfo' ? 'ROI Focused' : 'Empathetic'}...`,
      "Drafting response..."
    ];

    for (const step of steps) {
       await new Promise(r => setTimeout(r, 600));
       setThoughtProcess(step);
    }

    // AI Response
    setIsThinking(false);
    setThoughtProcess('');
    setMessages(prev => [...prev, { 
      role: 'ai', 
      text: "I understand the concern about pricing. However, consider that for $2,000, you're getting the Enterprise Shield module included, which replaces your current $5,000 firewall solution.",
      needsFeedback: true 
    }]);
  };

  const handleEdit = (index: number) => {
    // Correct the AI
    const newMsgs = [...messages];
    newMsgs[index] = { 
       role: 'ai', 
       text: "I understand. If budget is tight, we can offer a 10% Fidelity Discount for annual commitment.", 
       corrected: true 
    };
    setMessages(newMsgs);
    onRewire(); // Trigger graph update
  };

  return (
    <div className="flex flex-col h-full">
      {/* Persona Config */}
      <div className="p-4 border-b border-white/5 bg-white/5">
        <h2 className="text-xs font-mono text-gray-500 uppercase mb-2 flex items-center gap-2">
           <User size={12} /> TURING TEST CONFIG
        </h2>
        <div className="flex gap-2">
           <select 
             className="bg-black border border-white/10 text-sm text-white rounded p-1.5 flex-1 focus:border-astro-cyan outline-none"
             value={persona}
             onChange={(e) => setPersona(e.target.value)}
           >
             <option value="cfo">Roleplay: Skeptical CFO</option>
             <option value="tech">Roleplay: Technical CTO</option>
             <option value="angry">Roleplay: Angry Client</option>
           </select>
           <div className="flex items-center gap-1 bg-black border border-white/10 px-2 rounded text-gray-400">
              <Mic size={14} />
              <span className="text-xs font-mono">Voice</span>
           </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
         {messages.map((msg, idx) => (
           <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              
              {msg.role === 'system' && (
                <div className="w-full text-center text-[10px] font-mono text-gray-600 my-2">- {msg.text} -</div>
              )}

              {msg.role !== 'system' && (
                <div className={`max-w-[85%] rounded-lg p-3 text-sm ${msg.role === 'user' ? 'bg-astro-cyan/10 text-white border border-astro-cyan/20' : 'bg-gray-800 text-gray-200'}`}>
                   {msg.text}
                </div>
              )}

              {/* Feedback UI for AI */}
              {msg.role === 'ai' && msg.needsFeedback && !msg.corrected && (
                <div className="flex gap-2 mt-2">
                   <button className="text-gray-500 hover:text-astro-green transition-colors"><ThumbsUp size={14} /></button>
                   <button 
                     onClick={() => handleEdit(idx)}
                     className="flex items-center gap-1 text-[10px] text-astro-red hover:bg-astro-red/10 px-2 py-0.5 rounded border border-transparent hover:border-astro-red transition-all"
                   >
                     <ThumbsDown size={14} /> BAD / EDIT
                   </button>
                </div>
              )}

              {msg.corrected && (
                 <div className="text-[10px] font-mono text-astro-green mt-1 flex items-center gap-1">
                    <CheckCircle2 size={10} /> Neural path rewired.
                 </div>
              )}
           </div>
         ))}

         {/* Thinking State */}
         {isThinking && (
           <div className="flex flex-col items-start max-w-[85%]">
              <div className="text-[10px] font-mono text-gray-500 mb-1 animate-pulse">
                 {'>'} {thoughtProcess}
              </div>
              <div className="bg-gray-800/50 p-3 rounded-lg flex gap-1">
                 <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                 <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                 <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
           </div>
         )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-black border-t border-white/5">
         <div className="relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Test your swarm..."
              className="w-full bg-white/5 border border-white/10 rounded-full pl-4 pr-10 py-2.5 text-sm text-white focus:outline-none focus:border-astro-cyan transition-colors"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 top-2 p-1 bg-astro-cyan text-black rounded-full hover:bg-white transition-colors"
            >
              <Send size={14} />
            </button>
         </div>
      </div>
    </div>
  );
};

const CheckCircle2 = ({size, className}: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
);