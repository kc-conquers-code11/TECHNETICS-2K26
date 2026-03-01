"use client";

import { motion } from 'framer-motion';

export const PixelButton = ({ children, onClick, className = "", type = "button" }: { children: React.ReactNode, onClick?: React.MouseEventHandler<HTMLButtonElement>, className?: string, type?: "button" | "submit" | "reset" }) => {
  return (
    <motion.button
      type={type}
      whileTap={{ y: 4, boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)" }}
      className={`
        relative inline-flex items-center justify-center px-6 py-3 
        bg-[#5b8731] hover:bg-[#6b9f3a] text-white font-pixel text-sm uppercase
        border-4 border-[#3b3b3b] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
        transition-colors duration-200 cursor-none clickable ${className}
      `}
      onClick={onClick}
    >
      <div className="absolute inset-0 border-2 border-t-white/30 border-l-white/30 border-b-black/30 border-r-black/30 pointer-events-none" />
      {children}
    </motion.button>
  );
};
