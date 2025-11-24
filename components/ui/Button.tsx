import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'white';
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick, 
  type = "button" 
}) => {
  const baseStyle = "px-8 py-4 rounded transition-all duration-300 font-bold text-sm uppercase tracking-wide flex items-center justify-center gap-2 shadow-lg";
  
  const variants = {
    primary: `bg-gold text-white hover:bg-gold-hover`,
    outline: `border-2 border-gold text-gold hover:bg-gold hover:text-white`,
    white: `bg-white text-navy hover:bg-gray-100`
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      type={type}
      onClick={onClick} 
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;