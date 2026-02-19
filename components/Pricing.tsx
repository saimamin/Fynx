import React from 'react';
import { PACKAGES } from '../constants';
import { Check } from 'lucide-react';
import { AppSection } from '../types';

interface PricingProps {
  onNavigate: (section: AppSection) => void;
}

const Pricing: React.FC<PricingProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 bg-fynx-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Transparent Pricing</h2>
          <p className="text-zinc-400">Choose the package that fits your stage of growth.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <div 
              key={pkg.title} 
              className={`p-8 rounded-xl border flex flex-col ${
                pkg.isPopular 
                  ? 'bg-zinc-900 border-fynx-orange relative shadow-2xl shadow-orange-900/10' 
                  : 'bg-zinc-900/30 border-white/5'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 right-0 bg-fynx-orange text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                  POPULAR
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{pkg.title}</h3>
              <div className="text-4xl font-bold mb-8 text-white">{pkg.price}</div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {pkg.features.map(feat => (
                  <li key={feat} className="flex items-start text-sm text-zinc-300">
                    <Check className="w-5 h-5 text-fynx-orange mr-3 flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => onNavigate(AppSection.CONTACT)}
                className={`w-full py-4 font-bold tracking-wide transition-all ${
                    pkg.isPopular
                    ? 'bg-fynx-orange text-white hover:bg-orange-600'
                    : 'bg-zinc-800 text-white hover:bg-zinc-700'
                }`}
              >
                Select Package
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;