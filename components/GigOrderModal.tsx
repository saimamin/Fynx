
import React, { useState } from 'react';
import { X, Check, ArrowRight, ShieldCheck, Zap, Package, ShoppingCart } from 'lucide-react';
import { ServiceItem } from '../types';

interface GigOrderModalProps {
  service: ServiceItem;
  onClose: () => void;
}

const GigOrderModal: React.FC<GigOrderModalProps> = ({ service, onClose }) => {
  const [tier, setTier] = useState<'basic' | 'standard' | 'premium'>('standard');
  const [step, setStep] = useState<1 | 2>(1);

  const tiers = {
    basic: { name: 'Starter', price: '$2,500', time: '7 Days', features: ['3 Initial Concepts', 'Source Files', 'High Res Files'] },
    standard: { name: 'Growth', price: '$5,000', time: '14 Days', features: ['5 Initial Concepts', 'Full Brand Guidelines', 'Stationery Design', 'Social Media Kit'] },
    premium: { name: 'Empire', price: '$10,000+', time: '21 Days', features: ['Unlimited Concepts', 'Brand Voice & Strategy', 'Website Prototypes', 'Priority Support'] }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 backdrop-blur-xl bg-black/60 overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-zinc-950 border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-fade-in my-10">
        
        {/* Left Side: Service Context */}
        <div className="w-full md:w-1/3 bg-zinc-900/50 p-12 border-r border-white/5 flex flex-col">
          <div className="mb-10">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-fynx-cyan mb-4">GIG CATEGORY</h4>
            <h2 className="text-4xl font-black tracking-tighter leading-none mb-6">{service.title}</h2>
            <p className="text-zinc-500 text-sm leading-relaxed">{service.description}</p>
          </div>

          <div className="space-y-6 mt-auto">
            <div className="flex items-center space-x-4 text-zinc-400">
               <ShieldCheck className="w-5 h-5 text-fynx-green" />
               <span className="text-[10px] font-bold uppercase tracking-widest">FYNX Secure Payments</span>
            </div>
            <div className="flex items-center space-x-4 text-zinc-400">
               <Zap className="w-5 h-5 text-fynx-yellow" />
               <span className="text-[10px] font-bold uppercase tracking-widest">AI Accelerated Workflow</span>
            </div>
          </div>
        </div>

        {/* Right Side: Order Config */}
        <div className="flex-grow p-12">
          <div className="flex justify-between items-start mb-12">
            <div className="flex space-x-1">
               <div className={`h-1 w-12 rounded-full transition-all ${step === 1 ? 'bg-fynx-cyan' : 'bg-zinc-800'}`}></div>
               <div className={`h-1 w-12 rounded-full transition-all ${step === 2 ? 'bg-fynx-cyan' : 'bg-zinc-800'}`}></div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors"><X className="w-6 h-6" /></button>
          </div>

          {step === 1 ? (
            <div className="animate-fade-in">
              <h3 className="text-3xl font-black mb-10 tracking-tighter">SELECT YOUR PACKAGE</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {(['basic', 'standard', 'premium'] as const).map(t => (
                  <button 
                    key={t}
                    onClick={() => setTier(t)}
                    className={`p-6 rounded-[2rem] border transition-all text-left flex flex-col ${
                      tier === t ? 'border-fynx-cyan bg-fynx-cyan/5 shadow-2xl' : 'border-white/5 hover:border-white/20 bg-zinc-900/30'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">{t}</span>
                    <span className="text-xl font-black mb-4">{tiers[t].name}</span>
                    <span className="text-2xl font-black text-fynx-cyan mb-6">{tiers[t].price}</span>
                    <ul className="space-y-3 flex-grow">
                      {tiers[t].features.slice(0, 3).map(f => (
                        <li key={f} className="text-[9px] text-zinc-400 flex items-center uppercase font-bold">
                          <Check className="w-3 h-3 mr-2 text-fynx-green" /> {f}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setStep(2)}
                className="w-full mt-12 py-6 bg-white text-black rounded-full font-black uppercase text-xs tracking-widest hover:bg-fynx-cyan transition-all flex items-center justify-center space-x-4"
              >
                <span>Customize Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="animate-fade-in">
              <h3 className="text-3xl font-black mb-6 tracking-tighter">ORDER DETAILS</h3>
              <div className="space-y-8">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 block mb-4">Project Brief & Goals</label>
                  <textarea 
                    rows={4}
                    placeholder="Describe your brand vision and any specific requirements..."
                    className="w-full bg-zinc-900 border border-white/5 rounded-[2rem] p-6 text-sm focus:border-fynx-cyan outline-none"
                  ></textarea>
                </div>
                
                <div className="bg-zinc-900/50 p-8 rounded-[2.5rem] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-fynx-cyan flex items-center justify-center">
                      <ShoppingCart className="w-8 h-8 text-black" />
                    </div>
                    <div>
                      <p className="text-lg font-black">{tiers[tier].name} Package</p>
                      <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">Est. Delivery: {tiers[tier].time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-fynx-cyan">{tiers[tier].price}</p>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">+ Tax & Service</p>
                  </div>
                </div>

                <div className="flex space-x-4">
                   <button onClick={() => setStep(1)} className="px-10 py-6 border border-white/5 rounded-full font-black uppercase text-xs tracking-widest hover:border-white">Back</button>
                   <button className="flex-grow py-6 bg-fynx-cyan text-black rounded-full font-black uppercase text-xs tracking-widest hover:bg-white shadow-2xl transition-all">Place Order Now</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GigOrderModal;
