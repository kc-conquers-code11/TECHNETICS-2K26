"use client";

import { motion } from 'framer-motion';
import { Gamepad2, Pickaxe, Trophy } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function About() {
  return (
    <section id="about" className="py-24 bg-stone relative border-b-8 border-[#3b3b3b]">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <SectionHeading>About The Event</SectionHeading>
        
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {[
            { icon: <Gamepad2 size={40}/>, title: "The Ultimate Game", desc: "A 3-day hackathon disguised as your favorite sandbox game. Build, survive, and conquer." },
            { icon: <Pickaxe size={40}/>, title: "Mine Knowledge", desc: "Extract valuable insights from expert workshops, hidden easter eggs, and mentor sessions." },
            { icon: <Trophy size={40}/>, title: "Epic Loot", desc: "Over 500,000 XP (Prize Pool) up for grabs. Only the strongest developers will survive the night." }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.2 }}
              className="bg-[#2a2a2a] p-8 border-4 border-[#111] shadow-[8px_8px_0_0_#111] hover:-translate-y-2 transition-transform clickable"
            >
              <div className="text-[#5b8731] mb-6 drop-shadow-[2px_2px_0_#000]">{item.icon}</div>
              <h3 className="text-xl font-pixel text-white mb-4">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
