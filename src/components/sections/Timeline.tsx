"use client";

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MapPin } from 'lucide-react';

export function Timeline({ data }: { data: { id: string | number; title: string; date: string; venue: string; desc: string }[] }) {
  return (
    <section id="timeline" className="py-24 bg-dirt relative border-b-8 border-[#3b3b3b]">
      <div className="absolute inset-0 bg-black/50" />
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <SectionHeading>Quest Log</SectionHeading>
        
        <div className="relative mt-16">
          {/* Vertical Line */}
          <motion.div 
            className="absolute left-[28px] md:left-1/2 top-0 w-2 bg-[#5b8731] -translate-x-1/2 border-x border-[#111]"
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {data.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative flex items-center justify-between mb-16 md:mb-24 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Node */}
              <div className="absolute left-[28px] md:left-1/2 w-8 h-8 bg-[#3b3b3b] border-4 border-[#5b8731] -translate-x-1/2 rotate-45 z-10 shadow-[2px_2px_0_#000] clickable" />
              
              {/* Content */}
              <div className="ml-16 md:ml-0 w-full md:w-[45%]">
                <div className="bg-[#2a2a2a] p-6 border-4 border-[#111] shadow-[6px_6px_0_0_#111] relative clickable group hover:border-[#5b8731] transition-colors duration-300">
                  {/* Tooltip arrow pointer */}
                  <div className={`hidden md:block absolute top-6 w-4 h-4 bg-[#2a2a2a] border-t-4 border-r-4 border-[#111] group-hover:border-[#5b8731] transition-colors duration-300 rotate-45 ${index % 2 === 0 ? '-left-2 border-t-0 border-b-4 border-r-0 border-l-4' : '-right-2'}`} />
                  
                  <span className="text-[#5b8731] font-pixel text-sm block mb-2">{item.date}</span>
                  <h3 className="text-2xl font-pixel text-white mb-2">{item.title}</h3>
                  <div className="flex items-center text-gray-400 text-sm mb-4">
                    <MapPin size={16} className="mr-2" /> {item.venue}
                  </div>
                  <p className="text-gray-300">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
