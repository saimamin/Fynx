
import React, { useState, useEffect } from 'react';
import { Header, Footer } from './components/Layout';
import Hero from './components/Hero';
import Services from './components/Services';
import ServiceDetail from './components/ServiceDetail';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Tools from './components/Tools';
import Pricing from './components/Pricing';
import About from './components/About';
import Contact from './components/Contact';
import AILab from './components/AILab';
import MouseEffect from './components/MouseEffect';
import CustomerCareBot from './components/CustomerCareBot';
import GigOrderModal from './components/GigOrderModal';
import { AppSection, ServiceItem } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HOME);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [orderingGig, setOrderingGig] = useState<ServiceItem | null>(null);
  const [isBwTheme, setIsBwTheme] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection, selectedService]);

  const handleNavigate = (section: AppSection) => {
      setSelectedService(null);
      setActiveSection(section);
  };

  const handleServiceSelect = (service: ServiceItem) => {
      setSelectedService(service);
  };

  const handleOrderGig = (service: ServiceItem) => {
    setOrderingGig(service);
  };

  const renderSection = () => {
    if (selectedService) {
        return (
            <ServiceDetail 
                service={selectedService} 
                onBack={() => setSelectedService(null)}
                onNavigate={handleNavigate}
                onOrder={() => handleOrderGig(selectedService)}
                isBwTheme={isBwTheme}
            />
        );
    }

    switch (activeSection) {
      case AppSection.HOME:
        return (
          <>
            <Hero onNavigate={handleNavigate} isBwTheme={isBwTheme} />
            <Services onSelect={handleServiceSelect} onOrder={handleOrderGig} isBwTheme={isBwTheme} />
            <Portfolio isBwTheme={isBwTheme} />
            <Process isBwTheme={isBwTheme} />
          </>
        );
      case AppSection.SERVICES:
        return <Services onSelect={handleServiceSelect} onOrder={handleOrderGig} isBwTheme={isBwTheme} />;
      case AppSection.PORTFOLIO:
        return <Portfolio isBwTheme={isBwTheme} />;
      case AppSection.PROCESS:
        return <Process isBwTheme={isBwTheme} />;
      case AppSection.TOOLS:
        return <Tools isBwTheme={isBwTheme} />;
      case AppSection.PRICING:
        return <Pricing onNavigate={handleNavigate} isBwTheme={isBwTheme} />;
      case AppSection.ABOUT:
        return <About isBwTheme={isBwTheme} />;
      case AppSection.CONTACT:
        return <Contact isBwTheme={isBwTheme} />;
      case AppSection.AI_LAB:
        return <AILab isBwTheme={isBwTheme} />;
      default:
        return <Hero onNavigate={handleNavigate} isBwTheme={isBwTheme} />;
    }
  };

  return (
    <div className={`min-h-screen ${isBwTheme ? 'bw-theme' : ''} bg-fynx-black text-white font-sans selection:bg-fynx-white selection:text-black overflow-x-hidden transition-colors duration-700`}>
      <MouseEffect isBwTheme={isBwTheme} />
      <Header 
        activeSection={activeSection} 
        onNavigate={handleNavigate} 
        isBwTheme={isBwTheme} 
        onToggleTheme={() => setIsBwTheme(!isBwTheme)} 
      />
      
      <main className="animate-fade-in">
        {renderSection()}
      </main>

      {!selectedService && activeSection !== AppSection.TOOLS && activeSection !== AppSection.HOME && activeSection !== AppSection.AI_LAB && (
         <Tools isBwTheme={isBwTheme} />
      )}

      <Footer isBwTheme={isBwTheme} />
      
      <CustomerCareBot isBwTheme={isBwTheme} />

      {orderingGig && (
        <GigOrderModal 
          service={orderingGig} 
          onClose={() => setOrderingGig(null)} 
          isBwTheme={isBwTheme}
        />
      )}
    </div>
  );
};

export default App;
