
import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Contrast, Home, Briefcase, Zap, Search, Instagram, Twitter, Linkedin } from 'lucide-react';
import { AppSection } from '../types';

interface HeaderProps {
  activeSection: AppSection;
  onNavigate: (s: AppSection) => void;
  isBwTheme?: boolean;
  onToggleTheme?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate, isBwTheme, onToggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'WORK', value: AppSection.PORTFOLIO, icon: <Briefcase className="w-5 h-5"/> },
    { label: 'SERVICES', value: AppSection.SERVICES, icon: <Zap className="w-5 h-5"/> },
    { label: 'ROADMAP', value: AppSection.PROCESS, icon: <Search className="w-5 h-5"/> },
    { label: 'LAB', value: AppSection.AI_LAB, icon: <Contrast className="w-5 h-5"/> },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <header className="fixed top-8 left-0 w-full z-50 px-6 hidden md:block pointer-events-none">
        <div className="max-w-5xl mx-auto glass-dock rounded-full h-16 flex items-center justify-between px-10 shadow-2xl border border-white/5 pointer-events-auto">
          <div 
            className="text-2xl font-black tracking-tighter cursor-pointer select-none group flex items-center"
            onClick={() => onNavigate(AppSection.HOME)}
          >
            FYNX<span className={`transition-colors duration-500 ${isBwTheme ? 'text-white' : 'text-fynx-orange'}`}>.</span>
            <div className={`w-1.5 h-1.5 rounded-full ml-2 opacity-0 group-hover:opacity-100 transition-all ${isBwTheme ? 'bg-white' : 'bg-fynx-orange'}`}></div>
          </div>

          <nav className="flex items-center space-x-12">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className={`text-[10px] font-black tracking-[0.3em] transition-all hover:text-white relative py-2 ${
                  activeSection === item.value ? 'text-white' : 'text-zinc-500'
                }`}
              >
                {item.label}
                {activeSection === item.value && (
                  <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${isBwTheme ? 'bg-white' : 'bg-fynx-orange'}`}></span>
                )}
              </button>
            ))}
            
            <div className="w-[1px] h-4 bg-white/10 mx-2"></div>

            <button 
              onClick={onToggleTheme} 
              className={`p-2 transition-all duration-500 rounded-full hover:bg-white/5 ${isBwTheme ? 'text-white rotate-180' : 'text-zinc-500 hover:text-white'}`}
              title="Toggle Theme"
            >
              <Contrast className="w-4 h-4" />
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Navigation (Bottom Dock) - Fixed & Polished */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] md:hidden w-[92vw] max-w-[400px]">
        <div className="glass-dock rounded-[2rem] h-20 flex items-center justify-around px-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 backdrop-blur-3xl">
          <button 
            onClick={() => onNavigate(AppSection.HOME)} 
            className={`flex flex-col items-center justify-center p-2 transition-all duration-300 ${activeSection === AppSection.HOME ? 'text-white scale-110' : 'text-zinc-500'}`}
          >
             <Home className={`w-6 h-6 ${activeSection === AppSection.HOME && !isBwTheme ? 'text-fynx-orange' : ''}`} />
             <span className="text-[7px] font-black tracking-widest mt-1">HOME</span>
          </button>
          <button 
            onClick={() => onNavigate(AppSection.SERVICES)} 
            className={`flex flex-col items-center justify-center p-2 transition-all duration-300 ${activeSection === AppSection.SERVICES ? 'text-white scale-110' : 'text-zinc-500'}`}
          >
             <Zap className={`w-6 h-6 ${activeSection === AppSection.SERVICES && !isBwTheme ? 'text-fynx-orange' : ''}`} />
             <span className="text-[7px] font-black tracking-widest mt-1">CORE</span>
          </button>
          
          <button 
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black shadow-[0_10px_20px_rgba(255,255,255,0.1)] -translate-y-6 border-4 border-fynx-black active:scale-90 transition-transform"
          >
             <Menu className="w-7 h-7" />
          </button>
          
          <button 
            onClick={() => onNavigate(AppSection.PORTFOLIO)} 
            className={`flex flex-col items-center justify-center p-2 transition-all duration-300 ${activeSection === AppSection.PORTFOLIO ? 'text-white scale-110' : 'text-zinc-500'}`}
          >
             <Briefcase className={`w-6 h-6 ${activeSection === AppSection.PORTFOLIO && !isBwTheme ? 'text-fynx-orange' : ''}`} />
             <span className="text-[7px] font-black tracking-widest mt-1">WORK</span>
          </button>
          <button 
            onClick={onToggleTheme} 
            className={`flex flex-col items-center justify-center p-2 transition-all duration-300 ${isBwTheme ? 'text-white rotate-180 scale-110' : 'text-zinc-500'}`}
          >
             <Contrast className="w-6 h-6" />
             <span className="text-[7px] font-black tracking-widest mt-1">MODE</span>
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Menu - Premium Overhaul */}
      {isOpen && (
        <div className="fixed inset-0 bg-fynx-black z-[110] flex flex-col p-8 md:p-12 animate-fade-in overflow-hidden">
           {/* Decorative elements for the menu */}
           <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-fynx-orange/5 blur-[120px] rounded-full pointer-events-none"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-fynx-white/5 blur-[100px] rounded-full pointer-events-none"></div>

           <div className="flex justify-between items-center mb-16 relative z-10">
              <span className="text-2xl font-black tracking-tighter">FYNX<span className={isBwTheme ? 'text-white' : 'text-fynx-orange'}>.</span></span>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-4 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all active:scale-90"
              >
                <X className="w-6 h-6 text-white"/>
              </button>
           </div>
           
           <div className="flex flex-col space-y-6 relative z-10">
              <span className="text-[10px] font-black tracking-[0.6em] text-zinc-600 uppercase mb-4">Architecture</span>
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => { onNavigate(item.value); setIsOpen(false); }}
                  className="flex items-center group text-left"
                >
                  <span className="text-5xl font-black tracking-tighter text-zinc-400 group-hover:text-white transition-all duration-500 flex items-center">
                    {item.label}
                    <ArrowUpRight className="ml-4 w-8 h-8 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500" />
                  </span>
                </button>
              ))}
              
              <div className="h-[1px] w-full bg-white/5 my-10"></div>
              
              <button 
                onClick={() => { onNavigate(AppSection.CONTACT); setIsOpen(false); }}
                className="group flex flex-col items-start"
              >
                 <span className="text-[10px] font-black text-zinc-600 tracking-[0.5em] mb-4 uppercase">Direct Line</span>
                 <div className="flex items-center space-x-4">
                   <span className={`text-2xl font-black transition-colors ${isBwTheme ? 'text-white' : 'text-fynx-orange'}`}>Start Protocol</span>
                   <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isBwTheme ? 'bg-white text-black' : 'bg-fynx-orange text-white'}`}>
                      <ArrowUpRight className="w-6 h-6" />
                   </div>
                 </div>
              </button>
           </div>
           
           <div className="mt-auto flex justify-between items-center text-[9px] font-black tracking-[0.4em] text-zinc-700 relative z-10">
              <span>© 2025</span>
              <span>L.A. STUDIO</span>
           </div>
        </div>
      )}
    </>
  );
};

export const Footer = ({ isBwTheme }: { isBwTheme?: boolean }) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-fynx-black pt-32 pb-40 md:pb-24 px-6 border-t border-white/5 relative overflow-hidden">
       {/* Background kinetic text fixed to be less distracting but high-end */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] select-none pointer-events-none w-full text-center">
          <span className="text-[40vw] font-black leading-none tracking-tighter block">FYNX</span>
       </div>

       <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-16 md:gap-12 mb-24">
             {/* Brand Block */}
             <div className="lg:col-span-5">
                <div className="text-3xl font-black tracking-tighter mb-8">FYNX<span className={isBwTheme ? 'text-white' : 'text-fynx-orange'}>.</span></div>
                <h3 className="text-xl font-black mb-8 leading-tight max-w-sm uppercase tracking-tighter">
                  Architecting visual legacies for the digital vanguard.
                </h3>
                <div className="flex space-x-6">
                   <a href="#" className="p-3 bg-white/5 rounded-full border border-white/5 text-zinc-500 hover:text-white hover:border-white transition-all">
                      <Instagram className="w-4 h-4" />
                   </a>
                   <a href="#" className="p-3 bg-white/5 rounded-full border border-white/5 text-zinc-500 hover:text-white hover:border-white transition-all">
                      <Twitter className="w-4 h-4" />
                   </a>
                   <a href="#" className="p-3 bg-white/5 rounded-full border border-white/5 text-zinc-500 hover:text-white hover:border-white transition-all">
                      <Linkedin className="w-4 h-4" />
                   </a>
                </div>
             </div>
             
             {/* Links Matrix */}
             <div className="lg:col-span-2">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-10">Navigation</h4>
                <ul className="space-y-4 text-zinc-400 font-black text-[11px] tracking-widest uppercase">
                   <li className="hover:text-white cursor-pointer transition-colors">Portfolio</li>
                   <li className="hover:text-white cursor-pointer transition-colors">Capabilities</li>
                   <li className="hover:text-white cursor-pointer transition-colors">AI Creative Lab</li>
                   <li className="hover:text-white cursor-pointer transition-colors">Manifesto</li>
                </ul>
             </div>

             <div className="lg:col-span-2">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-10">Location</h4>
                <p className="text-white font-black text-[11px] tracking-widest uppercase leading-loose">
                   LOS ANGELES, CA<br/>
                   GLOBAL HQ<br/>
                   10:00 — 18:00 PST
                </p>
             </div>

             <div className="lg:col-span-3">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-10">Inquiries</h4>
                <p className="text-white font-black text-lg tracking-tighter mb-4 hover:text-fynx-orange transition-colors cursor-pointer">
                   HELLO@FYNX.STUDIO
                </p>
                <p className="text-zinc-600 text-[9px] font-black tracking-widest uppercase">
                   New projects: +1 555 000 FYNX
                </p>
             </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
             <div className="text-[9px] font-black tracking-[0.5em] text-zinc-800 uppercase">
                © 2025 FYNX AESTHETIC INTELLIGENCE. ALL RIGHTS RESERVED.
             </div>
             <div className="flex items-center space-x-10 text-[9px] font-black tracking-[0.3em] text-zinc-500 uppercase">
                <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
                <span className="hover:text-white cursor-pointer transition-colors">Legal</span>
                <button onClick={scrollToTop} className="flex items-center space-x-2 text-white group">
                   <span>Back to Top</span>
                   <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center group-hover:-translate-y-1 transition-transform">
                      <ArrowUpRight className="w-3 h-3 -rotate-45" />
                   </div>
                </button>
             </div>
          </div>
       </div>
    </footer>
  );
};
