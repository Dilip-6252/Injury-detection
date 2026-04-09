"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, Globe, 
  HeartPulse, Microscope, Award, 
  ArrowRight, Sparkles, Building2
} from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-8"
          >
            <Sparkles size={14} /> Redefining Diagnostics
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black text-[#1A1A3F] tracking-tighter mb-8"
          >
            The Future of <br />
            <span className="text-indigo-600 italic">Personal Health.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-slate-500 text-lg font-medium leading-relaxed"
          >
            CureLens combines advanced AI neural networks with world-class laboratory precision to give you insights that were previously invisible.
          </motion.p>
        </div>

        {/* Background Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
           <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200 rounded-full blur-[120px]" />
           <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-100 rounded-full blur-[120px]" />
        </div>
      </section>

      {/* --- MISSION CARDS --- */}
      <section className="px-6 py-24 bg-[#FDFDFF]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <ValueCard 
            icon={Microscope} 
            title="AI Precision" 
            desc="Our algorithms analyze biomarkers with 99.8% accuracy, identifying patterns before symptoms arise." 
          />
          <ValueCard 
            icon={ShieldCheck} 
            title="Data Security" 
            desc="Every report is encrypted with 256-bit HIPAA compliant protocols, ensuring your privacy is absolute." 
          />
          <ValueCard 
            icon={Globe} 
            title="Global Access" 
            desc="Bringing elite-level diagnostic power to your smartphone, no matter where you are in the world." 
          />
        </div>
      </section>

      {/* --- STORY SECTION --- */}
      <section className="px-6 py-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-square bg-slate-100 rounded-[4rem] overflow-hidden">
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img 
                 src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80" 
                 alt="Lab Tech" 
                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
               />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-[#1A1A3F] p-10 rounded-[3rem] text-white shadow-2xl hidden md:block">
               <p className="text-4xl font-black italic">10M+</p>
               <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">Biomarkers Analyzed</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="text-5xl font-black text-[#1A1A3F] tracking-tighter">Empowering Patients <br/>Through <span className="text-indigo-600 underline decoration-4 underline-offset-8">Data.</span></h2>
            <p className="text-slate-500 font-medium leading-loose">
              Founded in 2024, CureLens began with a simple question: Why is medical data so hard to understand? We set out to build a bridge between the complex world of clinical laboratory science and the everyday patient.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
               <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Award size={20} />
                  </div>
                  <span className="text-xs font-black uppercase text-[#1A1A3F]">NABL Certified</span>
               </div>
               <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Building2 size={20} />
                  </div>
                  <span className="text-xs font-black uppercase text-[#1A1A3F]">50+ Partner Labs</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto bg-[#1A1A3F] rounded-[4rem] p-16 text-center relative overflow-hidden">
           <h2 className="text-4xl md:text-5xl font-black text-white mb-8 relative z-10">Ready to unlock your health?</h2>
           <Link href="/sign-up">
              <button className="bg-white text-[#1A1A3F] px-12 py-5 rounded-full font-black uppercase tracking-widest text-xs hover:bg-indigo-500 hover:text-white transition-all relative z-10">
                 Join the Revolution <ArrowRight className="inline-block ml-2" size={16} />
              </button>
           </Link>
           <HeartPulse size={300} className="absolute bottom-[-100px] left-[-100px] text-white/5" />
        </div>
      </section>
    </div>
  );
}

// --- HELPER COMPONENT ---
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ValueCard({ icon: Icon, title, desc }: any) {
  return (
    <div className="p-12 bg-white rounded-[3.5rem] border border-slate-50 shadow-sm hover:shadow-2xl hover:shadow-indigo-100 transition-all group">
      <div className="h-16 w-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all">
        <Icon size={32} />
      </div>
      <h3 className="text-2xl font-black text-[#1A1A3F] mb-4 tracking-tight">{title}</h3>
      <p className="text-slate-400 font-medium leading-relaxed text-sm">{desc}</p>
    </div>
  );
}