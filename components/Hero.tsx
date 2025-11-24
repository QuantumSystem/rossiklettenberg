import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from './ui/Button';

const Hero: React.FC = () => (
  <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
    {/* Background */}
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ 
        backgroundImage: 'url("https://i.postimg.cc/sD4mPhW1/Whisk-126d26dc48f3ff2aa754fae02cfd00bfdr.jpg")',
      }}
    >
      <div className="absolute inset-0 bg-navy/85 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
    </div>

    <div className="container mx-auto px-6 relative z-10 text-center md:text-left pt-20">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="inline-block px-3 py-1 mb-6 border border-gold/50 rounded-full bg-navy/50 backdrop-blur-sm"
        >
          <span className="text-gold text-xs font-bold uppercase tracking-wider">Mais de 30 anos de atuação</span>
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
          O seu direito mais <br/>
          <span className="text-gold">próximo de ser alcançado</span>
        </h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed"
        >
          A Advocacia Rossi & Klettenberg oferece mais do que uma representação legal, e sim um atendimento qualificado nas áreas do Direito Previdenciário, Família, Trabalho e muito mais.
        </motion.p>
        
        <div className="flex flex-col md:flex-row gap-4">
          <Button onClick={() => window.open("https://wa.me/5517991160304", "_blank")}>
            WhatsApp - advogado on-line
            <ArrowRight size={20} />
          </Button>
          <Button variant="outline" onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})}>
            Nossas Áreas
          </Button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;