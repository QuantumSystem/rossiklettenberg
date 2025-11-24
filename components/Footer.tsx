import React from 'react';
import { Phone, Mail } from 'lucide-react';
import Logo from './ui/Logo';

const Footer: React.FC = () => (
  <footer className="bg-[#050d1a] text-white pt-20 pb-10 border-t border-white/5">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-6">
           <Logo light={true} />
          <p className="text-gray-400 text-sm leading-relaxed">
            A Advocacia Rossi & Klettenberg oferece representação legal e atendimento qualificado há mais de 30 anos.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-gold font-bold text-sm uppercase tracking-wider mb-6">Navegação</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#home" className="hover:text-white transition-colors">Início</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">Quem Somos</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Áreas de Atuação</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Agendamento</a></li>
          </ul>
        </div>

        {/* Áreas */}
        <div>
          <h4 className="text-gold font-bold text-sm uppercase tracking-wider mb-6">Especialidades</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li>Direito Previdenciário</li>
            <li>Direito Médico</li>
            <li>Direito Civil</li>
            <li>Direito do Trabalho</li>
          </ul>
        </div>

         {/* Contato Rápido */}
         <div>
          <h4 className="text-gold font-bold text-sm uppercase tracking-wider mb-6">Contatos</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-center gap-2"><Phone size={16} /> (17) 99116-0304</li>
            <li className="flex items-center gap-2"><Phone size={16} /> (17) 98212-6667</li>
            <li className="flex items-center gap-2"><Mail size={16} /> anaregina@aasp.org.br</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Rossi & Klettenberg Advogados. Todos os direitos reservados.</p>
        <p>São José do Rio Preto - SP | Jales - SP</p>
      </div>
    </div>
  </footer>
);

export default Footer;