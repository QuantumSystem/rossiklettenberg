import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloater from './components/WhatsAppFloater';
import SchedulingModal from './components/ui/SchedulingModal';

const App: React.FC = () => {
  const [isSchedulingOpen, setIsSchedulingOpen] = useState(false);

  return (
    <div className="font-sans antialiased text-navy bg-white scroll-smooth">
      <SchedulingModal isOpen={isSchedulingOpen} onClose={() => setIsSchedulingOpen(false)} />

      <Header onOpenScheduling={() => setIsSchedulingOpen(true)} />
      
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Team />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloater />
    </div>
  );
};

export default App;