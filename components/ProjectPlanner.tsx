
import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Calculator, 
  Clock, 
  ShieldCheck, 
  Trash2,
  Lightbulb,
  Building2,
  HardHat
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
}

const ProjectPlanner: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Welcome! I'm your Geo 3D Project Assistant. I'm specialized in BIM planning, material estimation, and construction timelines. How can I assist your build today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const getBotResponse = (input: string): string => {
    const query = input.toLowerCase();
    
    if (query.includes('cost') || query.includes('budget') || query.includes('price')) {
      return "Current market analysis for Indian residential projects suggests a budget of ₹1,800 - ₹2,500/sq.ft for standard finishes. Premium BIM-integrated builds with smart systems typically start at ₹3,200/sq.ft. Shall I calculate a rough estimate based on your square footage?";
    }
    if (query.includes('time') || query.includes('duration') || query.includes('long')) {
      return "A typical G+1 villa requires approximately 12 months from excavation to handover. This includes 5 months for the structure (RCC), 4 months for MEP and internal masonry, and 3 months for finishes and external site work.";
    }
    if (query.includes('material') || query.includes('concrete') || query.includes('brick')) {
      return "We recommend M25 grade Ready-Mix Concrete for durability and AAC blocks for superior thermal insulation. For high-end facades, double-glazed units (DGU) are essential to reduce solar heat gain in the Indian climate.";
    }
    if (query.includes('permit') || query.includes('legal') || query.includes('approval')) {
      return "You'll need a Khata certificate, sanction plan approval from your local municipality (e.g., BBMP, MCGM), and NOCs from Fire and Environmental departments. Our system can help track these documents in the 'Collaboration' tab.";
    }
    if (query.includes('safety') || query.includes('risk')) {
      return "Major construction risks include site excavation cave-ins, structural deflection during slab casting, and MEP clashes. I recommend running a 'Clash Detection' check on your 3D BIM model before beginning site work.";
    }
    if (query.includes('hi') || query.includes('hello') || query.includes('hey')) {
      return "Hello! Ready to plan. You can ask me about cost estimates, material selection, or project timelines.";
    }

    return "That sounds interesting! To provide a more accurate BIM-driven roadmap, could you specify the total construction area or the intended use (Residential, Commercial, Industrial)?";
  };

  const handleSendMessage = (text: string = inputValue) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: getBotResponse(text),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const quickActions = [
    { label: "Cost Calc", icon: Calculator, query: "Show me average construction costs per sq ft" },
    { label: "Villa Timeline", icon: Clock, query: "What is the timeline for a 3000 sq ft villa?" },
    { label: "Permit Help", icon: ShieldCheck, query: "What legal permits do I need for a new building?" },
    { label: "Material Mix", icon: Building2, query: "Suggest the best material mix for a sustainable office" }
  ];

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-2xl flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full"></div>
        <div className="flex items-center gap-4 relative z-10">
           <div className="p-3 bg-blue-600 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              <Bot size={28} />
           </div>
           <div>
              <h1 className="text-xl font-black uppercase tracking-tight">Geo 3D Assistant</h1>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Local Engine v3.0 Active</p>
              </div>
           </div>
        </div>
        <button onClick={() => setMessages([messages[0]])} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-500 hover:text-white relative z-10"><Trash2 size={20} /></button>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/20 custom-scrollbar">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-4 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${msg.sender === 'bot' ? 'bg-slate-900 text-white' : 'bg-blue-600 text-white'}`}>
                  {msg.sender === 'bot' ? <Bot size={20} /> : <User size={20} />}
                </div>
                <div className={`max-w-[80%] flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`px-5 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.sender === 'bot' ? 'bg-white border border-slate-200 text-slate-800 rounded-tl-none' : 'bg-blue-600 text-white rounded-tr-none'}`}>
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1.5 font-bold uppercase tracking-tighter">{msg.timestamp}</span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm"><Bot size={20} /></div>
                <div className="bg-white border border-slate-200 px-5 py-4 rounded-2xl rounded-tl-none flex gap-1 items-center shadow-sm">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex gap-2 overflow-x-auto scrollbar-hide">
            {quickActions.map((action, i) => (
              <button key={i} onClick={() => handleSendMessage(action.query)} className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm whitespace-nowrap"><action.icon size={14} />{action.label}</button>
            ))}
          </div>

          <div className="p-4 bg-white border-t border-slate-200">
             <div className="max-w-4xl mx-auto flex gap-3">
                <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Discuss project scope, costs, or material BIM data..." className="flex-1 bg-slate-100 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-blue-600 outline-none text-slate-800 text-sm font-semibold" />
                <button onClick={() => handleSendMessage()} disabled={!inputValue.trim() || isTyping} className="p-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg disabled:opacity-50"><Send size={22} /></button>
             </div>
          </div>
        </div>

        <div className="hidden lg:flex flex-col gap-4 w-80">
           <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
              <div className="flex items-center gap-3 text-blue-600 border-b border-slate-100 pb-3">
                 <Lightbulb size={24} />
                 <h3 className="font-black text-xs uppercase tracking-widest">BIM Insights</h3>
              </div>
              <div className="space-y-4">
                 <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-[11px] text-slate-700 leading-relaxed font-medium">
                    <span className="font-black text-amber-800 block mb-1 uppercase tracking-tighter">Budget Control:</span>
                    Site labor costs in tier-1 cities are trending up by 8%. Lock in contracts early to mitigate inflation.
                 </div>
                 <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl text-[11px] text-slate-700 leading-relaxed font-medium">
                    <span className="font-black text-blue-800 block mb-1 uppercase tracking-tighter">BIM Workflow:</span>
                    Integrate structural models with MEP models early to avoid 95% of on-site drilling rework.
                 </div>
              </div>
           </div>

           <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl flex-1 relative overflow-hidden flex flex-col justify-between">
              <div>
                <HardHat size={48} className="text-blue-500 mb-4 opacity-50" />
                <h3 className="font-black text-lg mb-2 leading-tight uppercase">Strategic Marketplace</h3>
                <p className="text-slate-400 text-xs leading-relaxed">Instantly match your project scope with the top-rated local contractors in our verified ecosystem.</p>
              </div>
              <button className="w-full py-3 bg-blue-600 rounded-xl text-xs font-black uppercase tracking-[0.2em] hover:bg-blue-700 transition shadow-lg">Browse Pros</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPlanner;
