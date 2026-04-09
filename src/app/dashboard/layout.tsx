"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Scan, MessageSquare, AlertCircle, ChevronLeft } from 'lucide-react';
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  // Updated to match your separate folder names
  const menuItems = [
    { id: 'scan', label: 'AI Scanner', icon: Scan, href: '/scan' },
    { id: 'chat', label: 'Medical AI Chat', icon: MessageSquare, href: '/chat' },
    { id: 'emergency', label: 'SOS Hub', icon: AlertCircle, href: '/emergency', color: 'text-rose-500' },
  ];

  return (
    <div className="flex min-h-screen bg-[#FDFDFF] text-[#1A1A3F]">
      <motion.aside 
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="fixed left-0 top-0 h-full bg-white border-r border-slate-100 z-50 flex flex-col transition-all shadow-sm"
      >
        <div className="p-6 flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg">C</div>
          {isSidebarOpen && <span className="font-black text-xl tracking-tighter">CureLens<span className="text-indigo-600">.Ai</span></span>}
        </div>

        <nav className="flex-1 px-4 py-10 space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.id} href={item.href}>
                <div className={cn(
                  "w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all cursor-pointer group mb-1",
                  isActive ? "bg-indigo-50 text-indigo-600 shadow-sm" : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                )}>
                  <item.icon className={cn("shrink-0", isActive ? (item.color || 'text-indigo-600') : '')} size={22} />
                  {isSidebarOpen && <span className="text-sm font-bold tracking-tight">{item.label}</span>}
                </div>
              </Link>
            );
          })}
        </nav>
      </motion.aside>

      <main className={cn("flex-1 transition-all duration-300", isSidebarOpen ? "ml-[280px]" : "ml-[80px]")}>
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-50 flex items-center justify-between px-10 sticky top-0 z-40">
          <div className="flex items-center gap-4">
             <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
                <ChevronLeft className={cn("transition-transform", !isSidebarOpen && "rotate-180")} size={20} />
             </button>
             <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Diagnostic Portal</h2>
          </div>
        </header>
        <div className="p-10">{children}</div>
      </main>
    </div>
  );
}