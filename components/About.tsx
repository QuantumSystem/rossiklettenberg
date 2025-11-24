import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import SectionTitle from './ui/SectionTitle';
import Button from './ui/Button';

const About: React.FC = () => (
  <section id="about" className="py-20 md:py-32 bg-white">
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 relative"
        >
          <div className="relative z-10 rounded overflow-hidden shadow-2xl">
            <motion.img 
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.5 }}
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800" 
              alt="Escritório Rossi & Klettenberg" 
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold z-0 hidden md:block" />
          <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-navy z-0 hidden md:block" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2"
        >
          <SectionTitle 
            subtitle="Quem Somos" 
            title="Excelência e Tradição" 
          />
          <p className="text-gray-600 leading-relaxed mb-6 text-lg font-medium">
            A Advocacia Rossi & Klettenberg oferece mais do que uma representação legal e sim um atendimento qualificado.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            Somos formados por profissionais experientes nas áreas do Direito Previdenciário, Família e Sucessões, Direito do Trabalho, Direito Médico, Direito Tributário, Direito Imobiliário, Mediação e Arbitragem, com mais de 30 anos de atuação.
          </p>
          
          <ul className="space-y-4 mb-8">
            {[
              "Atuação Preventiva e Contenciosa",
              "Atendimento Qualificado e Personalizado",
              "Equipe Multidisciplinar"
            ].map((item, idx) => (
              <motion.li 
                key={idx} 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex items-center gap-3 text-navy font-medium"
              >
                <CheckCircle className="text-gold w-5 h-5" />
                {item}
              </motion.li>
            ))}
          </ul>

          <Button onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}>
            Entre em contato
          </Button>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;