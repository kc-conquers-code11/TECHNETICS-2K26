'use client'
import { useState, useEffect } from 'react';
import { motion, useTransform, useScroll } from 'framer-motion';
import { PixelButton } from '@/components/ui/PixelButton';

export function Hero() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const [blocks, setBlocks] = useState<{ x: number, duration: number, delay: number, opacity: number }[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBlocks(
        Array.from({ length: 10 }).map(() => ({
          x: Math.random() * 100,
          duration: 10 + Math.random() * 15,
          delay: Math.random() * 5,
          opacity: 0.3 + Math.random() * 0.5
        }))
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dirt border-b-8 border-[#3b3b3b]">
      <div className="absolute inset-0 bg-black/40 z-0" /> {/* Fog Overlay */}
      
      {/* Floating Background Blocks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {blocks.map((block, i) => (
          <motion.div
            key={i}
            className="absolute w-16 h-16 bg-[#5b8731] border-4 border-[#3b3b3b] shadow-[inset_2px_2px_0_rgba(255,255,255,0.2)]"
            initial={{ 
              y: "110vh", 
              x: `${block.x}vw`,
              rotate: 0 
            }}
            animate={{ 
              y: "-10vh",
              rotate: 360
            }}
            transition={{ 
              duration: block.duration, 
              repeat: Infinity, 
              ease: "linear",
              delay: block.delay
            }}
            style={{ opacity: block.opacity }}
          />
        ))}
      </div>

      <motion.div 
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative z-10 text-center px-4"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
        >
          <h1 className="text-5xl md:text-8xl font-pixel text-white mb-6 drop-shadow-[6px_6px_0_rgba(0,0,0,1)] tracking-widest">
            CODE <br className="md:hidden"/> CONQUEST <br/> 2026
          </h1>
          <p className="text-xl md:text-3xl text-gray-300 font-pixel mb-10 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
            Code Fast. Fix Smart. Deploy Bold.
          </p>
          <PixelButton onClick={() => document.getElementById('events')?.scrollIntoView()} className="text-xl px-10 py-5">
            Enter Server
          </PixelButton>
        </motion.div>
      </motion.div>

      {/* Decorative Grass Bottom */}
      <div className="absolute bottom-0 w-full h-8 bg-[#5b8731] border-t-4 border-[#3b3b3b] z-10 shadow-[inset_0_4px_0_rgba(255,255,255,0.2)]" />
    </section>
  );
}
