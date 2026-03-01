'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronUp, ChevronDown, ShieldAlert } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Rules({ data }: { data: { id: string | number; title: string; content: string }[] }) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="rules" className="py-24 bg-stone relative border-b-8 border-[#3b3b3b]">
       <div className="absolute inset-0 bg-black/40" />
       
       <div className="max-w-5xl mx-auto px-4 relative z-10">
         <SectionHeading>Server Rules</SectionHeading>

         <div className="mt-16 bg-[#c6c6c6] border-[6px] border-[#ffffff] border-r-[#555555] border-b-[#555555] shadow-[8px_8px_0_0_rgba(0,0,0,0.8)] p-4 md:p-8 text-[#111111]">
            <div className="border-[4px] border-[#555555] p-1 bg-[#8b8b8b]">
              <div className="bg-[#c6c6c6] p-4 h-full border-[4px] border-[#ffffff] border-r-[#555555] border-b-[#555555]">
                
                {/* Header inside the container */}
                <div className="flex items-center justify-center mb-8 pb-4">
                  <ShieldAlert className="mr-3 text-[#555555]" size={36} />
                  <h3 className="font-pixel text-xl sm:text-2xl text-[#333333] drop-shadow-[1px_1px_0_#ffffff]">Read Carefully</h3>
                </div>

                <div className="space-y-6">
                  {data.map((rule, idx) => {
                    const isOpen = expandedIndex === idx;

                    return (
                      <div key={rule.id} className="bg-[#a8a8a8] border-[4px] border-[#ffffff] border-r-[#555555] border-b-[#555555]">
                        <button 
                          className="w-full flex items-center justify-between font-pixel text-xs sm:text-sm md:text-base p-4 text-left hover:bg-[#b0b0b0] transition-colors clickable group"
                          onClick={() => setExpandedIndex(isOpen ? null : idx)}
                        >
                          <div className="flex items-center w-[90%]">
                            <span className="bg-[#5b8731] text-white px-2 py-1 mr-4 border-2 border-[#111] shadow-[2px_2px_0_#111]">
                              {idx + 1}
                            </span>
                            <span className="text-[#111] leading-relaxed drop-shadow-[1px_1px_0_rgba(255,255,255,0.7)] group-hover:text-[#5b8731] transition-colors">{rule.title}</span>
                          </div>
                          <div className="min-w-[32px] flex justify-end">
                            {isOpen ? <ChevronUp size={24} className="text-[#333]" /> : <ChevronDown size={24} className="text-[#333]" />}
                          </div>
                        </button>
                        
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden bg-[#111111] text-[#e0e0e0]"
                            >
                              <div className="flex flex-col sm:flex-row gap-4 p-6 border-t-[4px] border-[#555555]">
                                {/* Using real image/icons or fallback if missing */}
                                <div className="hidden sm:flex shrink-0 items-start justify-center p-2 bg-[#333333] border-[4px] border-[#555] shadow-[inset_4px_4px_0_rgba(0,0,0,0.5)] w-16 h-16">
                                    <BookOpen className="w-8 h-8 text-[#5b8731]" />
                                </div>
                                <p className="text-base sm:text-lg font-body leading-relaxed flex-1">
                                  {rule.content}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>

              </div>
            </div>
         </div>
       </div>
    </section>
  );
}
