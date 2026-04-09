"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { 
  HeartPulse, LayoutDashboard, Beaker, MessageSquare, 
  AlertCircle, LogOut, Settings, 
  ShieldCheck, Activity, Pill, History, ChevronDown
} from 'lucide-react';
import { SignedIn, SignedOut, SignInButton, useClerk, useUser } from '@clerk/nextjs';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const { user } = useUser();
  const { signOut } = useClerk();
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] px-6 py-4 bg-white border-b border-slate-100">
      <nav className="mx-auto max-w-7xl flex items-center justify-between h-16">
        
        {/* --- LOGO --- */}
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
            <HeartPulse className="text-white w-6 h-6" />
          </div>
          <span className="font-black text-[#1A1A3F] text-xl tracking-tighter uppercase leading-none">CureLens <br/><span className="text-[8px] text-indigo-500 tracking-[0.3em]">AI.HEALTH</span></span>
        </Link>

        {/* --- AUTHENTICATION ACTIONS --- */}
        <div className="flex items-center gap-4">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="bg-[#1A1A3F] text-white px-7 py-3 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all">
                Login / Sign Up
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <div className="relative" ref={menuRef}>
              {/* TRIGGER: CUSTOM AVATAR BOX */}
              <button 
                onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                className="flex items-center gap-3 p-1.5 pr-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-all active:scale-95"
              >
                <img 
                  src={user?.imageUrl} 
                  alt="avatar" 
                  className="h-10 w-10 rounded-xl object-cover border-2 border-white shadow-sm" 
                />
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[11px] font-black text-[#1A1A3F] uppercase tracking-tighter">My Portal</span>
                  <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Authorized</span>
                </div>
                <ChevronDown size={14} className={`text-slate-400 transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* --- THE MEGA MENU --- */}
              <AnimatePresence>
                {isMegaMenuOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    className="absolute top-[120%] right-0 w-[420px] bg-white rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.15)] border border-slate-100 p-8 overflow-hidden"
                  >
                    {/* Header Info */}
                    <div className="flex items-center gap-4 pb-8 mb-6 border-b border-slate-50">
                      <img src={user?.imageUrl} alt="avatar" className="h-14 w-14 rounded-2xl object-cover" />
                      <div>
                        <h4 className="font-black text-lg text-[#1A1A3F]">{user?.fullName}</h4>
                        <p className="text-xs font-medium text-slate-400">{user?.primaryEmailAddress?.emailAddress}</p>
                      </div>
                    </div>

                    {/* Mega Menu Grid */}
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                      <div className="space-y-1">
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-3">Core Modules</p>
                        <MegaLink icon={LayoutDashboard} label="Dashboard" href="/dashboard" />
                        <MegaLink icon={Beaker} label="Lab Diagnostics" href="/labs" />
                        <MegaLink icon={MessageSquare} label="AI Consultant" href="/chat" />
                        <MegaLink icon={AlertCircle} label="SOS Center" href="/emergency" color="text-rose-500" />
                      </div>

                      <div className="space-y-1">
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-3">Patient Records</p>
                        <MegaLink icon={History} label="Scan History" href="/history" />
                        <MegaLink icon={Pill} label="Profile" href="/profile" />
                        <MegaLink icon={Activity} label="About Us" href="/about" />
                        <MegaLink icon={Settings} label="User Preferences" href="/preferences" />
                      </div>
                    </div>

                    {/* Logout Footer */}
                    <div className="mt-8 pt-6 border-t border-slate-50">
                      <button 
                        onClick={() => signOut()}
                        className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-rose-50 hover:text-rose-600 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <LogOut size={18} />
                          <span className="text-sm font-black uppercase tracking-widest">Terminate Session</span>
                        </div>
                        <ShieldCheck size={16} className="opacity-20 group-hover:opacity-100" />
                      </button>
                    </div>
                    
                    {/* Decorative Background Icon */}
                    <HeartPulse size={120} className="absolute bottom-[-30px] right-[-30px] text-slate-50 -z-10" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SignedIn>
        </div>
      </nav>
    </header>
  );
}

// Sub-component for Menu Links
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function MegaLink({ icon: Icon, label, href, color = "text-slate-500" }: any) {
  return (
    <Link href={href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-all group">
      <div className={`h-8 w-8 rounded-lg bg-white shadow-sm border border-slate-100 flex items-center justify-center ${color} group-hover:bg-indigo-600 group-hover:text-white transition-all`}>
        <Icon size={16} />
      </div>
      <span className="text-[13px] font-bold text-[#1A1A3F] group-hover:text-indigo-600 transition-colors">{label}</span>
    </Link>
  );
}