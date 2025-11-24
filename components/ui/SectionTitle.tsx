import React from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

interface SectionTitleProps {
  title: string;
  subtitle: string;
  centered?: boolean;
  light?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, centered = false, light = false }) => (
  <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInUp}
    className={`mb-12 ${centered ? 'text-center' : 'text-left'} max-w-4xl mx-auto`}
  >
    <h3 className={`text-sm uppercase tracking-widest font-bold mb-2 text-gold`}>
      {subtitle}
    </h3>
    <h2 className={`text-3xl md:text-4xl font-serif font-bold ${light ? 'text-white' : 'text-navy'}`}>
      {title}
    </h2>
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 80 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`h-1 mt-4 bg-gold ${centered ? 'mx-auto' : ''}`}
    ></motion.div>
  </motion.div>
);

export default SectionTitle;