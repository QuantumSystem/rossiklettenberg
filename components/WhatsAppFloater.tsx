import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WhatsAppFloater: React.FC = () => (
  <motion.a 
    href="https://wa.me/5517991160304?text=Olá, vi o site e gostaria de agendar uma consultoria."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 group"
    aria-label="Falar no WhatsApp"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
  >
    <motion.div 
      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute inset-0 bg-green-500 rounded-full"
    ></motion.div>
    <div className="relative bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20bd5a] transition-colors flex items-center justify-center">
      <MessageCircle size={32} fill="white" className="text-white" />
    </div>
    <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-navy px-4 py-2 rounded shadow-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
      (17) 99116-0304
    </div>
  </motion.a>
);

export default WhatsAppFloater;