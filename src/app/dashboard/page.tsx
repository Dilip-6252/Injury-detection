"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Scan, MessageSquare, AlertCircle, ArrowUpRight, 
  HeartPulse, Clock, ChevronRight, Zap,
  ShieldCheck, TrendingUp, MapPin
} from 'lucide-react';

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch for animations
  useEffect(() => {
    setTimeout(() => setMounted(true), 0);
  }, []);

  if (!mounted) return null;

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 pb-12">
      
      {/* --- HEADER: USER STATUS & GREETING --- */}
      <section className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-black tracking-tighter text-[#1A1A3F] leading-tight">
            System <span className="text-indigo-600">Overview.</span>
          </h1>
          <p className="text-slate-400 font-medium mt-2 flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-500" /> All diagnostic modules are synchronized and online.
          </p>
        </motion.div>

        <div className="flex items-center gap-4 bg-white p-3 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <MapPin size={20} />
          </div>
          <div className="pr-4">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Current Location</p>
            <p className="text-xs font-bold text-[#1A1A3F]">Hyderabad, TS</p>
          </div>
        </div>
      </section>

      {/* --- CORE MODULE LINKS (The "Connectivity" Hub) --- */}
      {/* --- CORE MODULE LINKS --- */}
<section className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <ModuleLink 
    title="AI Scanner" 
    desc="Analyze injuries via neural vision engine." 
    icon={Scan} 
    // Use the URL path, not the file system path
    href="/dashboard/scanner" 
    color="bg-indigo-600"
    status="Ready"
  />
  <ModuleLink 
    title="Medical Chat" 
    desc="Consult your private AI health agent." 
    icon={MessageSquare} 
    href="/dashboard/chat" 
    color="bg-[#1A1A3F]"
    status="2 New Tips"
  />
  <ModuleLink 
    title="Emergency SOS" 
    desc="Instant access to help and hospitals." 
    icon={AlertCircle} 
    href="/dashboard/emergency" 
    color="bg-rose-500"
    status="Secure"
  />
</section>

      {/* --- DATA INTEGRATION LAYER --- */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Activity from Scanner/Chat */}
        <div className="lg:col-span-8 bg-white rounded-[3.5rem] border border-slate-100 p-10 shadow-sm">
          <div className="flex items-center justify-between mb-10 px-2">
            <h3 className="font-black uppercase tracking-widest text-[11px] text-slate-400 flex items-center gap-2">
              <Clock size={14} /> Integrated Activity Feed
            </h3>
            <span className="text-[10px] font-black bg-slate-100 px-3 py-1 rounded-full text-slate-500">Live Sync</span>
          </div>

          <div className="space-y-4">
            <ActivityRow 
              icon={Scan} 
              label="Knee Scan Analysis" 
              timestamp="2 hours ago" 
              result="Grade 1 Sprain" 
              severity="Moderate" 
            />
            <ActivityRow 
              icon={MessageSquare} 
              label="AI Consultation" 
              timestamp="Yesterday" 
              result="Medication Advice" 
              severity="Low" 
            />
            <ActivityRow 
              icon={Scan} 
              label="Burn Assessment" 
              timestamp="Feb 14, 2026" 
              result="1st Degree Burn" 
              severity="Low" 
            />
          </div>
        </div>

        {/* Predictive & Vitals Side Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-indigo-900 rounded-[3.5rem] p-10 text-white relative overflow-hidden shadow-xl shadow-indigo-100">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <Zap size={18} className="text-indigo-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300">AI Recovery Projection</span>
              </div>
              <p className="text-2xl font-bold tracking-tight mb-8">
                Your recovery is ahead of schedule by <span className="text-indigo-400">14 hours.</span>
              </p>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: '78%' }} 
                  transition={{ duration: 1.5 }}
                  className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,1)]" 
                />
              </div>
            </div>
            <HeartPulse size={160} className="absolute bottom-[-40px] right-[-40px] text-white/5" />
          </div>

          <div className="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-black uppercase tracking-widest text-[10px] text-slate-400">Health Trend</h4>
              <TrendingUp size={14} className="text-emerald-500" />
            </div>
            <div className="flex items-end gap-2 h-16">
              {[30, 50, 40, 80, 60, 90, 100].map((h, i) => (
                <div key={i} className="flex-1 bg-indigo-50 rounded-t-lg transition-all hover:bg-indigo-200" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}

// --- HELPER COMPONENT: MODULE LINK ---
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ModuleLink({ title, desc, icon: Icon, href, color, status }: any) {
  return (
    <Link href={href}>
      <motion.div 
        whileHover={{ y: -8, scale: 1.02 }}
        className={`${color} p-9 rounded-[3.5rem] text-white shadow-xl hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden h-[260px] flex flex-col justify-between`}
      >
        <div className="relative z-10">
          <div className="h-14 w-14 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center mb-6">
            <Icon size={28} />
          </div>
          <h3 className="text-2xl font-black tracking-tighter mb-2">{title}</h3>
          <p className="text-white/60 text-[13px] font-medium leading-relaxed max-w-[200px]">{desc}</p>
        </div>
        <div className="relative z-10 flex justify-between items-center">
           <span className="text-[10px] font-black uppercase tracking-widest bg-black/20 px-3 py-1 rounded-full">{status}</span>
           <div className="h-10 w-10 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-indigo-400 group-hover:text-white transition-all">
             <ArrowUpRight size={20} />
           </div>
        </div>
        <Icon size={180} className="absolute bottom-[-50px] right-[-50px] opacity-[0.08] group-hover:scale-110 transition-transform duration-1000" />
      </motion.div>
    </Link>
  );
}

// --- HELPER COMPONENT: ACTIVITY ROW ---
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ActivityRow({ icon: Icon, label, timestamp, result, severity }: any) {
  return (
    <div className="group flex items-center justify-between p-5 rounded-3xl bg-slate-50/50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-xl transition-all cursor-pointer">
      <div className="flex items-center gap-5">
        <div className="h-12 w-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-indigo-600 transition-colors">
          <Icon size={20} />
        </div>
        <div>
          <p className="font-bold text-[#1A1A3F]">{label}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{timestamp} • {result}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
          severity === 'High' ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
        }`}>
          {severity} Risk
        </div>
        <ChevronRight size={18} className="text-slate-200 group-hover:text-indigo-400 transition-all" />
      </div>
    </div>
  );
}