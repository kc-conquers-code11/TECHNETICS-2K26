"use client";

import { useState } from 'react';
import { HelpCircle, Mail, Github, Twitter, Flame } from 'lucide-react';
import { PixelButton } from '@/components/ui/PixelButton';
import { supabase } from '@/lib/supabase';

const FAQ_DATA = [
  { q: "Do I need to own Minecraft to participate?", a: "No! The event is purely coding and tech-focused, simply themed around the game we all love." },
  { q: "What is the team size limit?", a: "You can form a party of 2 to 4 members. Solo players will be placed in a matchmaking pool." },
  { q: "Is there an entry fee?", a: "No, entry is completely free. Just bring your pickaxe (keyboard) and your skills." }
];

export function Footer() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const { error } = await supabase
        .from('messages')
        .insert([{ 
          player_name: formData.name, 
          email: formData.email, 
          content: formData.message 
        }]);

      if (error) {
        setStatus('Error: ' + error.message);
      } else {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      }
    } catch {
      setStatus('Failed to send.');
    }
  };

  return (
    <footer id="help" className="bg-bedrock pt-24 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 mb-16">
          
          {/* FAQ */}
          <div>
            <h3 className="font-pixel text-2xl text-white mb-8 flex items-center"><HelpCircle className="mr-4 text-[#5b8731]"/> FAQ</h3>
            <div className="space-y-6">
              {FAQ_DATA.map((faq, i) => (
                <div key={i} className="bg-[#2a2a2a] border-2 border-[#444] p-4 clickable hover:border-[#5b8731] transition-colors duration-300">
                  <h4 className="font-pixel text-sm text-[#5b8731] mb-2">{faq.q}</h4>
                  <p className="text-gray-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="font-pixel text-2xl text-white mb-8 flex items-center"><Mail className="mr-4 text-[#5b8731]"/> Contact Admins</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input 
                type="text" 
                placeholder="Player Name" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-[#111] border-4 border-[#3b3b3b] p-4 text-white font-body focus:outline-none focus:border-[#5b8731] transition-colors clickable"
              />
              <input 
                type="email" 
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-[#111] border-4 border-[#3b3b3b] p-4 text-white font-body focus:outline-none focus:border-[#5b8731] transition-colors clickable"
              />
              <textarea 
                placeholder="Message..." 
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-[#111] border-4 border-[#3b3b3b] p-4 text-white font-body focus:outline-none focus:border-[#5b8731] transition-colors resize-none clickable"
              ></textarea>
              <PixelButton type="submit" className="w-full">
                {status || 'Send Message'}
              </PixelButton>
            </form>
          </div>

        </div>

        <div className="border-t-4 border-[#3b3b3b] pt-8 mt-12 flex flex-col md:flex-row items-center justify-between">
          <div className="font-pixel text-xl text-white drop-shadow-[2px_2px_0_#000] mb-4 md:mb-0">
            <span className="text-[#5b8731]">CODE</span>CRAFT <span className="text-sm text-gray-500 ml-2">© 2026</span>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors clickable"><Github size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-[#1DA1F2] transition-colors clickable"><Twitter size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors clickable"><Mail size={24} /></a>
          </div>
        </div>
      </div>
      
      {/* Animated Torches (Decorative) */}
      <div className="absolute top-10 left-10 text-yellow-500 animate-pulse hidden lg:block"><Flame size={32} /></div>
      <div className="absolute top-10 right-10 text-yellow-500 animate-pulse hidden lg:block"><Flame size={32} /></div>
    </footer>
  );
}
