
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface AboutProps {
  isBwTheme?: boolean;
}

const About: React.FC<AboutProps> = ({ isBwTheme }) => {
  return (
    <section className="py-24 md:py-60 bg-fynx-black relative overflow-hidden transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-32 items-start mb-24 md:mb-40">
          <div className="text-left">
            <div className="flex items-center space-x-3 mb-6 md:mb-10">
              <span className={`text-[10px] font-black uppercase tracking-[0.6em] transition-colors duration-700 ${isBwTheme ? 'text-zinc-300' : 'text-zinc-500'}`}>Mission Brief</span>
            </div>
            <h2 className="text-5xl md:text-[9rem] font-black mb-8 md:mb-16 leading-[0.9] md:leading-[0.8] tracking-tighter uppercase">
              BEYOND <br />
              PIXELS.
            </h2>
            <div className="space-y-6 md:space-y-10 text-zinc-500 text-lg md:text-xl leading-relaxed font-medium max-w-lg">
              <p>
                We believe that <span className="text-white font-bold italic">great design</span> is not an aesthetic choice, but a strategic imperative. 
              </p>
              <p>
                FYNX operates as a specialized strike-team for brands seeking global dominance through visual clarity and technological foresight.
              </p>
              <button className="flex items-center space-x-6 text-white group pt-6">
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">THE MANIFESTO</span>
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full border flex items-center justify-center transition-all ${isBwTheme ? 'border-white group-hover:bg-white group-hover:text-black' : 'border-white/10 group-hover:bg-white group-hover:text-black'}`}>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
          
          <div className={`grid grid-cols-2 gap-[1px] rounded-[2rem] md:rounded-[3rem] overflow-hidden ${isBwTheme ? 'bg-white/20' : 'bg-white/5 border-white/5'}`}>
             {[
               { val: '120%', label: 'Growth' },
               { val: '14d', label: 'Velocity' },
               { val: '00', label: 'Ego' },
               { val: '98%', label: 'Loyalty' }
             ].map((stat, i) => (
               <div key={i} className={`p-8 md:p-16 bg-fynx-black group transition-all duration-700 ${isBwTheme ? 'hover:bg-white' : 'hover:bg-zinc-900'}`}>
                  <p className={`text-4xl md:text-6xl font-black mb-3 md:mb-6 group-hover:scale-110 transition-all origin-left ${isBwTheme ? 'text-white group-hover:text-black' : 'text-white'}`}>{stat.val}</p>
                  <p className={`text-[8px] md:text-[10px] uppercase tracking-[0.4em] font-black transition-colors ${isBwTheme ? 'text-zinc-500 group-hover:text-black/60' : 'text-zinc-500'}`}>{stat.label}</p>
               </div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
