
import React, { useState } from 'react';
import { 
  Sparkles, 
  ImageIcon, 
  Video, 
  ChevronRight,
  TrendingUp,
  Fingerprint,
  Mic,
} from 'lucide-react';
import { LiveConsultant } from './LiveConsultant';

const StrategyModule = () => <div className="p-8 text-zinc-500 uppercase font-black text-xs tracking-widest">Neural Strategy Module Loaded.</div>;
const AssetModule = () => <div className="p-8 text-zinc-500 uppercase font-black text-xs tracking-widest">Generative Asset Module Loaded.</div>;
const AuditModule = () => <div className="p-8 text-zinc-500 uppercase font-black text-xs tracking-widest">Brand Audit Module Loaded.</div>;
const MotionModule = () => <div className="p-8 text-zinc-500 uppercase font-black text-xs tracking-widest">Cinematic Motion Module Loaded.</div>;

interface AILabProps {
  isBwTheme?: boolean;
}

const AILab: React.FC<AILabProps> = ({ isBwTheme }) => {
  const [activeTab, setActiveTab] = useState<'strategy' | 'assets' | 'audit' | 'motion' | 'live'>('live');

  return (
    <section className="min-h-screen bg-fynx-black pt-28 md:pt-40 pb-20 md:pb-32 px-4 md:px-6 transition-colors duration-700">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 md:gap-20">
          {/* Sidebar / Mobile Nav */}
          <div className="lg:col-span-4 text-left">
            <div className="lg:sticky lg:top-40">
              <div className={`flex items-center space-x-3 mb-6 md:mb-8 ${isBwTheme ? 'text-white' : 'text-fynx-titanium'}`}>
                <Sparkles className="w-5 h-5 md:w-6 md:h-6 animate-pulse" />
                <span className="text-[9px] md:text-xs font-black uppercase tracking-[0.3em] md:tracking-[0.4em]">Proprietary Sync</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-black leading-tight md:leading-[0.85] tracking-tighter mb-8 md:mb-10 select-none uppercase">
                <span className="block text-white">THE</span>
                <span className={`text-outline ${isBwTheme ? 'opacity-40' : ''}`}>CORE</span>
              </h2>
              <p className="text-zinc-500 text-sm md:text-lg mb-8 md:mb-12 leading-relaxed font-medium">
                Direct neural interface with Gemini's reasoning modules. Accelerate your brand strategy.
              </p>
              
              {/* Desktop Sidebar Nav */}
              <div className="hidden lg:block space-y-3">
                <NavButton active={activeTab === 'live'} isBw={isBwTheme} onClick={() => setActiveTab('live')} icon={<Mic />} label="Alex Live" desc="Voice Briefing" />
                <NavButton active={activeTab === 'strategy'} isBw={isBwTheme} onClick={() => setActiveTab('strategy')} icon={<TrendingUp />} label="Strategic" desc="Market Insight" />
                <NavButton active={activeTab === 'assets'} isBw={isBwTheme} onClick={() => setActiveTab('assets')} icon={<ImageIcon />} label="Asset Gen" desc="2K Prototypes" />
                <NavButton active={activeTab === 'audit'} isBw={isBwTheme} onClick={() => setActiveTab('audit')} icon={<Fingerprint />} label="Audit" desc="Visual Scan" />
                <NavButton active={activeTab === 'motion'} isBw={isBwTheme} onClick={() => setActiveTab('motion')} icon={<Video />} label="Motion" desc="Veo Cinematic" />
              </div>

              {/* Mobile Tab Nav */}
              <div className="lg:hidden flex overflow-x-auto space-x-3 pb-4 scrollbar-hide -mx-4 px-4 border-b border-white/5 mb-8 items-center">
                 <MobileTabButton active={activeTab === 'live'} isBw={isBwTheme} onClick={() => setActiveTab('live')} icon={<Mic className="w-4 h-4"/>} label="Live" />
                 <MobileTabButton active={activeTab === 'strategy'} isBw={isBwTheme} onClick={() => setActiveTab('strategy')} icon={<TrendingUp className="w-4 h-4"/>} label="Strategy" />
                 <MobileTabButton active={activeTab === 'assets'} isBw={isBwTheme} onClick={() => setActiveTab('assets')} icon={<ImageIcon className="w-4 h-4"/>} label="Assets" />
                 <MobileTabButton active={activeTab === 'audit'} isBw={isBwTheme} onClick={() => setActiveTab('audit')} icon={<Fingerprint className="w-4 h-4"/>} label="Audit" />
                 <MobileTabButton active={activeTab === 'motion'} isBw={isBwTheme} onClick={() => setActiveTab('motion')} icon={<Video className="w-4 h-4"/>} label="Motion" />
              </div>

              <div className="p-4 md:p-6 bg-zinc-900/50 border border-white/5 rounded-2xl md:rounded-3xl backdrop-blur-md">
                <p className="text-[8px] md:text-[9px] text-zinc-500 leading-relaxed uppercase tracking-widest font-black">
                  Elite model access requires paid tier credentials. 
                  <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-white ml-1 underline decoration-zinc-700">Verify &rarr;</a>
                </p>
              </div>
            </div>
          </div>

          {/* Interface Module */}
          <div className="lg:col-span-8">
            <div className={`border border-white/5 rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 min-h-[500px] md:min-h-[700px] backdrop-blur-2xl shadow-2xl flex flex-col relative overflow-hidden transition-colors duration-700 ${isBwTheme ? 'bg-zinc-950' : 'bg-zinc-900/50'}`}>
               <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 blur-[100px] rounded-full pointer-events-none"></div>
               
               <div className="relative z-10 flex flex-col h-full">
                  {activeTab === 'live' && <LiveConsultant />}
                  {activeTab === 'strategy' && <StrategyModule />}
                  {activeTab === 'assets' && <AssetModule />}
                  {activeTab === 'audit' && <AuditModule />}
                  {activeTab === 'motion' && <MotionModule />}
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const NavButton = ({ active, isBw, onClick, icon, label, desc }: any) => (
  <button 
    onClick={onClick}
    className={`w-full group flex items-center justify-between p-6 rounded-[1.5rem] transition-all duration-500 ${
      active 
        ? 'bg-white text-black translate-x-3 shadow-xl' 
        : `bg-zinc-900/30 text-zinc-400 hover:bg-zinc-900 hover:text-white border border-white/5`
    }`}
  >
    <div className="flex items-center space-x-5">
      <div 
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${active ? 'bg-black text-white' : 'bg-white/5'}`}
      >
        {icon}
      </div>
      <div className="text-left">
        <p className="font-black text-xs uppercase tracking-widest">{label}</p>
        <p className={`text-[9px] uppercase tracking-[0.2em] font-bold ${active ? 'text-zinc-500' : 'text-zinc-600'}`}>{desc}</p>
      </div>
    </div>
    <ChevronRight className={`w-4 h-4 ${active ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all'}`} />
  </button>
);

const MobileTabButton = ({ active, isBw, onClick, icon, label }: any) => (
  <button 
    onClick={onClick}
    className={`flex items-center space-x-2 px-5 py-3 rounded-full whitespace-nowrap text-[9px] font-black uppercase tracking-widest transition-all shadow-lg ${
      active 
        ? 'bg-white text-black' 
        : `bg-zinc-900/80 text-zinc-500 border border-white/5`
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export default AILab;
