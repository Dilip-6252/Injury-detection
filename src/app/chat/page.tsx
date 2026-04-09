"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Bot, User, Sparkles, 
  Paperclip, Mic, ShieldCheck, 
  BrainCircuit, Activity, Info,
  History, FlaskConical, Zap
} from 'lucide-react';
import { useUser } from '@clerk/nextjs';

export default function AIConsultantPage() {
  const { user } = useUser();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: `Welcome to your Clinical AI Portal, ${user?.firstName || 'Patient'}. I have successfully synchronized with your recent Lab Results (#LAB-2026-04). How can I assist with your health data today?` 
    }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // Simulate AI clinical analysis
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Analysis complete. Looking at your Glucose and HbA1c levels from Tuesday: they are within the optimal range, though your hydration markers suggest you should increase water intake by 500ml daily. Would you like to see the trend chart?" 
      }]);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] flex flex-col lg:flex-row h-screen overflow-hidden">
      
      {/* --- LEFT SIDEBAR: CLINICAL CONTEXT --- */}
      <aside className="hidden lg:flex w-[380px] bg-white border-r border-slate-100 p-8 flex-col gap-8">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-black uppercase tracking-widest text-[9px] mb-3">
            <Zap size={14} fill="currentColor" /> Neural Engine v3.4
          </div>
          <h2 className="text-3xl font-black text-[#1A1A3F] tracking-tighter leading-tight">
            AI <span className="text-indigo-600">Consultant.</span>
          </h2>
          <p className="text-slate-400 text-xs font-bold mt-2">Active Clinical Session</p>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-4">Live Data Feeds</p>
          <ContextItem icon={FlaskConical} label="Biomarker Sync" value="Verified" color="text-emerald-500" />
          <ContextItem icon={History} label="Historical Trends" value="12 Records" color="text-indigo-500" />
          <ContextItem icon={Activity} label="Vitals Integration" value="Active" color="text-rose-500" />
        </div>

        <div className="mt-auto p-6 bg-slate-950 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl">
          <ShieldCheck className="absolute -right-4 -bottom-4 text-white/5" size={120} />
          <div className="relative z-10">
            <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2">Security Protocol</p>
            <p className="text-[11px] font-medium leading-relaxed opacity-70">
              Your conversation is end-to-end encrypted. AI interpretations are for informational purposes and should be reviewed by your GP.
            </p>
          </div>
        </div>
      </aside>

      {/* --- MAIN CHAT INTERFACE --- */}
      <main className="flex-1 flex flex-col bg-white">
        
        {/* Chat Header */}
        <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-100">
              <BrainCircuit size={24} />
            </div>
            <div>
              <h4 className="font-black text-[#1A1A3F] uppercase tracking-tighter">Clinical Intelligence</h4>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Processing Secure Data</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages Scrolling Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 lg:p-12 space-y-10 scroll-smooth bg-[#FBFCFF]"
        >
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-4 max-w-[85%] lg:max-w-[70%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`h-10 w-10 rounded-xl flex-shrink-0 flex items-center justify-center shadow-sm ${
                    msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-100 text-indigo-600'
                  }`}>
                    {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                  </div>
                  <div className={`p-6 rounded-[2rem] text-sm font-semibold leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[#1A1A3F] text-white rounded-tr-none' 
                      : 'bg-white border border-slate-100 text-slate-600 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Input Bar */}
        <div className="p-8 border-t border-slate-100 bg-white">
          <div className="max-w-4xl mx-auto relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-3 text-slate-300">
               <button className="hover:text-indigo-600 transition-colors"><Paperclip size={20} /></button>
               <div className="h-4 w-[1px] bg-slate-100" />
               <button className="hover:text-indigo-600 transition-colors"><Mic size={20} /></button>
            </div>
            
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask about your lab results, fasting requirements, or health trends..."
              className="w-full pl-24 pr-32 py-5 bg-slate-50 border border-slate-100 rounded-full text-sm font-bold text-[#1A1A3F] focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all"
            />

            <button 
              onClick={handleSendMessage}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-indigo-600 text-white px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all active:scale-95 flex items-center gap-2"
            >
              Consult <Send size={14} />
            </button>
          </div>
          <p className="text-center text-[9px] font-bold text-slate-300 uppercase tracking-[0.3em] mt-4">
            Authorized Medical AI Analysis • Session Encrypted
          </p>
        </div>
      </main>
    </div>
  );
}

// --- SUB-COMPONENT ---
function ContextItem({ icon: Icon, label, value, color }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
      <div className="flex items-center gap-3">
        <Icon size={16} className="text-slate-400" />
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">{label}</span>
      </div>
      <span className={`text-[10px] font-black uppercase tracking-widest ${color}`}>{value}</span>
    </div>
  );
}