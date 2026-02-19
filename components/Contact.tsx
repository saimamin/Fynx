
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section className="py-40 bg-fynx-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-fynx-purple/5 blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-32 items-start">
        <div className="max-w-xl">
          <div className="flex items-center space-x-3 mb-10">
            <div className="w-12 h-[1px] bg-fynx-cyan"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-fynx-cyan">Consultation</span>
          </div>
          <h2 className="text-7xl md:text-8xl font-black mb-12 tracking-tighter leading-none">
            START THE <br />
            <span className="gradient-text">CONVERSATION</span>.
          </h2>
          <p className="text-zinc-500 text-xl font-medium mb-16 leading-relaxed">
            We are selective with our partnerships to ensure every brand receives the full breadth of our strategic and creative intelligence.
          </p>
          
          <div className="space-y-12">
             <div className="flex items-center space-x-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center text-zinc-500 group-hover:bg-fynx-cyan group-hover:text-black transition-all">
                   <Mail className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-1">Direct Access</p>
                   <p className="text-xl font-bold text-white">hello@fynx.studio</p>
                </div>
             </div>
             <div className="flex items-center space-x-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center text-zinc-500 group-hover:bg-fynx-purple group-hover:text-black transition-all">
                   <Phone className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-1">HQ Hotline</p>
                   <p className="text-xl font-bold text-white">+1 (555) 000-FYNX</p>
                </div>
             </div>
             <div className="flex items-center space-x-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center text-zinc-500 group-hover:bg-fynx-orange group-hover:text-black transition-all">
                   <MapPin className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-1">Studio</p>
                   <p className="text-xl font-bold text-white">Los Angeles, California</p>
                </div>
             </div>
          </div>
        </div>
        
        <div className="bg-zinc-900/50 border border-white/5 rounded-[3rem] p-12 md:p-16 backdrop-blur-3xl shadow-2xl">
          <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-fynx-cyan focus:outline-none transition-colors text-lg font-medium" placeholder="Alexander Wright" />
              </div>
              <div className="space-y-4">
                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Professional Email</label>
                <input type="email" className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-fynx-cyan focus:outline-none transition-colors text-lg font-medium" placeholder="alex@company.com" />
              </div>
            </div>
            
            <div className="space-y-4">
               <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Strategic Interest</label>
               <select className="w-full bg-transparent border-b border-white/10 py-4 text-zinc-400 focus:border-fynx-cyan focus:outline-none transition-colors text-lg font-medium appearance-none">
                 <option>Global Identity System</option>
                 <option>Digital Product & UX</option>
                 <option>Cinematic Motion</option>
                 <option>Multi-modal AI Retainer</option>
               </select>
            </div>

            <div className="space-y-4">
               <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Brand Ambition</label>
               <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-fynx-cyan focus:outline-none transition-colors text-lg font-medium resize-none" placeholder="What are we disrupting?"></textarea>
            </div>

            <button className="group w-full py-8 bg-white text-black font-black uppercase tracking-[0.3em] text-xs hover:bg-fynx-cyan transition-all rounded-full flex items-center justify-center space-x-4 shadow-2xl">
              <span>Initiate Protocol</span>
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
