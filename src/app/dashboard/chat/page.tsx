"use client";
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Bot, User, Sparkles, 
  BrainCircuit, Activity, 
  ChevronRight, History, ShieldCheck,
  Mic, Paperclip, HeartPulse,
  Thermometer, AlertTriangle
} from 'lucide-react';

// --- TYPES ---
interface Message {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  type?: 'prediction' | 'advice' | 'general';
}

export default function MedicalChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'assistant', 
      content: "Hello. I am your AI Medical Concierge. I can help guide your recovery or predict potential health risks based on your symptoms. How are you feeling today?",
      type: 'general'
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [predictionStats, setPredictionStats] = useState({ inflammationProbability: 75, recoveryDaysMin: 4, recoveryDaysMax: 6, riskLevel: "Low" });
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Call REAL Backend API
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg] })
      });
      
      if (!response.ok) throw new Error("Failed to fetch");
      
      const aiResponse = await response.json();
      if (aiResponse.stats) {
        setPredictionStats(aiResponse.stats);
      }
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: aiResponse.role,
        content: aiResponse.content,
        type: aiResponse.type
      }]);
    } catch (err) {
      console.error(err);
      // Fallback
      setMessages(prev => [...prev, {
         id: (Date.now() + 1).toString(),
         role: 'assistant',
         content: "Sorry, I am having trouble connecting to my neural network.",
         type: 'general'
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] pt-28 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-160px)]">
        
        {/* --- LEFT: CHAT INTERFACE (8 Columns) --- */}
        <div className="lg:col-span-8 flex flex-col bg-white rounded-[3.5rem] border border-slate-100 shadow-xl shadow-indigo-100/20 overflow-hidden">
          
          {/* Chat Header */}
          <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-white/50 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center text-white shadow-lg">
                <Bot size={24} />
              </div>
              <div>
                <h2 className="font-black text-[#1A1A3F] tracking-tight">CureLens AI Agent</h2>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Guidance Engine v2.0</span>
                </div>
              </div>
            </div>
            <button className="p-3 rounded-xl hover:bg-slate-50 text-slate-400 transition-colors">
              <History size={20} />
            </button>
          </div>

          {/* Chat Area */}
          <div 
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth"
          >
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                      msg.role === 'assistant' ? 'bg-indigo-50 text-indigo-600' : 'bg-[#1A1A3F] text-white'
                    }`}>
                      {msg.role === 'assistant' ? <Sparkles size={18} /> : <User size={18} />}
                    </div>
                    
                    <div className={`p-6 rounded-[2rem] ${
                      msg.role === 'assistant' 
                        ? 'bg-slate-50 text-slate-700 rounded-tl-none border border-slate-100' 
                        : 'bg-[#6366F1] text-white rounded-tr-none shadow-lg shadow-indigo-100'
                    }`}>
                      {msg.type === 'prediction' && (
                        <div className="flex items-center gap-2 mb-3 text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-100/50 w-fit px-3 py-1 rounded-full">
                          <BrainCircuit size={12} /> Predictive Insight
                        </div>
                      )}
                      <p className="text-sm leading-relaxed font-medium">{msg.content}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-slate-50 p-6 rounded-[2rem] rounded-tl-none border border-slate-100 flex gap-2">
                    <span className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce delay-100" />
                    <span className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce delay-200" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input Area */}
          <div className="p-8 bg-white border-t border-slate-50">
            <form 
              onSubmit={handleSendMessage}
              className="relative flex items-center bg-slate-50 border border-slate-100 rounded-3xl px-6 py-4 focus-within:border-indigo-300 transition-all shadow-inner"
            >
              <button type="button" className="text-slate-400 hover:text-indigo-600 transition-colors">
                <Paperclip size={20} />
              </button>
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your symptoms or ask for guidance..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium px-4 py-2"
              />
              <div className="flex items-center gap-3">
                <button type="button" className="text-slate-400 hover:text-indigo-600 transition-colors">
                  <Mic size={20} />
                </button>
                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="bg-[#6366F1] text-white p-3 rounded-2xl hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:scale-95"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* --- RIGHT: PREDICTIONS & STATS (4 Columns) --- */}
        <div className="lg:col-span-4 space-y-6 overflow-y-auto pr-2">
          
          {/* Health Prediction Panel */}
          <div className="bg-[#1A1A3F] rounded-[3rem] p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Activity size={20} className="text-indigo-400" />
                </div>
                <h3 className="font-bold text-lg">Real-time Prediction</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                    <span>Inflammation Probability</span>
                    <span className="text-white">{predictionStats.inflammationProbability}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${predictionStats.inflammationProbability}%` }} className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                   <p className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-2">Likely Recovery Time</p>
                   <p className="text-2xl font-black italic tracking-tighter">{predictionStats.recoveryDaysMin}-{predictionStats.recoveryDaysMax} Days</p>
                </div>

                <div className="flex items-center gap-3 p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl">
                  <AlertTriangle className="text-orange-500 shrink-0" size={18} />
                  <p className="text-[11px] font-medium text-orange-200">
                    {predictionStats.riskLevel === 'Low' ? 'Secondary infection risk is low but monitor temperature.' : 'Elevated risk detected. Contact your GP or monitor symptoms closely.'}
                  </p>
                </div>
              </div>
            </div>
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/20 blur-[60px]" />
          </div>

          {/* Vital Signs Mock */}
          <div className="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm">
            <h4 className="text-[#1A1A3F] font-black uppercase tracking-widest text-[10px] mb-6">User Context Metrics</h4>
            <div className="space-y-4">
              {[
                { label: 'Avg Skin Temp', val: '36.8°C', icon: Thermometer, color: 'text-orange-500' },
                { label: 'Healing Progress', val: 'Level 2', icon: HeartPulse, color: 'text-rose-500' },
                { label: 'Data Points', val: '1,402', icon: ShieldCheck, color: 'text-emerald-500' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                  <div className="flex items-center gap-3">
                    <stat.icon size={16} className={stat.color} />
                    <span className="text-xs font-bold text-slate-500 uppercase">{stat.label}</span>
                  </div>
                  <span className="text-sm font-black text-[#1A1A3F]">{stat.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Guides */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-[2.5rem] p-6">
            <h4 className="font-bold text-indigo-900 text-sm mb-4">Suggested Guides</h4>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 bg-white rounded-xl text-xs font-bold text-indigo-600 hover:translate-x-1 transition-transform">
                Treating Swelling <ChevronRight size={14} />
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-white rounded-xl text-xs font-bold text-indigo-600 hover:translate-x-1 transition-transform">
                When to see a Doctor <ChevronRight size={14} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}