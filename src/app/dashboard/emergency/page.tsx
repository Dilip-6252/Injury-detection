"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertCircle, MapPin, Navigation, 
  ShieldAlert, Bell, Clock, 
  Heart, Activity, Ambulance,
  Flame, Shield
} from 'lucide-react';

// --- MOCK EMERGENCY CONTACTS ---
const HELPLINE_NUMBERS = [
  { label: 'General Emergency', num: '112', icon: Shield, color: 'bg-rose-600' },
  { label: 'Ambulance', num: '102', icon: Ambulance, color: 'bg-emerald-600' },
  { label: 'Police Dept', num: '100', icon: ShieldAlert, color: 'bg-blue-600' },
  { label: 'Fire Services', num: '101', icon: Flame, color: 'bg-orange-600' },
];

export default function EmergencyHub() {
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(5);

  // SOS Activation Logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (sosActive && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (sosActive && countdown === 0) {
      // Logic for actual emergency broadcast would go here
    }
    return () => clearTimeout(timer);
  }, [sosActive, countdown]);

  return (
    <div className="min-h-screen bg-[#FDFDFF] pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* --- LEFT: CRITICAL ACTIONS (SOS) --- */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white rounded-[3.5rem] p-10 shadow-2xl shadow-rose-100 border border-rose-50 relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="h-16 w-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600 mb-6">
                <AlertCircle size={32} />
              </div>
              <h2 className="text-3xl font-black text-[#1A1A3F] tracking-tighter mb-4">SOS Trigger</h2>
              <p className="text-slate-400 text-sm font-medium mb-10 leading-relaxed">
                Hold the button below to alert emergency services and your designated contacts with your live location.
              </p>

              <button 
                onMouseDown={() => setSosActive(true)}
                onMouseUp={() => { if(countdown > 0) setSosActive(false); setCountdown(5); }}
                className={`relative h-48 w-48 rounded-full flex items-center justify-center transition-all duration-300 ${
                  sosActive ? 'scale-110 shadow-2xl shadow-rose-400 bg-rose-600' : 'bg-rose-500 shadow-xl shadow-rose-200 hover:bg-rose-600'
                }`}
              >
                <AnimatePresence mode="wait">
                  {sosActive ? (
                    <motion.div key="count" initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-white text-5xl font-black">
                      {countdown}
                    </motion.div>
                  ) : (
                    <motion.div key="icon" className="text-white flex flex-col items-center">
                      <Bell size={48} className="animate-bounce" />
                      <span className="text-xs font-black uppercase tracking-[0.2em] mt-2">Hold to Send</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                {/* Ripple Effect */}
                {sosActive && (
                  <motion.div 
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="absolute inset-0 bg-rose-500 rounded-full"
                  />
                )}
              </button>
            </div>
          </div>

          {/* Quick Dial Cards */}
          <div className="grid grid-cols-2 gap-4">
            {HELPLINE_NUMBERS.map((help, i) => (
              <a key={i} href={`tel:${help.num}`} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex flex-col items-center text-center hover:shadow-lg transition-all group">
                <div className={`h-12 w-12 rounded-xl ${help.color} text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <help.icon size={20} />
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{help.label}</span>
                <span className="text-lg font-black text-[#1A1A3F]">{help.num}</span>
              </a>
            ))}
          </div>
        </div>

        {/* --- RIGHT: NEAREST CARE FACILITIES --- */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Current Location Header */}
          <div className="bg-[#1A1A3F] rounded-[3rem] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-white overflow-hidden relative">
            <div className="flex items-center gap-6 z-10">
              <div className="h-14 w-14 rounded-2xl bg-indigo-500/20 backdrop-blur-md flex items-center justify-center text-indigo-400 border border-white/10">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-1">Live Tracking Active</p>
                <h3 className="text-xl font-bold">Bahadurpally, Hyderabad</h3>
              </div>
            </div>
            <button className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl text-xs font-bold transition-all z-10 flex items-center gap-2 border border-white/10">
              <Navigation size={14} /> Update Coordinates
            </button>
            <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-indigo-600/20 to-transparent pointer-events-none" />
          </div>

          {/* Nearest Hospitals List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-4">
              <h4 className="font-black text-[#1A1A3F] uppercase tracking-widest text-xs">Nearest Medical Facilities</h4>
              <span className="text-indigo-600 font-bold text-xs cursor-pointer hover:underline">View on Map</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Facility 1 */}
              <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex flex-col justify-between hover:border-indigo-100 transition-all shadow-sm">
                <div className="flex justify-between items-start mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black">SV</div>
                  <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Open 24/7</span>
                </div>
                <div>
                  <h5 className="font-black text-lg text-[#1A1A3F] mb-1 leading-tight">SV Super Speciality Hospital</h5>
                  <p className="text-xs text-slate-400 font-medium mb-6 line-clamp-1">Bahadurpally, Hyderabad</p>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold text-xs">Navigate</button>
                    <button className="flex-1 border border-slate-100 py-3 rounded-xl font-bold text-xs text-slate-600">Call</button>
                  </div>
                </div>
              </div>

              {/* Facility 2 */}
              <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex flex-col justify-between hover:border-indigo-100 transition-all shadow-sm">
                <div className="flex justify-between items-start mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black">MN</div>
                  <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Trauma Center</span>
                </div>
                <div>
                  <h5 className="font-black text-lg text-[#1A1A3F] mb-1 leading-tight">Malla Reddy Narayana Hospital</h5>
                  <p className="text-xs text-slate-400 font-medium mb-6 line-clamp-1">Suraram &apos;X&apos; Roads, Jeedimetla</p>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold text-xs">Navigate</button>
                    <button className="flex-1 border border-slate-100 py-3 rounded-xl font-bold text-xs text-slate-600">Call</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Protocols */}
          <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden shadow-sm">
             <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                <h4 className="font-black text-[#1A1A3F] uppercase tracking-widest text-xs">Standard Protocols</h4>
                <div className="flex gap-2">
                  <button className="px-4 py-2 rounded-xl bg-slate-50 text-[10px] font-black text-slate-500 uppercase tracking-widest border border-slate-100">Injuries</button>
                  <button className="px-4 py-2 rounded-xl bg-indigo-600 text-[10px] font-black text-white uppercase tracking-widest shadow-md shadow-indigo-100">Cuts/Burns</button>
                </div>
             </div>
             <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Control Bleeding', desc: 'Apply direct pressure with a clean cloth.', icon: Heart },
                  { title: 'Keep Calm', desc: 'Slow, deep breaths to avoid hyperventilation.', icon: Activity },
                  { title: 'Wait for Help', desc: 'Stay in a safe, visible location.', icon: Clock },
                ].map((step, i) => (
                  <div key={i} className="space-y-3">
                    <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <step.icon size={18} />
                    </div>
                    <h5 className="font-bold text-[#1A1A3F] text-sm leading-tight">{step.title}</h5>
                    <p className="text-xs text-slate-400 leading-relaxed font-medium">{step.desc}</p>
                  </div>
                ))}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}