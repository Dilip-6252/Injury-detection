"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Beaker, Check, ShoppingCart, TestTube, 
  Microscope, Dna, Droplets, CheckCircle2,
  ArrowRight, ShieldCheck, CreditCard
} from 'lucide-react';

const LAB_TESTS = [
  { id: 't1', name: 'Hematology Panel', price: 49, icon: Droplets, desc: 'Complete analysis of red/white cells and platelets.' },
  { id: 't2', name: 'Neural Recovery', price: 120, icon: Dna, desc: 'AI-driven screening for neurological recovery indicators.' },
  { id: 't3', name: 'Metabolic Panel', price: 85, icon: TestTube, desc: 'Checks kidney function, liver function, and electrolytes.' },
  { id: 't4', name: 'CRP Inflammation', price: 35, icon: Microscope, desc: 'Measures physical tissue stress and inflammation levels.' },
  { id: 't5', name: 'Vitamin & Nutrient', price: 65, icon: Beaker, desc: 'Essential check for recovery-boosting micronutrients.' },
  { id: 't6', name: 'Cardiac Health', price: 95, icon: ShieldCheck, desc: 'Advanced screening for heart-stress biomarkers.' },
];

export default function LabDiagnosticsPage() {
  const [cart, setCart] = useState<string[]>([]);
  const [isBooking, setIsBooking] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const toggleTest = (id: string) => {
    setCart(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const totalPrice = LAB_TESTS.filter(t => cart.includes(t.id)).reduce((acc, curr) => acc + curr.price, 0);

  const handleBooking = () => {
    setIsBooking(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsBooking(false);
      setIsDone(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] p-6 lg:p-12">
      <div className="max-w-[1400px] mx-auto">
        
        <AnimatePresence mode="wait">
          {!isDone ? (
            <motion.div 
              key="shop"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10"
            >
              {/* --- HEADER --- */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                  <h1 className="text-6xl font-black tracking-tighter text-[#1A1A3F]">
                    Lab <span className="text-indigo-600">Testing.</span>
                  </h1>
                  <p className="text-slate-400 font-medium mt-4 max-w-lg">
                    Schedule clinical-grade diagnostic tests. Select your required panels and our team will coordinate your sample collection.
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-indigo-50 px-6 py-3 rounded-2xl border border-indigo-100 text-indigo-600">
                  <ShieldCheck size={20} />
                  <span className="text-xs font-black uppercase tracking-widest">NABL Accredited Labs</span>
                </div>
              </div>

              {/* --- MAIN CONTENT --- */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* Left: Product Grid */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {LAB_TESTS.map((test) => {
                    const isSelected = cart.includes(test.id);
                    return (
                      <motion.div 
                        key={test.id}
                        whileHover={{ y: -5 }}
                        onClick={() => toggleTest(test.id)}
                        className={`p-8 rounded-[3.5rem] border-2 transition-all cursor-pointer relative group flex flex-col justify-between h-[300px] ${
                          isSelected ? 'border-indigo-600 bg-white shadow-2xl shadow-indigo-100' : 'border-slate-100 bg-white hover:border-indigo-200 shadow-sm'
                        }`}
                      >
                        <div>
                          <div className={`h-16 w-16 rounded-2xl flex items-center justify-center mb-6 transition-all ${
                            isSelected ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600'
                          }`}>
                            <test.icon size={32} />
                          </div>
                          <h3 className="text-2xl font-black text-[#1A1A3F] tracking-tight">{test.name}</h3>
                          <p className="text-sm text-slate-400 font-medium leading-relaxed mt-2">{test.desc}</p>
                        </div>
                        
                        <div className="flex items-center justify-between mt-6">
                          <span className="text-3xl font-black text-[#1A1A3F]">${test.price}</span>
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center transition-all ${
                            isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-300'
                          }`}>
                            {isSelected ? <Check size={20} /> : <ShoppingCart size={20} />}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Right: Checkout Sidebar */}
                <div className="lg:col-span-4">
                  <div className="bg-[#1A1A3F] rounded-[4rem] p-10 text-white shadow-2xl sticky top-12 overflow-hidden">
                    <h3 className="font-black uppercase tracking-widest text-[11px] text-indigo-300 mb-8 flex items-center gap-2">
                      <CreditCard size={14} /> Checkout Summary
                    </h3>
                    
                    <div className="space-y-5 mb-10 min-h-[100px]">
                      {cart.length === 0 ? (
                        <p className="text-indigo-300/50 text-sm italic">Please select at least one diagnostic test to proceed.</p>
                      ) : (
                        LAB_TESTS.filter(t => cart.includes(t.id)).map(test => (
                          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} key={test.id} className="flex justify-between items-center font-bold">
                            <span className="text-white/80">{test.name}</span>
                            <span>${test.price}</span>
                          </motion.div>
                        ))
                      )}
                    </div>

                    <div className="border-t border-white/10 pt-8 space-y-6">
                      <div className="flex justify-between items-center">
                        <span className="text-indigo-300 font-medium">Total Amount</span>
                        <span className="text-white font-black text-4xl">${totalPrice}</span>
                      </div>
                      
                      <button 
                        disabled={cart.length === 0 || isBooking}
                        onClick={handleBooking}
                        className="w-full py-6 bg-indigo-500 hover:bg-indigo-400 disabled:bg-white/10 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-3 group"
                      >
                        {isBooking ? (
                          <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>Confirm Booking <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>
                        )}
                      </button>
                      
                      <p className="text-[10px] text-indigo-300/50 text-center font-bold uppercase tracking-widest">
                        Secure 256-bit HIPAA Encryption
                      </p>
                    </div>
                    <Dna size={200} className="absolute bottom-[-60px] left-[-60px] text-white/5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* --- SUCCESS STATE --- */
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-3xl mx-auto mt-20 text-center bg-white p-20 rounded-[5rem] shadow-2xl border border-slate-100 relative overflow-hidden"
            >
              <div className="h-24 w-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-10">
                <CheckCircle2 size={50} />
              </div>
              <h2 className="text-5xl font-black tracking-tighter text-[#1A1A3F] mb-6">Tests Booked Successfully</h2>
              <div className="space-y-4 text-slate-500 text-lg font-medium leading-relaxed mb-12">
                <p>Your unique LabID <span className="text-indigo-600 font-bold">#CL-88291</span> has been generated.</p>
                <p className="bg-slate-50 p-6 rounded-3xl border border-dashed border-slate-200">
                  &quot;Please wait for this evening or by tomorrow morning, <br />
                  <span className="text-[#1A1A3F] font-black">the reports will be sent</span> directly to your portal.&quot;
                </p>
              </div>
              <button 
                onClick={() => setIsDone(false)}
                className="bg-indigo-600 text-white px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
              >
                Back to Diagnostics
              </button>
              
              <div className="absolute top-[-20px] right-[-20px] h-40 w-40 bg-indigo-50 rounded-full blur-3xl opacity-50" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}