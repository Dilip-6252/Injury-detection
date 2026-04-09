"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, Clock, 
  Calendar, Beaker, 
  ArrowLeft, ShieldCheck, 
  FlaskConical, Printer, Share2
} from 'lucide-react';
import Link from 'next/link';

const HISTORY_DATA = [
  {
    id: 'LAB-2026-001',
    date: 'Feb 21, 2026',
    tests: ['Hematology Panel', 'Neural Recovery Screening'],
    status: 'Ready',
    lab: 'Central AI Diagnostic Hub',
    type: 'Diagnostic'
  },
  {
    id: 'LAB-2026-002',
    date: 'Feb 15, 2026',
    tests: ['Metabolic Profile', 'Vitamin D3'],
    status: 'Processing',
    lab: 'Apex Clinical Labs',
    type: 'Follow-up'
  },
  {
    id: 'LAB-2025-098',
    date: 'Dec 10, 2025',
    tests: ['Inflammation Marker (CRP)'],
    status: 'Archived',
    lab: 'City General Lab',
    type: 'Emergency'
  }
];

export default function StandaloneHistoryPage() {
  const [filter, setFilter] = useState('All');

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-12">
      <div className="max-w-6xl mx-auto">
        
        {/* --- NAVIGATION & TITLE --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="space-y-2">
            <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors text-xs font-bold uppercase tracking-widest mb-4">
              <ArrowLeft size={14} /> Back to Portal
            </Link>
            <h1 className="text-5xl font-black tracking-tighter text-[#1A1A3F]">
              Medical <span className="text-indigo-600">Records.</span>
            </h1>
            <p className="text-slate-400 font-medium">Your centralized history for all laboratory diagnostic bookings.</p>
          </div>

          <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-1">
            {['All', 'Ready', 'Processing'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-6 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${
                  filter === tab ? 'bg-[#1A1A3F] text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* --- RECORD LIST --- */}
        <div className="space-y-6">
          <AnimatePresence>
            {HISTORY_DATA.filter(item => filter === 'All' || item.status === filter).map((record, index) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all group relative overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
                  
                  {/* Test Info */}
                  <div className="flex items-start gap-6">
                    <div className={`h-16 w-16 rounded-2xl flex items-center justify-center shadow-inner ${
                      record.status === 'Ready' ? 'bg-emerald-50 text-emerald-500' : 
                      record.status === 'Processing' ? 'bg-indigo-50 text-indigo-500' : 
                      'bg-slate-50 text-slate-300'
                    }`}>
                      <FlaskConical size={28} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{record.id}</span>
                        <StatusBadge status={record.status} />
                      </div>
                      <h3 className="text-2xl font-black text-[#1A1A3F] tracking-tight group-hover:text-indigo-600 transition-colors">
                        {record.tests.join(' + ')}
                      </h3>
                      <div className="flex items-center gap-4 mt-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1.5"><Calendar size={14} /> {record.date}</span>
                        <span className="flex items-center gap-1.5"><Beaker size={14} /> {record.lab}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 border-t lg:border-t-0 pt-6 lg:pt-0 border-slate-50">
                    {record.status === 'Ready' ? (
                      <>
                        <button className="flex items-center gap-2 bg-[#1A1A3F] text-white px-6 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.1em] hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-100">
                          <Download size={16} /> Download PDF
                        </button>
                        <button className="p-3.5 bg-slate-50 text-slate-400 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                          <Printer size={18} />
                        </button>
                      </>
                    ) : (
                      <div className="flex items-center gap-3 px-6 py-3.5 bg-slate-50 rounded-2xl text-slate-400 text-[10px] font-black uppercase tracking-widest">
                        <Clock size={16} className="animate-spin-slow" /> Awaiting Lab Release
                      </div>
                    )}
                    <button className="p-3.5 bg-slate-50 text-slate-400 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                      <Share2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Watermark Decoration */}
                <ShieldCheck size={120} className="absolute bottom-[-30px] right-[-30px] text-slate-50 opacity-50 group-hover:text-indigo-50 transition-colors" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* --- FOOTER NOTE --- */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2">
            <ShieldCheck size={14} className="text-emerald-500" /> All records are end-to-end encrypted and HIPAA compliant
          </p>
        </div>
      </div>
    </div>
  );
}

// --- HELPER COMPONENT ---
function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Ready: "bg-emerald-50 text-emerald-600 border-emerald-100",
    Processing: "bg-indigo-50 text-indigo-600 border-indigo-100",
    Archived: "bg-slate-100 text-slate-400 border-slate-200"
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest border ${styles[status]}`}>
      {status}
    </span>
  );
}