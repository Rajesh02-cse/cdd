import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Sprout, Bug, MessageSquare, 
  Settings, CloudSun, TrendingUp, Menu, X, 
  Bell, Search, Leaf, Droplets, Thermometer, 
  Wind, Sun, Zap, ChevronRight, Upload, CloudRain, AlertCircle, Send, CheckCircle2, Lock, User, ShieldCheck, LogOut
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, LineChart, Line, Legend
} from 'recharts';

// --- MOCK DATA ---
const weeklyData = [
  { name: 'Mon', temp: 24, rain: 12, hum: 40, sun: 8 },
  { name: 'Tue', temp: 26, rain: 40, hum: 55, sun: 6 },
  { name: 'Wed', temp: 22, rain: 10, hum: 45, sun: 9 },
  { name: 'Thu', temp: 30, rain: 5, hum: 30, sun: 10 },
  { name: 'Fri', temp: 28, rain: 20, hum: 50, sun: 7 },
  { name: 'Sat', temp: 25, rain: 60, hum: 70, sun: 4 },
  { name: 'Sun', temp: 27, rain: 15, hum: 40, sun: 8 },
];

const monthlyData = [
  { name: 'Week 1', temp: 23, rain: 30, hum: 45, sun: 50 },
  { name: 'Week 2', temp: 28, rain: 15, hum: 35, sun: 65 },
  { name: 'Week 3', temp: 21, rain: 85, hum: 70, sun: 20 },
  { name: 'Week 4', temp: 26, rain: 40, hum: 50, sun: 45 },
];

// --- REUSABLE COMPONENTS ---

const GlassCard = ({ children, className = "" }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -5 }}
    className={`bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-2xl ${className}`}
  >
    {children}
  </motion.div>
);

const StatCard = ({ icon: Icon, label, value, trend, color }) => (
  <GlassCard className="relative overflow-hidden group">
    <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
      <Icon size={48} />
    </div>
    <div className="flex flex-col gap-1">
      <span className="text-slate-400 text-sm font-medium">{label}</span>
      <span className="text-2xl font-bold text-white">{value}</span>
      <div className={`text-xs font-bold ${trend.includes('+') ? 'text-green-400' : 'text-red-400'}`}>
        {trend} vs last period
      </div>
    </div>
  </GlassCard>
);

// --- FUTURISTIC LOGIN & REGISTRATION ---
const LoginPage = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', crop: 'Rice' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsConnecting(true);
    setTimeout(() => {
      onLogin(formData.name || 'Farmer');
    }, 2500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#08140d] relative overflow-hidden px-4">
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-green-900/20 blur-[150px] rounded-full" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-900/10 blur-[150px] rounded-full" />
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 bg-green-500 rounded-2xl items-center justify-center shadow-[0_0_40px_rgba(34,197,94,0.3)] mb-4">
            <Sprout size={32} className="text-black" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase">ByteFarmers</h1>
          <p className="text-green-500/60 text-[10px] font-bold tracking-[0.3em] mt-2 italic">
            {isSignUp ? 'INITIALIZING NEW PROFILE' : 'SECURE ACCESS GATE'}
          </p>
        </div>

        <GlassCard className="p-8 border-green-500/20">
          <form onSubmit={handleSubmit} className="space-y-5">
            <AnimatePresence mode="wait">
              {isSignUp && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }} 
                  animate={{ opacity: 1, height: 'auto' }} 
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-5 overflow-hidden"
                >
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                    <input 
                      type="text" required 
                      className="w-full bg-black/40 border border-white/10 rounded-2xl py-3 px-4 text-white focus:border-green-500/50 outline-none text-sm transition-all"
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Primary Crop</label>
                    <select 
                      className="w-full bg-black/40 border border-white/10 rounded-2xl py-3 px-4 text-white focus:border-green-500/50 outline-none text-sm transition-all appearance-none"
                      onChange={(e) => setFormData({...formData, crop: e.target.value})}
                    >
                      <option>Rice</option>
                      <option>Wheat</option>
                      <option>Corn</option>
                      <option>Potatoes</option>
                    </select>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Farmer Email</label>
              <input 
                type="email" required 
                placeholder="id@farm.link"
                className="w-full bg-black/40 border border-white/10 rounded-2xl py-3 px-4 text-white focus:border-green-500/50 outline-none text-sm transition-all"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Access Code</label>
              <input 
                type="password" required 
                placeholder="••••••••"
                className="w-full bg-black/40 border border-white/10 rounded-2xl py-3 px-4 text-white focus:border-green-500/50 outline-none text-sm transition-all"
              />
            </div>

            <button 
              type="submit" disabled={isConnecting}
              className="w-full bg-green-500 hover:bg-green-400 text-black font-black py-4 rounded-2xl transition-all shadow-lg shadow-green-500/20 flex items-center justify-center gap-3"
            >
              {isConnecting ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  SYNCING...
                </span>
              ) : (
                <>{isSignUp ? 'CREATE PROFILE' : 'AUTHORIZE'}</>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button 
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-[10px] font-bold text-slate-500 hover:text-green-500 transition-colors uppercase tracking-widest"
            >
              {isSignUp ? 'Already have a node? Log In' : 'New Farmer? Register Node'}
            </button>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

// --- MAIN PAGES ---

const Dashboard = ({ farmerName }) => {
  const [timeframe, setTimeframe] = useState('week');
  const activeData = timeframe === 'week' ? weeklyData : monthlyData;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Welcome, {farmerName}</h2>
          <p className="text-green-500/60 text-sm font-bold uppercase tracking-widest">Station: Sector 01-A | Healthy</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Zap} label="Yield Prediction" value="840 kg/acre" trend="+12%" color="text-green-500" />
        <StatCard icon={Sprout} label="Crop Health" value="94.2%" trend="+2.4%" color="text-emerald-400" />
        <StatCard icon={Droplets} label="Soil Moisture" value="42%" trend="-5%" color="text-blue-500" />
        <StatCard icon={Bug} label="Disease Risk" value="Low" trend="Stable" color="text-yellow-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard className="lg:col-span-2">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2 text-white"><CloudSun className="text-green-400" /> Environmental Pulse</h3>
              <p className="text-slate-500 text-sm text-[10px] uppercase tracking-widest font-bold">Real-time parameters monitoring</p>
            </div>
            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
              <button onClick={() => setTimeframe('week')} className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all ${timeframe === 'week' ? 'bg-green-500 text-black shadow-lg shadow-green-500/20' : 'text-slate-400 hover:text-white'}`}>WEEKLY</button>
              <button onClick={() => setTimeframe('month')} className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all ${timeframe === 'month' ? 'bg-green-500 text-black shadow-lg shadow-green-500/20' : 'text-slate-400 hover:text-white'}`}>MONTHLY</button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8 text-white">
            {[
              { label: 'Temp', val: '28°C', icon: <Thermometer size={16} />, color: 'text-orange-400' },
              { label: 'Rainfall', val: '12mm', icon: <CloudRain size={16} />, color: 'text-blue-400' },
              { label: 'Sunlight', val: '9.2h', icon: <Sun size={16} />, color: 'text-yellow-400' },
              { label: 'Humidity', val: '45%', icon: <Droplets size={16} />, color: 'text-cyan-400' },
              { label: 'Soil pH', val: '6.5', icon: <Leaf size={16} />, color: 'text-emerald-400' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/5 p-4 rounded-2xl flex flex-col items-center text-center group hover:border-green-500/30 transition-colors">
                <div className={`${item.color} mb-2 group-hover:scale-110 transition-transform`}>{item.icon}</div>
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{item.label}</span>
                <span className="text-base font-bold text-white">{item.val}</span>
              </div>
            ))}
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeData}>
                <defs>
                  <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/><stop offset="95%" stopColor="#22c55e" stopOpacity={0}/></linearGradient>
                  <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px', color: '#fff' }} />
                <Legend iconType="circle" />
                <Area name="Temperature" type="monotone" dataKey="temp" stroke="#22c55e" fillOpacity={1} fill="url(#colorGreen)" strokeWidth={3} />
                <Area name="Rainfall" type="monotone" dataKey="rain" stroke="#3b82f6" fillOpacity={1} fill="url(#colorBlue)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard className="bg-gradient-to-br from-green-900/20 to-transparent border-green-500/20">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-white"><Zap className="text-yellow-400" size={20} /> AI Soil Quality</h3>
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-24">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="16" fill="none" className="stroke-white/10" strokeWidth="3" />
                  <motion.circle cx="18" cy="18" r="16" fill="none" className="stroke-green-500" strokeWidth="3" strokeDasharray="100" initial={{ strokeDashoffset: 100 }} animate={{ strokeDashoffset: 15 }} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-black text-xl text-white">85%</div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-green-400 tracking-widest uppercase">Optimal</p>
                <p className="text-xs text-slate-500 leading-relaxed mt-1 italic">Soil condition is peak for IR64 variety.</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard>
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><AlertCircle size={18} className="text-red-500" /> Recent Field Scans</h4>
            <div className="space-y-4">
               <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2">
                 <span className="text-slate-400">May 08, 09:12 AM</span>
                 <span className="text-green-500 font-bold uppercase">Healthy</span>
               </div>
               <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2">
                 <span className="text-slate-400">May 07, 02:45 PM</span>
                 <span className="text-red-400 font-bold uppercase">Blight Detect.</span>
               </div>
               <button className="w-full text-center text-[10px] font-black text-slate-500 hover:text-green-500 uppercase tracking-widest transition-colors">View All Archive</button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

// --- UPDATED: SCAN MODAL COMPONENT ---
const ScanModal = ({ isOpen, onClose }) => {
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setStatus('scanning');
      setTimeout(() => {
        setStatus('complete');
        setResult({
          disease: "Bacterial Leaf Blight",
          confidence: 94.2,
          treatment: "Spray Copper-based fungicides (Streptomycin Sulphate 90%).",
          prevention: "Adjust nitrogen balance in the next fertilizer cycle."
        });
      }, 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="absolute inset-0 bg-black/80 backdrop-blur-md" 
        onClick={onClose}
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-end mb-4">
          <button onClick={onClose} className="p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-all">
            <X size={24} />
          </button>
        </div>
        
        <div className="text-center space-y-2 mb-6">
          <h2 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600 uppercase tracking-tighter">AI Diagnostic Center</h2>
          <p className="text-slate-400 italic">Upload a field sample for deep-tissue neural analysis.</p>
        </div>

        <GlassCard className="p-0 overflow-hidden border-green-500/20 relative">
          {!image ? (
            <label className="cursor-pointer block">
              <input type="file" className="hidden" onChange={handleUpload} accept="image/*" />
              <div className="p-20 flex flex-col items-center justify-center bg-green-500/5 hover:bg-green-500/10 transition-all group min-h-[300px]">
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="w-24 h-24 bg-green-500 rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/20"><Upload className="text-black" size={32} /></motion.div>
                <h3 className="text-2xl font-bold mb-2 text-white tracking-tight uppercase">Start Field Scan</h3>
                <p className="text-slate-500 text-sm">Take a photo of the affected area or browse files</p>
              </div>
            </label>
          ) : (
            <div className="p-6">
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-video bg-black flex items-center justify-center border border-white/5">
                <img src={image} className="w-full h-full object-cover opacity-60" alt="Preview" />
                {status === 'scanning' && (
                  <>
                    <motion.div initial={{ top: 0 }} animate={{ top: "100%" }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 w-full h-1 bg-green-400 shadow-[0_0_20px_#22c55e] z-20" />
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center">
                      <p className="text-green-400 font-black tracking-[0.3em] text-sm uppercase animate-pulse">Running Neural Scan...</p>
                      <p className="text-white/40 text-[10px] mt-2 font-mono uppercase">Optimizing image vectors</p>
                    </div>
                  </>
                )}
              </div>
              {status === 'complete' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-3xl">
                      <span className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-2 block tracking-[0.2em]">Diagnosis Report</span>
                      <h4 className="text-3xl font-black text-white">{result.disease}</h4>
                      <div className="mt-2 text-green-400 text-xs font-bold font-mono">Precision Confidence: {result.confidence}%</div>
                    </div>
                    <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-3xl">
                      <span className="text-[10px] font-black text-green-400 uppercase tracking-widest mb-2 block tracking-[0.2em]">AI Prescription</span>
                      <p className="text-slate-200 text-sm leading-relaxed font-bold">{result.treatment}</p>
                      <p className="text-slate-500 text-[10px] mt-4 uppercase font-black">Prevention Tip</p>
                      <p className="text-slate-400 text-xs">{result.prevention}</p>
                    </div>
                  </div>
                  <button onClick={() => {setImage(null); setStatus('idle');}} className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all border border-white/5">Initiate New Diagnosis</button>
                </motion.div>
              )}
            </div>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
};

const ChatPage = () => {
  const [messages, setMessages] = useState([{ role: 'ai', text: 'ByteFarmers node active. Ask me anything.' }]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages]);
  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: 'I am analyzing your field data. Systems show stable levels.' }]);
    }, 1000);
  };
  return (
    <div className="max-w-2xl mx-auto h-[75vh] flex flex-col">
      <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden border-green-500/20">
        <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between"><span className="font-bold text-white text-sm">FarmBot Assistant</span></div>
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-3xl text-sm ${m.role === 'user' ? 'bg-green-600 text-white rounded-tr-none' : 'bg-white/10 text-slate-200 rounded-tl-none border border-white/5'}`}>{m.text}</div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <div className="p-4 bg-black/40 flex gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Ask something..." className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 text-sm text-white focus:border-green-500/50" />
          <button onClick={handleSend} className="p-3.5 bg-green-600 text-white rounded-2xl"><Send size={18} /></button>
        </div>
      </GlassCard>
    </div>
  );
};

const MonitorPage = () => {
  const stages = [{ name: 'Seed', status: 'completed' }, { name: 'Growth', status: 'current' }, { name: 'Harvest', status: 'upcoming' }];
  return (
    <div className="max-w-5xl mx-auto py-10">
      <h2 className="text-3xl font-black text-white text-center mb-10">Lifecycle Intelligence</h2>
      <div className="flex justify-between items-center px-10 relative">
        <div className="absolute h-1 bg-white/5 top-1/2 left-0 w-full -z-10" />
        {stages.map((s, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 ${s.status === 'completed' ? 'bg-green-500 border-green-500/20 text-black' : s.status === 'current' ? 'bg-black border-green-500 text-green-500' : 'bg-black border-white/10 text-slate-700'}`}>
              {s.status === 'completed' ? <CheckCircle2 size={24} /> : i+1}
            </div>
            <p className="text-[10px] font-black mt-2 uppercase tracking-widest">{s.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN APP WRAPPER ---

export default function App() {
  const [auth, setAuth] = useState(false);
  const [farmerName, setFarmerName] = useState('');
  const [tab, setTab] = useState('dashboard');
  const [side, setSide] = useState(true);
  const [isScanOpen, setIsScanOpen] = useState(false);

  if (!auth) return <LoginPage onLogin={(name) => { setAuth(true); setFarmerName(name); }} />;

  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'chat', label: 'AI FarmBot', icon: <MessageSquare size={20} /> },
    { id: 'monitor', label: 'Lifecycle', icon: <Sprout size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  // Logic to handle mobile sidebar auto-close
  const handleTabChange = (tabId) => {
    setTab(tabId);
    if (window.innerWidth < 1024) {
      setSide(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08140d] text-slate-200 flex font-['Inter'] overflow-x-hidden">
      <div className="fixed top-[-10%] left-[-5%] w-[40%] h-[40%] bg-green-900/20 blur-[120px] rounded-full z-0" />
      
      {/* SCAN MODAL POPUP */}
      <ScanModal isOpen={isScanOpen} onClose={() => setIsScanOpen(false)} />

      <aside className={`fixed lg:relative z-50 h-screen transition-all duration-300 bg-black/60 backdrop-blur-2xl border-r border-white/5 ${side ? 'w-72' : 'w-0 lg:w-20'} overflow-hidden`}>
        <div className="p-8 flex items-center gap-3">
          <div className="min-w-[40px] h-10 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg font-black text-black">BF</div>
          {side && <h1 className="text-xl font-black tracking-tighter text-white uppercase">ByteFarmers</h1>}
        </div>
        <nav className="mt-8 px-4 space-y-2">
          {items.map((i) => (
            <button key={i.id} onClick={() => handleTabChange(i.id)} className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${tab === i.id ? "bg-green-500 text-black font-black" : "hover:bg-white/5 text-slate-400"}`}>
              {i.icon} {side && <span className="text-sm">{i.label}</span>}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col relative z-10">
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-[#08140d]/50 backdrop-blur-md sticky top-0">
          <button onClick={() => setSide(!side)} className="p-2.5 bg-white/5 rounded-xl text-white">{side ? <X size={20} /> : <Menu size={20} />}</button>
          
          <div className="flex items-center gap-6">
            {/* UPDATED: DISEASE SCAN OPENS MODAL POPUP */}
            <button 
              onClick={() => setIsScanOpen(true)} 
              className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-xl hover:bg-green-500/20 transition-all group"
            >
              <Bug size={16} className="text-green-500 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">Disease Scan</span>
            </button>

            <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
              <Search size={16} className="text-slate-500" />
              <input type="text" placeholder="Search farm nodes..." className="bg-transparent border-none outline-none text-xs w-48 text-white" />
            </div>

            <div className="flex items-center gap-3 border-l border-white/10 pl-4">
              {/* SWAPPED: Profile icon is now first */}
              <div className="w-10 h-10 rounded-2xl border border-green-500/30 p-0.5 bg-slate-800 flex items-center justify-center text-[10px] font-black text-green-500 uppercase">
                {farmerName ? farmerName.substring(0,2) : 'F1'}
              </div>

              {/* SWAPPED: Logout button is now second */}
              <button onClick={() => setAuth(false)} className="p-2 hover:bg-red-500/10 rounded-lg text-slate-500 hover:text-red-500 transition-colors">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </header>

        <main className="p-6 md:p-10">
          <AnimatePresence mode="wait">
            {tab === 'dashboard' && <motion.div key="dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Dashboard farmerName={farmerName} /></motion.div>}
            {tab === 'chat' && <motion.div key="chat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><ChatPage /></motion.div>}
            {tab === 'monitor' && <motion.div key="monitor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><MonitorPage /></motion.div>}
            {tab === 'settings' && (
               <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500 uppercase font-black tracking-widest opacity-20 italic">Node Configuration Ready</div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}