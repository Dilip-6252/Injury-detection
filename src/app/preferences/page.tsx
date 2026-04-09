"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, Bell, Shield, Eye, 
  Brain, Zap, Smartphone, Globe,
  Lock, Save, Check, Info
} from 'lucide-react';

export default function PreferencesPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-12 pb-24">
      <div className="max-w-4xl mx-auto">
        
        {/* --- HEADER --- */}
        <header className="mb-12">
          <div className="flex items-center gap-3 text-indigo-600 font-black uppercase tracking-widest text-[10px] mb-3">
            <Settings size={14} /> System Configuration
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-[#1A1A3F]">
            User <span className="text-indigo-600">Preferences.</span>
          </h1>
          <p className="text-slate-400 font-medium mt-2">Tailor your diagnostic experience and data privacy boundaries.</p>
        </header>

        <div className="space-y-8">
          
          {/* --- SECTION 1: AI CONFIGURATION --- */}
          <PreferenceSection title="AI & Analysis" icon={Brain}>
            <ToggleOption 
              title="Deep Neural Analysis" 
              desc="Enable multi-pass AI scanning for higher precision in biomarker detection." 
              defaultEnabled 
            />
            <ToggleOption 
              title="Predictive Health Alerts" 
              desc="Allow AI to notify you about potential future health trends based on history." 
            />
          </PreferenceSection>

          {/* --- SECTION 2: PRIVACY & SECURITY --- */}
          <PreferenceSection title="Privacy Vault" icon={Shield}>
            <ToggleOption 
              title="Anonymized Research" 
              desc="Share de-identified data to help improve global medical AI models." 
              defaultEnabled 
            />
            <ToggleOption 
              title="Biometric Authentication" 
              desc="Require FaceID or Fingerprint to open lab reports on mobile devices." 
              defaultEnabled 
            />
          </PreferenceSection>

          {/* --- SECTION 3: NOTIFICATIONS --- */}
          <PreferenceSection title="Communication" icon={Bell}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <SelectCard icon={Smartphone} label="Push Notifications" active />
              <SelectCard icon={Globe} label="Email Summaries" />
            </div>
          </PreferenceSection>

          {/* --- SAVE ACTION --- */}
          <footer className="pt-10 flex items-center justify-between border-t border-slate-200">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
              <Lock size={14} /> 
              Settings are synced across your authorized devices.
            </div>
            <button 
              onClick={handleSave}
              className={`flex items-center gap-3 px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl ${
                saved ? 'bg-emerald-500 text-white' : 'bg-[#1A1A3F] text-white hover:bg-indigo-600'
              }`}
            >
              {saved ? <><Check size={16} /> Preferences Saved</> : <><Save size={16} /> Save Changes</>}
            </button>
          </footer>

        </div>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---

function PreferenceSection({ title, icon: Icon, children }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-[3rem] border border-slate-100 p-10 shadow-sm"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-black text-[#1A1A3F] tracking-tight">{title}</h3>
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </motion.div>
  );
}

function ToggleOption({ title, desc, defaultEnabled = false }: any) {
  const [enabled, setEnabled] = useState(defaultEnabled);
  return (
    <div className="flex items-center justify-between gap-6 pb-6 border-b border-slate-50 last:border-0 last:pb-0">
      <div className="space-y-1">
        <p className="font-black text-[#1A1A3F] text-sm tracking-tight">{title}</p>
        <p className="text-xs text-slate-400 font-medium leading-relaxed max-w-md">{desc}</p>
      </div>
      <button 
        onClick={() => setEnabled(!enabled)}
        className={`w-14 h-8 rounded-full transition-all relative ${enabled ? 'bg-indigo-600' : 'bg-slate-200'}`}
      >
        <div className={`absolute top-1 h-6 w-6 bg-white rounded-full transition-all shadow-sm ${enabled ? 'left-7' : 'left-1'}`} />
      </button>
    </div>
  );
}

function SelectCard({ icon: Icon, label, active = false }: any) {
  return (
    <div className={`p-6 rounded-[2rem] border-2 cursor-pointer transition-all flex items-center gap-4 ${
      active ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 hover:border-indigo-200'
    }`}>
      <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${active ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
        <Icon size={18} />
      </div>
      <span className={`text-xs font-black uppercase tracking-widest ${active ? 'text-[#1A1A3F]' : 'text-slate-400'}`}>{label}</span>
    </div>
  );
}