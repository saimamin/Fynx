
import React from 'react';
import { Search, Compass, PenTool, Sliders, CheckCircle } from 'lucide-react';

interface ProcessProps {
  isBwTheme?: boolean;
}

const Process: React.FC<ProcessProps> = ({ isBwTheme }) => {
  const steps = [
    { number: '01', title: 'AUDIT', desc: 'Neural analysis of current assets and competitive landscape.', icon: <Search className="w-5 h-5" /> },
    { number: '02', title: 'STRATEGY', desc: 'Defining the high-level roadmap and brand archetypes.', icon: <Compass className="w-5 h-5" /> },
    { number: '03', title: 'SYNTHESIS', desc: 'Recursive design cycles merging art with intelligence.', icon: <PenTool className="w-5 h-5" /> },
    { number: '04', title: 'REFINEMENT', desc: 'Micro-adjustments for pixel-perfect global scalability.', icon: <Sliders className="w-5 h-5" /> },
    { number: '05', title: 'DEPLOY', desc: 'Launching production-ready ecosystems to the market.', icon: <CheckCircle className="w-5 h-5" /> },
  ];

  const accentColor = isBwTheme ? 'bg-white' : 'bg-fynx-orange';
  const accentText = isBwTheme ? 'text-white' : 'text-fynx-orange';

  return (
    <section className="py-40 bg-fynx-charcoal border-t border-white/5 relative overflow-hidden transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
          <div className="max-w-2xl text-left">
            <div className="flex items-center space-x-3 mb-10">
               <div className={`w-12 h-[1px] ${accentColor}`}></div>
               <span className={`text-[10px] font-black uppercase tracking-[0.5em] ${accentText}`}>Operational Framework</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none uppercase">THE <br/> ROADMAP.</h2>
          </div>
          <p className="text-zinc-500 text-lg font-medium max-w-sm mb-4 text-left">
             A high-velocity, iterative cycle designed to minimize friction and maximize brand impact.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-1">
            {steps.map((step, idx) => (
                <div key={step.number} className={`group relative p-12 first:rounded-l-[3rem] last:rounded-r-[3rem] border border-white/5 bg-zinc-900/40 transition-all duration-700 ${isBwTheme ? 'hover:bg-white' : 'hover:bg-zinc-800'}`}>
                    <div className="flex flex-col h-full justify-between text-left">
                        <div className="flex justify-between items-start mb-20">
                           <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center transition-colors ${isBwTheme ? 'text-zinc-500 group-hover:text-black' : 'text-zinc-500 group-hover:text-white'}`}>
                               {step.icon}
                           </div>
                           <span className={`text-4xl font-black transition-colors ${isBwTheme ? 'text-white/5 group-hover:text-black/10' : 'text-white/5 group-hover:text-fynx-orange/20'}`}>
                              {step.number}
                           </span>
                        </div>
                        <div>
                            <h3 className={`text-xl font-black mb-6 tracking-widest uppercase transition-colors ${isBwTheme ? 'text-white group-hover:text-black' : 'text-white'}`}>{step.title}</h3>
                            <p className={`text-[10px] leading-loose font-bold uppercase tracking-widest transition-colors ${isBwTheme ? 'text-zinc-500 group-hover:text-black/60' : 'text-zinc-500'}`}>{step.desc}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
