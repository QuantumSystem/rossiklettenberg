import React from 'react';
import { Scale } from 'lucide-react';

interface LogoProps {
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ light = false }) => (
  <div className="flex flex-col items-start">
    <div className="flex items-center gap-2">
      <Scale className={`w-8 h-8 text-gold`} />
      <div className="flex flex-col">
        <h1 className={`font-serif font-bold text-lg leading-none ${light ? 'text-white' : 'text-navy'}`}>
          Rossi & Klettenberg
        </h1>
        <span className={`text-[10px] uppercase tracking-[0.2em] ${light ? 'text-gray-400' : 'text-gray-500'}`}>
          Advogados
        </span>
      </div>
      <div className="ml-2 border-l border-gold pl-2 flex flex-col justify-center">
        <span className="text-gold font-bold font-serif text-xl leading-none">30</span>
        <span className="text-gold text-[8px] uppercase tracking-wider leading-none">Anos</span>
      </div>
    </div>
  </div>
);

export default Logo;