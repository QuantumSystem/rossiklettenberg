import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from './ui/Logo';
import Button from './ui/Button';

interface HeaderProps {
  onOpenScheduling: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenScheduling }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Quem Somos', href: '#about' },
    { name: 'Áreas de Atuação', href: '#services' },
    { name: 'Equipe', href: '#team' },
    { name: 'Contato', href: '#contact' },
  ];

  const whatsappLink = "https://wa.me/5517991160304?text=Olá, gostaria de agendar uma consultoria.";

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-navy shadow-xl py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Link */}
        <a href="#home" className="z-50">
          <Logo light={true} />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-white text-sm uppercase tracking-wide hover:text-gold transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <Button variant="primary" className="py-2 px-6 text-xs" onClick={onOpenScheduling}>
            Agendamento
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white z-50 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menu"
        >
          <motion.div animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}>
             {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </motion.div>
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-0 bg-navy z-40 flex flex-col justify-center items-center p-8"
            >
              <nav className="flex flex-col gap-8 text-center">
                {navLinks.map((link, idx) => (
                  <motion.a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="text-white text-2xl font-serif hover:text-gold"
                  >
                    {link.name}
                  </motion.a>
                ))}
                <div className="mt-8 text-white/80 text-sm space-y-2">
                  <p>anaregina@aasp.org.br</p>
                  <p>arnokj@aasp.org.br</p>
                </div>
                <Button 
                  variant="primary" 
                  className="mt-4 w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenScheduling();
                  }}
                >
                  Agendamento Online
                </Button>
                <Button 
                  variant="outline" 
                  className="mt-2 w-full"
                  onClick={() => {
                    window.open(whatsappLink, '_blank');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  WhatsApp
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;