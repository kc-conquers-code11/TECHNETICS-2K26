"use client";
import { motion } from 'framer-motion';

export const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <motion.h2 
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-4xl md:text-5xl font-pixel text-white mb-12 text-center drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]"
  >
    {children}
  </motion.h2>
);
