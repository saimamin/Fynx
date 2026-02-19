
import React from 'react';
import { PORTFOLIO } from '../constants';
import { ArrowUpRight } from 'lucide-react';

interface PortfolioProps {
  isBwTheme?: boolean;
}

const Portfolio: React.FC<PortfolioProps> = ({ isBwTheme }) => {
  return (
    <section className="py-24 md:py-40 bg-fynx-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-20 flex flex-col md:flex-row items-end justify-between gap-8">
        <div>
           <span className="text-[10px] font-black uppercase tracking-[0.6em] text-zinc-600 block mb-6">Case Archives</span>
           <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none uppercase">WORK<span className="text-fynx-orange">.</span></h2>
        </div>
        <p className="max-w-xs text-zinc-500 text-sm font-medium leading-relaxed">
           High-velocity execution for brands that refuse to blend into the digital static.
        </p>
      </div>

      {/* Desktop Grid / Mobile Snap Scroll */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="mobile-snap-x md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 lg:gap-12">
          {PORTFOLIO.map((item, index) => (
            <div 
              key={item.id} 
              className={`mobile-snap-item group relative mb-8 md:mb-0 ${index % 3 === 1 ? 'md:translate-y-20' : ''}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-zinc-900 border border-white/5">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                
                {/* Meta Tags */}
                <div className="absolute top-6 left-6 flex space-x-2">
                   <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-[8px] font-black uppercase tracking-widest text-white border border-white/10 rounded-full">
                      {item.category}
                   </span>
                </div>

                {/* Overlay Content */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8 md:p-10 translate-y-4 group-hover:translate-y-0 transition-transform">
                   <h3 className="text-3xl font-black text-white mb-4 tracking-tighter uppercase">{item.title}</h3>
                   <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="text-[9px] font-black text-fynx-orange uppercase tracking-widest">Global Reach</span>
                      <ArrowUpRight className="w-5 h-5 text-white" />
                   </div>
                </div>
              </div>
              
              <div className="mt-8 px-4 flex justify-between items-start">
                 <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Metric</p>
                 <p className="text-white text-xs font-black uppercase tracking-widest">{item.result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
