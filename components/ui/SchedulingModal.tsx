import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, XCircle } from 'lucide-react';

interface SchedulingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SchedulingModal: React.FC<SchedulingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        
        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[85vh] relative z-10 overflow-hidden flex flex-col"
        >
          {/* Modal Header */}
          <div className="bg-navy p-4 flex justify-between items-center text-white shrink-0">
            <div className="flex items-center gap-3">
              <Calendar className="text-gold" />
              <div>
                <h3 className="font-serif font-bold text-lg">Agendamento Online</h3>
                <p className="text-xs text-gray-300">Selecione o melhor horário para sua consulta</p>
              </div>
            </div>
            <button onClick={onClose} className="hover:bg-white/10 p-2 rounded-full transition-colors">
              <XCircle />
            </button>
          </div>

          {/* Modal Body - Iframe Container */}
          <div className="flex-grow bg-gray-50 relative">
            <iframe 
              src="https://calendar.app.google/i3zAX4eJgvnFMXJbA" 
              width="100%" 
              height="100%" 
              title="Agendamento Google Calendar"
              className="w-full h-full border-0"
            >
            </iframe>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SchedulingModal;