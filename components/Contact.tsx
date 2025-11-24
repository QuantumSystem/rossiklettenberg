import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Linkedin, ShieldCheck, CheckCircle } from 'lucide-react';
import Button from './ui/Button';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Simulate API call
    setTimeout(() => {
        setIsSubmitted(false);
        setFormState({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row gap-12 bg-bg-light rounded-2xl overflow-hidden shadow-2xl"
        >
          
          {/* Info Side */}
          <div className="lg:w-2/5 bg-navy p-10 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-6">Informações de Contato</h3>
              <p className="text-gray-300 mb-10 leading-relaxed">
                Entre em contato e agende sua consulta. Estamos prontos para atendê-lo em nossos escritórios ou on-line.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <motion.div whileHover={{ scale: 1.2, rotate: 15 }} className="text-gold">
                     <MapPin className="shrink-0" />
                  </motion.div>
                  <div>
                    <p className="font-bold text-gold text-sm uppercase">Escritório 1</p>
                    <p className="text-sm">Rua Dr. Antonio dos Santos Galante, 405<br/>São José do Rio Preto, SP - CEP 15090-300</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <motion.div whileHover={{ scale: 1.2, rotate: 15 }} className="text-gold">
                     <MapPin className="shrink-0" />
                  </motion.div>
                  <div>
                    <p className="font-bold text-gold text-sm uppercase">Escritório 2</p>
                    <p className="text-sm">Rua França, 2610, Jd Europa<br/>Jales/SP, CEP 15703-192</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <motion.div whileHover={{ scale: 1.2, rotate: 15 }} className="text-gold">
                    <Phone className="shrink-0" />
                  </motion.div>
                  <div>
                    <p className="font-bold text-gold text-sm uppercase">Telefones / WhatsApp</p>
                    <p>(17) 99116-0304 / (17) 98212-6667</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <motion.div whileHover={{ scale: 1.2, rotate: 15 }} className="text-gold">
                    <Mail className="shrink-0" />
                  </motion.div>
                  <div className="break-all">
                    <p className="font-bold text-gold text-sm uppercase">E-mails</p>
                    <p className="text-sm">anaregina@aasp.org.br</p>
                    <p className="text-sm">arnokj@aasp.org.br</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-white/10">
               <div className="flex gap-4">
                 <motion.a whileHover={{ scale: 1.2, color: '#c8a25e' }} href="#" className="transition-colors"><Instagram /></motion.a>
                 <motion.a whileHover={{ scale: 1.2, color: '#c8a25e' }} href="#" className="transition-colors"><Linkedin /></motion.a>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-10">
            <div className="mb-8">
              <h3 className="text-2xl font-serif font-bold text-navy mb-2">Envie sua Mensagem</h3>
              <p className="text-gray-600 text-sm">Retornaremos em até 24 horas úteis.</p>
            </div>

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 rounded-lg p-8 text-center h-full flex flex-col justify-center items-center"
              >
                <motion.div 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1, rotate: 360 }} 
                  transition={{ type: "spring" }}
                >
                   <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                </motion.div>
                <h4 className="text-xl font-bold text-green-800 mb-2">Mensagem Enviada!</h4>
                <p className="text-green-700">Nossa equipe entrará em contato em breve.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-navy uppercase tracking-wider">Nome Completo</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white border-b-2 border-gray-200 p-3 focus:outline-none focus:border-gold transition-colors"
                      placeholder="Ex: João da Silva"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-navy uppercase tracking-wider">Telefone</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full bg-white border-b-2 border-gray-200 p-3 focus:outline-none focus:border-gold transition-colors"
                      placeholder="(17) 99999-9999"
                      value={formState.phone}
                      onChange={(e) => setFormState({...formState, phone: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">E-mail</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-white border-b-2 border-gray-200 p-3 focus:outline-none focus:border-gold transition-colors"
                    placeholder="seu@email.com"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">Como podemos ajudar?</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full bg-white border-b-2 border-gray-200 p-3 focus:outline-none focus:border-gold transition-colors resize-none"
                    placeholder="Descreva brevemente seu caso..."
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  />
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4">
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <ShieldCheck size={16} />
                    <span>Seus dados estão 100% seguros e protegidos.</span>
                  </div>
                  <Button type="submit" className="w-full md:w-auto">Enviar</Button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;