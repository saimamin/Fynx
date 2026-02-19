
import React from 'react';
import { ArrowLeft, CheckCircle, Zap, ArrowUpRight } from 'lucide-react';
import { ServiceItem } from '../types';
import { PORTFOLIO } from '../constants';
import { AppSection } from '../types';

interface ServiceDetailProps {
  service: ServiceItem;
  onBack: () => void;
  onNavigate: (section: AppSection) => void;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onBack, onNavigate }) => {
  // Strict mapping from Service ID to Portfolio Category to ensure correct filtering
  const categoryMap: Record<string, string> = {
    'logo': 'Logo',
    'brand': 'Branding',
    'social': 'Social',
    'marketing': 'Marketing',
    'web': 'Web',
    'packaging': 'Packaging',
    'motion': 'Motion',
    'illustration': 'Illustration'
  };

  const targetCategory = categoryMap[service.id];
  const relatedWork = PORTFOLIO.filter(item => item.category === targetCategory);

  return (
    <div className="min-h-screen bg-black pt-20 animate-fade-in">
      {/* Navigation Bar for Detail View */}
      <div className="fixed top-20 left-0 w-full z-40 bg-black/80 backdrop-blur-md border-b border-white/5 py-4 px-6 flex justify-between items-center">
        <button 
            onClick={onBack}
            className="flex items-center space-x-2 text-zinc-400 hover:text-white transition-colors"
        >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Back to Services</span>
        </button>
        <div className="text-xs font-bold text-fynx-orange uppercase tracking-[0.2em]">{service.title}</div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 right-[-10%] w-[60%] h-[60%] bg-fynx-orange/10 blur-[150px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-4xl">
             <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-none">
               {service.title.toUpperCase()}<span className="text-fynx-orange">.</span>
             </h1>
             <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed max-w-2xl">
                {service.longDescription || service.description}
             </p>
          </div>
          
          <div className="mt-12 flex flex-wrap gap-4">
            <button 
                onClick={() => onNavigate(AppSection.CONTACT)}
                className="px-8 py-4 bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-fynx-orange hover:text-white transition-all rounded-full"
            >
                Start {service.title} Project
            </button>
            <button 
                onClick={() => document.getElementById('details')?.scrollIntoView({behavior:'smooth'})}
                className="px-8 py-4 border border-zinc-800 text-zinc-400 font-bold uppercase text-xs tracking-widest hover:border-white hover:text-white transition-all rounded-full"
            >
                Explore Deliverables
            </button>
          </div>
        </div>
      </section>

      {/* Two Column Detail: Deliverables & Tools */}
      <section id="details" className="py-20 bg-zinc-900/20 border-y border-white/5">
         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
            
            {/* Deliverables */}
            <div>
               <div className="flex items-center space-x-3 mb-8">
                  <CheckCircle className="w-5 h-5 text-fynx-orange" />
                  <h3 className="text-lg font-bold uppercase tracking-widest">What We Deliver</h3>
               </div>
               <div className="grid sm:grid-cols-2 gap-4">
                  {service.deliverables.map((item, idx) => (
                      <div key={idx} className="p-4 bg-zinc-900 border border-white/5 rounded-xl hover:border-fynx-orange/30 transition-colors">
                          <p className="text-sm font-medium text-zinc-300">{item}</p>
                      </div>
                  ))}
               </div>
            </div>

            {/* Tools */}
            <div>
               <div className="flex items-center space-x-3 mb-8">
                  <Zap className="w-5 h-5 text-fynx-orange" />
                  <h3 className="text-lg font-bold uppercase tracking-widest">Our Arsenal</h3>
               </div>
               <div className="flex flex-wrap gap-3">
                  {service.tools.map((tool, idx) => (
                      <span key={idx} className="px-4 py-2 bg-black border border-white/10 rounded-full text-xs font-bold text-zinc-400 uppercase tracking-wider">
                          {tool}
                      </span>
                  ))}
               </div>
               
               {/* Mini Process */}
               {service.process && (
                   <div className="mt-12">
                       <h3 className="text-lg font-bold uppercase tracking-widest mb-6">Execution Roadmap</h3>
                       <div className="space-y-4">
                           {service.process.map((step, idx) => (
                               <div key={idx} className="flex items-start group">
                                   <div className="w-6 h-6 rounded-full bg-zinc-800 text-[10px] font-bold flex items-center justify-center text-white mr-4 group-hover:bg-fynx-orange transition-colors flex-shrink-0 mt-1">
                                       {idx + 1}
                                   </div>
                                   <div>
                                       <p className="text-sm font-bold text-white mb-1">{step.title}</p>
                                       <p className="text-xs text-zinc-500">{step.desc}</p>
                                   </div>
                               </div>
                           ))}
                       </div>
                   </div>
               )}
            </div>
         </div>
      </section>

      {/* Related Work */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
         <div className="flex justify-between items-end mb-12">
             <h2 className="text-4xl font-bold">Featured {service.title}</h2>
             <button onClick={() => onNavigate(AppSection.PORTFOLIO)} className="text-fynx-orange text-xs font-bold uppercase tracking-widest hover:underline">View Full Portfolio</button>
         </div>
         
         {relatedWork.length > 0 ? (
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedWork.map(item => (
                    <div key={item.id} className="group cursor-pointer" onClick={() => onNavigate(AppSection.PORTFOLIO)}>
                        <div className="aspect-square bg-zinc-900 rounded-2xl overflow-hidden border border-white/5 relative mb-4">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                            <div className="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowUpRight className="w-4 h-4 text-white" />
                            </div>
                        </div>
                        <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                        <p className="text-xs text-zinc-500 line-clamp-2">{item.solution}</p>
                    </div>
                ))}
             </div>
         ) : (
             <div className="p-12 border border-dashed border-zinc-800 rounded-2xl text-center">
                 <p className="text-zinc-500">Explore our extensive portfolio to see examples of our {service.title.toLowerCase()}.</p>
             </div>
         )}
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-fynx-orange text-white text-center">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-8">READY TO DEFINE YOUR LEGACY?</h2>
          <button 
            onClick={() => onNavigate(AppSection.CONTACT)}
            className="px-12 py-5 bg-black text-white font-bold uppercase text-sm tracking-widest hover:bg-white hover:text-black transition-all rounded-full shadow-2xl"
          >
            Start Your {service.title}
          </button>
      </section>
    </div>
  );
};

export default ServiceDetail;
