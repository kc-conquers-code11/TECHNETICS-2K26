'use client'
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { PixelButton } from "@/components/ui/PixelButton";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Timeline", href: "#timeline" },
  { name: "Events", href: "#events" },
  { name: "Rules", href: "#rules" },
  { name: "Help", href: "#help" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-[#3b3b3b] border-b-4 border-[#111111] shadow-[0_4px_0_0_rgba(0,0,0,0.5)] py-2" 
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0 font-pixel text-[#5b8731] text-xl drop-shadow-[2px_2px_0_#000] cursor-pointer clickable" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <span className="text-white">CODE</span>CRAFT
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-8">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white font-pixel text-xs uppercase transition-colors hover:scale-110 transform inline-block clickable"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 bg-[#7d7d7d] border-2 border-white/20 hover:bg-[#8d8d8d] shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-colors clickable"
                title={isMuted ? "Unmute sound" : "Mute sound"}
              >
                {isMuted ? <VolumeX size={20} className="text-white" /> : <Volume2 size={20} className="text-white" />}
              </button>
              <PixelButton onClick={() => scrollToSection('#events')}>
                Play Now
              </PixelButton>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 bg-[#7d7d7d] border-2 border-white/20 shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-white clickable"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[72px] left-0 right-0 z-40 bg-[#3b3b3b] border-b-4 border-[#111111] shadow-[0_4px_0_0_rgba(0,0,0,0.5)] md:hidden overflow-hidden"
          >
            <div className="flex flex-col items-center gap-4 p-6">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="font-pixel text-sm text-gray-300 hover:text-white transition-colors py-3 w-full text-center clickable"
                >
                  {link.name}
                </button>
              ))}
              <div className="flex items-center space-x-4 w-full justify-center pt-4 border-t-2 border-[#111]">
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-3 bg-[#7d7d7d] border-2 border-white/20 hover:bg-[#8d8d8d] shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-colors clickable flex items-center justify-center text-white"
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <PixelButton onClick={() => scrollToSection('#events')} className="flex-1 max-w-[200px]">
                  Play Now
                </PixelButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
