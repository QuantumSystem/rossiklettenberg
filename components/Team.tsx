import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Linkedin, Mail } from 'lucide-react';
import SectionTitle from './ui/SectionTitle';
import Button from './ui/Button';
import { TEAM } from '../constants';
import { TeamMember } from '../types';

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

const Team: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section id="team" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <SectionTitle 
          subtitle="Nosso Time" 
          title="Profissionais Experientes" 
          centered 
        />

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {TEAM.map((member) => (
            <motion.div 
              key={member.id}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
              onClick={() => setSelectedMember(member)}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 w-full p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-serif font-bold mb-1">{member.name}</h3>
                <p className="text-gold font-medium text-sm mb-2">{member.role}</p>
                <motion.div 
                  className="opacity-0 group-hover:opacity-100 flex items-center gap-2 text-xs uppercase tracking-wider"
                  transition={{ duration: 0.3 }}
                >
                  Ver Perfil <ArrowRight size={14} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" 
            onClick={() => setSelectedMember(null)}
          >
            <motion.div 
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <div className="md:w-2/5 h-64 md:h-auto">
                <img src={selectedMember.img} alt={selectedMember.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-8 md:w-3/5 relative">
                <button 
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
                <h3 className="text-3xl font-serif font-bold text-navy mb-1">{selectedMember.name}</h3>
                <p className="text-gold font-bold mb-4">{selectedMember.role}</p>
                <p className="text-gray-500 text-sm mb-6 font-mono bg-gray-100 inline-block px-2 py-1 rounded">{selectedMember.oab}</p>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {selectedMember.bio}
                </p>
                
                <div className="flex gap-4">
                  <motion.a whileHover={{ scale: 1.2, color: '#c8a25e' }} href="#" className="text-navy transition-colors"><Linkedin /></motion.a>
                  <motion.a whileHover={{ scale: 1.2, color: '#c8a25e' }} href={`mailto:${selectedMember.name.includes("Ana") ? "anaregina@aasp.org.br" : "arnokj@aasp.org.br"}`} className="text-navy transition-colors"><Mail /></motion.a>
                </div>
                
                <Button className="mt-8 w-full" onClick={() => window.open("https://wa.me/5517991160304", "_blank")}>
                  Agendar com {selectedMember.name.split(' ')[1]}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Team;