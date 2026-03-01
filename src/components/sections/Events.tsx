"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, MapPin, Calendar, Trophy } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PixelButton } from '@/components/ui/PixelButton';
import { supabase } from '@/lib/supabase';

type EventData = { id: string | number; name: string; venue: string; time: string; prize: string; desc: string };

function EventCard({ event, onEnroll }: { event: EventData, onEnroll: (name: string) => void }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div 
      className="perspective-1000 h-[400px] cursor-none clickable group"
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
      >
        {/* FRONT */}
        <div className="absolute inset-0 backface-hidden bg-dirt border-4 border-[#111] shadow-[8px_8px_0_0_rgba(0,0,0,0.5)] p-6 flex flex-col items-center justify-center text-center group-hover:border-[#5b8731] transition-colors">
          <div className="w-24 h-24 bg-[#3b3b3b] border-4 border-[#111] mb-6 flex items-center justify-center shadow-[inset_4px_4px_0_rgba(0,0,0,0.5)]">
            <Flame size={48} className="text-[#5b8731]" />
          </div>
          <h3 className="text-2xl font-pixel text-white mb-4 drop-shadow-[2px_2px_0_#000]">{event.name}</h3>
          <p className="font-pixel text-sm text-gray-300 animate-pulse mt-8">Click to Inspect</p>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#2a2a2a] border-4 border-[#5b8731] shadow-[8px_8px_0_0_rgba(0,0,0,0.5)] p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-pixel text-[#5b8731] mb-4 border-b-2 border-[#3b3b3b] pb-2">{event.name}</h3>
            <p className="text-gray-300 text-lg mb-4 leading-relaxed">{event.desc}</p>
            <div className="space-y-2 font-pixel text-xs text-gray-400">
              <p className="flex items-center"><MapPin size={14} className="mr-2"/> {event.venue}</p>
              <p className="flex items-center"><Calendar size={14} className="mr-2"/> {event.time}</p>
              <p className="flex items-center text-yellow-500"><Trophy size={14} className="mr-2"/> {event.prize}</p>
            </div>
          </div>
          <PixelButton className="w-full mt-4" onClick={(e: React.MouseEvent) => { 
            e.stopPropagation(); 
            onEnroll(event.name);
          }}>
            Enroll Now
          </PixelButton>
        </div>
      </motion.div>
    </div>
  );
}

export function Events({ data }: { data: EventData[] }) {
  const handleEnroll = async (eventName: string) => {
    // Basic implementation for enrolling (assumes anon or basic email capture)
    // Could prompt for email first, but we'll insert a standard record for now.
    const email = prompt("Enter your email to enroll in " + eventName);
    if (!email) return;

    try {
      const { error } = await supabase
        .from('enrollments')
        .insert([{ event_name: eventName, email: email }]);
      
      if (error) {
        alert("Failed to enroll: " + error.message);
      } else {
        alert(`Successfully enrolled ${email} in ${eventName}!`);
      }
    } catch (err: unknown) {
      if (err instanceof Error) alert("Error: " + err.message);
    }
  };

  return (
    <section id="events" className="py-24 bg-stone relative border-b-8 border-[#3b3b3b]">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <SectionHeading>Mini Games</SectionHeading>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {data.map((event) => (
            <EventCard key={event.id} event={event} onEnroll={handleEnroll} />
          ))}
        </div>
      </div>
    </section>
  );
}
