import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionTitle from './ui/SectionTitle';
import { SERVICES } from '../constants';

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const Services: React.FC = () => (
  <section id="services" className="py-20 bg-bg-light">
    <div className="container mx-auto px-6">
      <SectionTitle 
        subtitle="O Que Fazemos" 
        title="Áreas de Atuação" 
        centered 
      />
      
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {SERVICES.map((service) => (
          <motion.div 
            key={service.id}
            variants={fadeInUp}
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-b-4 border-transparent hover:border-gold group cursor-default flex flex-col"
          >
            <motion.div 
              className="bg-navy/5 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-300 shrink-0"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-navy group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
            </motion.div>
            <h3 className="text-xl font-bold text-navy mb-2 font-serif group-hover:text-gold transition-colors">
              {service.title}
            </h3>
            <h4 className="text-sm font-bold text-gold mb-4 uppercase tracking-wider">
              {service.subtitle}
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
              {service.desc}
            </p>
            <a href="#contact" className="text-navy font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all mt-auto">
              SAIBA MAIS <ArrowRight size={16} className="text-gold" />
            </a>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Services;