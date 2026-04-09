"use client";
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  RefreshCcw, CheckCircle2, X, 
  ArrowLeft, Activity, ShieldAlert, Thermometer, 
  Droplets, Scan, History, Share2, Download,
  Zap, Stethoscope, Maximize2
} from 'lucide-react';

// --- TYPES & MOCK DATA ---
type ScanState = 'idle' | 'capturing' | 'analyzing' | 'result';
type Severity = 'Low' | 'Moderate' | 'High' | 'Critical';

interface AnalysisData {
  diagnosis: string;
  confidence: number;
  severity: Severity;
  stats: { temp: string; inflammation: string; depth: string };
  recommendations: string[];
  warnings: string[];
}

const MOCK_RESULT: AnalysisData = {
  diagnosis: "Grade II Laceration with Edema",
  confidence: 96.8,
  severity: 'Moderate',
  stats: { temp: "38.2°C", inflammation: "Elevated", depth: "2.4mm" },
  recommendations: [
    "Clean with isotonic saline solution",
    "Apply sterile non-adhesive dressing",
    "Elevate affected limb for 12 hours",
    "Monitor for localized warmth or pus"
  ],
  warnings: [
    "High risk of secondary infection if left uncovered",
    "Ensure Tetanus vaccination is up to date",
    "Consult GP if pain increases over next 6 hours"
  ]
};

// --- HELPER COMPONENTS ---

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const AnalysisPill = ({ icon: Icon, label, value, color }: any) => (
  <div className={`flex flex-col p-4 rounded-3xl bg-white border border-slate-100 shadow-sm ${color}`}>
    <div className="flex items-center gap-2 mb-2 text-slate-400">
      <Icon size={16} />
      <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    </div>
    <span className="text-lg font-black text-[#1A1A3F]">{value}</span>
  </div>
);

// --- MAIN COMPONENT ---

export default function DeepScannerSuite() {
  const [state, setState] = useState<ScanState>('idle');
  const [activeLayer, setActiveLayer] = useState<'visual' | 'thermal' | 'skeletal'>('visual');
  const [progress, setProgress] = useState(0);
  const [analysisResult, setAnalysisResult] = useState<AnalysisData | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Complex AI multi-stage analysis -> Now connecting to Backend
  useEffect(() => {
    if (state === 'analyzing') {
      const interval = setInterval(() => {
        setProgress(prev => Math.min(prev + 1.5, 95)); // Go up to 95% while waiting
      }, 50);

      // Call Backend API
      fetch('http://localhost:5000/api/analyze-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: "base64_or_file_reference_here" })
      })
      .then(res => res.json())
      .then(data => {
        clearInterval(interval);
        setProgress(100);
        setAnalysisResult(data);
        setTimeout(() => setState('result'), 500);
      })
      .catch(err => {
        console.error(err);
        clearInterval(interval);
        setState('idle');
      });

      return () => clearInterval(interval);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgress(0);
    }
  }, [state]);

  const startCamera = async () => {
    setState('capturing');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch {
      setState('idle');
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] pt-28 pb-20 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* TOP STATUS BAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <button onClick={() => setState('idle')} className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-all font-bold text-sm mb-2">
              <ArrowLeft size={16} /> EXIT DIAGNOSTIC MODE
            </button>
            <h1 className="text-4xl font-black text-[#1A1A3F] tracking-tighter">AI Visual Triage <span className="text-indigo-600">v4.2</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="bg-white border border-slate-100 px-5 py-3 rounded-2xl flex items-center gap-3 shadow-sm">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-black text-slate-600 uppercase tracking-widest leading-none">Neural Engine: Active</span>
             </div>
             <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200 cursor-pointer">
                <History size={20} />
             </div>
          </div>
        </div>

        {/* --- MAIN INTERFACE --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: SCANNER VIEWPORT */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] bg-[#1A1A3F] rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white group">
              
              <AnimatePresence mode="wait">
                {state === 'idle' && (
                  <motion.div key="idle" className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center bg-gradient-to-br from-[#1A1A3F] to-indigo-950">
                    <div className="w-32 h-32 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8">
                      <Scan size={48} className="text-indigo-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">Initialize New Capture</h3>
                    <p className="text-slate-400 mb-10 max-w-sm">Position the injury within the frame for multi-spectral analysis.</p>
                    <button onClick={startCamera} className="bg-indigo-500 text-white px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-indigo-400 transition-all">
                      Access Camera
                    </button>
                  </motion.div>
                )}

                {state === 'capturing' && (
                  <motion.div key="capturing" className="absolute inset-0">
                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover grayscale opacity-60" />
                    
                    {/* Viewfinder Overlay */}
                    <div className="absolute inset-0 m-16 border border-indigo-500/30 rounded-3xl">
                      <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-indigo-500 rounded-tl-xl" />
                      <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-indigo-500 rounded-tr-xl" />
                      <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-indigo-500 rounded-bl-xl" />
                      <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-indigo-500 rounded-br-xl" />
                      
                      {/* Scanning Line Animation */}
                      <motion.div 
                        animate={{ top: ['0%', '100%', '0%'] }} 
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 right-0 h-0.5 bg-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.8)] opacity-50 z-20" 
                      />
                    </div>

                    {/* Camera Controls */}
                    <div className="absolute bottom-10 inset-x-0 flex justify-center items-center gap-10">
                       <button onClick={() => setState('idle')} className="p-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all">
                          <X size={24} />
                       </button>
                       <button 
                        onClick={() => setState('analyzing')}
                        className="w-24 h-24 rounded-full border-4 border-white flex items-center justify-center group/btn"
                       >
                          <div className="w-16 h-16 bg-white rounded-full group-hover/btn:scale-90 transition-transform shadow-xl" />
                       </button>
                       <button className="p-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all">
                          <Maximize2 size={24} />
                       </button>
                    </div>
                  </motion.div>
                )}

                {state === 'analyzing' && (
                   <motion.div key="analyzing" className="absolute inset-0 bg-[#1A1A3F] flex flex-col items-center justify-center p-12">
                      <div className="relative mb-12">
                        <div className="w-32 h-32 rounded-full border-2 border-indigo-500/20 flex items-center justify-center">
                          <RefreshCcw size={40} className="text-indigo-400 animate-spin" />
                        </div>
                        <Activity className="absolute top-0 right-0 text-emerald-400 animate-bounce" />
                      </div>
                      <div className="w-full max-w-sm space-y-4">
                        <div className="flex justify-between text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                          <span>Processing Tissue Map</span>
                          <span>{Math.floor(progress)}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div className="h-full bg-indigo-500" style={{ width: `${progress}%` }} />
                        </div>
                        <div className="text-center">
                          <p className="text-white font-bold text-sm tracking-wide animate-pulse">
                            {progress < 30 && "Scanning Surface Geometries..."}
                            {progress >= 30 && progress < 60 && "Analyzing Hemoglobin Concentration..."}
                            {progress >= 60 && progress < 90 && "Cross-referencing Trauma Databases..."}
                            {progress >= 90 && "Finalizing Clinical Report..."}
                          </p>
                        </div>
                      </div>
                   </motion.div>
                )}

                {state === 'result' && (
                  <motion.div key="result" className="absolute inset-0 bg-white p-8">
                    <div className="flex flex-col h-full">
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex gap-2">
                           {(['visual', 'thermal', 'skeletal'] as const).map((layer) => (
                             <button 
                              key={layer}
                              onClick={() => setActiveLayer(layer)}
                              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${activeLayer === layer ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-400 border-slate-100 hover:bg-slate-50'}`}
                             >
                               {layer} Layer
                             </button>
                           ))}
                        </div>
                        <button onClick={() => setState('idle')} className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors">
                          <X size={16} />
                        </button>
                      </div>

                      <div className="flex-1 rounded-[3rem] bg-slate-100 relative overflow-hidden flex items-center justify-center">
                        {activeLayer === 'visual' && <Scan size={80} className="text-indigo-200" />}
                        {activeLayer === 'thermal' && (
                           <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 via-yellow-400 to-rose-600 opacity-40 mix-blend-overlay" />
                        )}
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Image Processing Mock</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: DATA & ANALYTICS */}
          <div className="lg:col-span-5 space-y-6">
            
            <AnimatePresence mode="wait">
              {state !== 'result' ? (
                <motion.div key="placeholder" className="bg-indigo-50/50 rounded-[3.5rem] p-12 h-full flex flex-col items-center justify-center text-center border border-indigo-100 border-dashed">
                  <Stethoscope size={48} className="text-indigo-300 mb-6" />
                  <h3 className="text-xl font-bold text-indigo-900 mb-2">Ready for Analysis</h3>
                  <p className="text-sm text-indigo-600/60 leading-relaxed">Submit a capture to generate detailed clinical metrics and healing protocols.</p>
                </motion.div>
              ) : (
                <motion.div key="data" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                  
                  {/* SEVERITY SCORE */}
                  <div className="bg-white p-8 rounded-[3.5rem] border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="font-black text-[#1A1A3F] uppercase tracking-widest text-xs">Diagnostic Score</h4>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-orange-500" />
                        <span className="text-sm font-black text-orange-600 uppercase tracking-widest">{(analysisResult || MOCK_RESULT).severity}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                       <h2 className="text-3xl font-black text-[#1A1A3F] tracking-tighter">{(analysisResult || MOCK_RESULT).diagnosis}</h2>
                       <p className="text-slate-400 text-sm font-medium">Confidence Interval: {(analysisResult || MOCK_RESULT).confidence}%</p>
                    </div>
                  </div>

                  {/* METRIC GRID */}
                  <div className="grid grid-cols-2 gap-4">
                    <AnalysisPill icon={Thermometer} label="Peak Temp" value={(analysisResult || MOCK_RESULT).stats.temp} color="text-orange-600" />
                    <AnalysisPill icon={Droplets} label="Fluid Level" value={(analysisResult || MOCK_RESULT).stats.inflammation} color="text-blue-600" />
                  </div>

                  {/* PROTOCOLS */}
                  <div className="bg-[#1A1A3F] p-8 rounded-[3.5rem] text-white">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="h-8 w-8 rounded-xl bg-indigo-500 flex items-center justify-center">
                        <Zap size={16} />
                      </div>
                      <h4 className="font-bold text-lg tracking-tight">AI Healing Protocol</h4>
                    </div>
                    <ul className="space-y-4">
                      {(analysisResult || MOCK_RESULT).recommendations.map((rec, i) => (
                        <li key={i} className="flex gap-3 text-sm text-slate-400 font-medium">
                          <CheckCircle2 size={16} className="text-indigo-400 shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex gap-4">
                    <button className="flex-1 bg-white border border-slate-100 py-5 rounded-[2rem] font-black text-[#1A1A3F] text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-50">
                      <Download size={14} /> Export PDF
                    </button>
                    <button className="flex-1 bg-white border border-slate-100 py-5 rounded-[2rem] font-black text-[#1A1A3F] text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-50">
                      <Share2 size={14} /> Send to GP
                    </button>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

        {/* --- BOTTOM SECTION: ADVISORY --- */}
        <div className="mt-12 p-10 bg-rose-50 rounded-[4rem] border border-rose-100 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-6">
              <div className="h-16 w-16 rounded-[2rem] bg-rose-100 flex items-center justify-center text-rose-600">
                <ShieldAlert size={32} />
              </div>
              <div>
                <h4 className="font-black text-rose-900 uppercase tracking-widest text-xs mb-1">Emergency Thresholds</h4>
                <p className="text-rose-700/70 text-sm max-w-md leading-relaxed font-medium">
                  If the scan area exhibits pulsatile bleeding or the user experiences dizziness, 
                  bypass the AI and contact emergency services immediately.
                </p>
              </div>
           </div>
           <button className="whitespace-nowrap bg-rose-600 text-white px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest shadow-lg shadow-rose-200">
              Call Emergency Services
           </button>
        </div>

      </div>
    </div>
  );
}