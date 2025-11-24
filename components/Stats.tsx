import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from './ui/AnimatedCounter';

const Stats: React.FC = () => (
  <motion.section 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8 }}
    className="bg-gold py-12 relative z-20 -mt-10 shadow-2xl mx-4 md:mx-12 rounded-lg"
  >
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-navy/20">
        {[
          { number: 30, suffix: "+", text: "Anos de Atuação" },
          { number: 5000, suffix: "+", text: "Processos e Consultorias" },
          { number: 8, suffix: "", text: "Áreas de Especialidade" }
        ].map((stat, idx) => (
          <div key={idx} className="pt-4 md:pt-0">
            <div className="text-4xl md:text-5xl font-serif font-bold text-navy mb-2 flex justify-center items-center">
               <AnimatedCounter value={stat.number} />{stat.suffix}
            </div>
            <p className="text-navy font-medium uppercase tracking-wide text-sm">{stat.text}</p>
          </div>
        ))}
      </div>
    </div>
  </motion.section>
);

export default Stats;