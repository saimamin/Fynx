
import React, { useEffect, useState } from 'react';
import { ArrowDown, Zap } from 'lucide-react';
import { AppSection } from '../types';

interface HeroProps {
  onNavigate: (section: AppSection) => void;
  isBwTheme?: boolean;
}

const Hero: React.FC<HeroProps> = ({ onNavigate, isBwTheme }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const progress = Math.min(window.scrollY / 500, 1);
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center items-center px-6 overflow-hidden">
      {/* Background Visual Core */}
      <div 
        className="absolute inset-0 z-0 flex items-center justify-center opacity-20 pointer-events-none"
        style={{ transform: `scale(${1 + scrollProgress * 0.5}) rotate(${scrollProgress * 20}deg)` }}
      >
        <div className="w-[80vw] h-[80vw] border-[0.5px] border-white/20 rounded-full animate-pulse-slow"></div>
        <div className="absolute w-[60vw] h-[60vw] border-[0.5px] border-white/10 rounded-full"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        <div className="mb-8 md:mb-12 animate-fade-in flex items-center space-x-4">
           <div className="w-2 h-2 rounded-full bg-fynx-orange animate-pulse"></div>
           <span className="text-[10px] font-black tracking-[0.6em] uppercase text-zinc-500">Aesthetic Intelligence Studio</span>
        </div>

        <h1 className="text-center font-black leading-[0.8] mb-12 md:mb-16 tracking-tighter select-none">
          <span className="block text-white" style={{ fontSize: 'var(--fluid-h1)' }}>ARCHITECT</span>
          <span className="block text-outline" style={{ fontSize: 'var(--fluid-h1)' }}>LEGACIES.</span>
        </h1>

        <div className="grid md:grid-cols-3 gap-12 items-end w-full mt-8">
           <div className="hidden md:block text-left">
              <p className="text-[10px] font-black text-zinc-600 tracking-[0.4em] mb-4 uppercase">Status</p>
              <div className="flex items-center space-x-3 text-white font-bold text-xs">
                 <Zap className="w-4 h-4 text-fynx-orange" />
                 <span>NEURAL ENGINE ACTIVE</span>
              </div>
           </div>

           <div className="text-center">
              <button 
                onClick={() => onNavigate(AppSection.CONTACT)}
                className="group relative inline-flex items-center justify-center px-16 py-8 bg-white text-black font-black uppercase text-[10px] tracking-[0.4em] rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">Initiate Protocol</span>
                <div className="absolute inset-0 bg-fynx-orange translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </button>
           </div>

           <div className="hidden md:block text-right">
              <p className="text-[10px] font-black text-zinc-600 tracking-[0.4em] mb-4 uppercase">Focus</p>
              <p className="text-white font-bold text-xs">GLOBAL BRAND ARCHITECTURE</p>
           </div>
        </div>
      </div>

      {/* Unique Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center space-y-4">
         <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
         <ArrowDown className="w-4 h-4 text-zinc-500" />
      </div>
    </section>
  );
};

export default Hero;
