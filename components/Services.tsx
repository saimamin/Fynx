
import React, { useState } from 'react';
import { SERVICES, ExtendedServiceItem } from '../constants';
import { ChevronRight, Plus } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServicesProps {
    onSelect?: (service: ServiceItem) => void;
    isBwTheme?: boolean;
}

const Services: React.FC<ServicesProps> = ({ onSelect, isBwTheme }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="py-24 md:py-60 bg-fynx-charcoal transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20">
          
          <div className="lg:col-span-5">
             <span className="text-[10px] font-black text-fynx-orange tracking-[0.5em] uppercase block mb-6">Expertise Matrix</span>
             <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none uppercase mb-12">
               CORE <br/>LOGIC.
             </h2>
             <p className="text-zinc-500 text-lg leading-relaxed font-medium mb-12 max-w-sm">
               We don't just design; we build the visual constitution of your brand for the next decade.
             </p>
             <button className="hidden lg:flex items-center space-x-4 group text-white">
                <span className="text-[10px] font-black uppercase tracking-widest">Download Full Capabilities</span>
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <ChevronRight className="w-4 h-4" />
                </div>
             </button>
          </div>

          <div className="lg:col-span-7 flex flex-col space-y-4">
             {SERVICES.map((service: ExtendedServiceItem, idx) => (
               <div 
                key={service.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => onSelect && onSelect(service)}
                className={`group cursor-pointer p-8 md:p-12 rounded-[2rem] border transition-all duration-700 overflow-hidden relative ${
                  activeIdx === idx 
                    ? 'bg-white border-white' 
                    : 'bg-zinc-900/40 border-white/5'
                }`}
               >
                 <div className="flex justify-between items-center relative z-10">
                    <div className="flex items-center space-x-8">
                       <span className={`text-4xl font-black transition-colors ${activeIdx === idx ? 'text-black' : 'text-white/20'}`}>0{idx+1}</span>
                       <h3 className={`text-2xl md:text-4xl font-black uppercase tracking-tighter transition-colors ${activeIdx === idx ? 'text-black' : 'text-white'}`}>
                        {service.title}
                       </h3>
                    </div>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${activeIdx === idx ? 'bg-black text-white rotate-45' : 'bg-white/5 text-zinc-500'}`}>
                       <Plus className="w-6 h-6" />
                    </div>
                 </div>

                 <div className={`mt-8 transition-all duration-700 overflow-hidden ${activeIdx === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-black/60 font-medium text-sm leading-relaxed max-w-md">
                      {service.longDescription || service.description}
                    </p>
                 </div>
               </div>
             ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
