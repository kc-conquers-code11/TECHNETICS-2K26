"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface ClickEffect {
  id: number;
  x: number;
  y: number;
  particles: string[];
}

const BLOCK_PARTICLES = [
  "/imgs/blocks/dirt.png",
  "/imgs/blocks/stone.png",
  "/imgs/blocks/cobblestone.png",
  "/imgs/blocks/coal-ore.png",
  "/imgs/blocks/iron-ore.png",
];

const playBreakSound = () => {
  try {
    const audio = new Audio("/vfx/stone_breaking.wav");
    audio.volume = 0.5;
    audio.play().catch(e => console.error("Audio block playback failed:", e));
  } catch {}
};

export default function MinecraftCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [clicking, setClicking] = useState(false);
  const [effects, setEffects] = useState<ClickEffect[]>([]);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const checkInteractive = useCallback((target: EventTarget | null) => {
    if (!target || !(target instanceof HTMLElement)) return false;
    const el = target.closest("a, button, [role='button'], .button, .panel, .achievement-panel, .card-flip, input, textarea, select, .clickable");
    return !!el;
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      setHovering(checkInteractive(e.target));
    };

    const down = (e: MouseEvent) => {
      setClicking(true);
      const id = Date.now();
      const isInteractive = checkInteractive(e.target);

      const particles = Array.from({ length: isInteractive ? 6 : 3 }, () =>
        BLOCK_PARTICLES[Math.floor(Math.random() * BLOCK_PARTICLES.length)]
      );

      setEffects((prev) => [...prev, { id, x: e.clientX, y: e.clientY, particles }]);
      setTimeout(() => setEffects((prev) => prev.filter((ef) => ef.id !== id)), 700);

      if (isInteractive) {
        playBreakSound();
      }
    };

    const up = () => setClicking(false);
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    document.body.style.cursor = "none";

    const style = document.createElement("style");
    style.textContent = "a,button,[role='button'],input,textarea,select,.button,.panel,.achievement-panel,.card-flip,.clickable{cursor:none!important;}";
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
      document.body.style.cursor = "auto";
      document.head.removeChild(style);
    };
  }, [checkInteractive]);

  if (typeof window !== "undefined" && "ontouchstart" in window) return null;

  return (
    <>
      {/* Pickaxe cursor */}
      {visible && (
        <motion.div
          className="fixed pointer-events-none z-[9999]"
          style={{
            left: pos.x - 12,
            top: pos.y - 4,
          }}
          animate={{
            rotate: clicking ? -45 : hovering ? -30 : -20,
            scale: clicking ? 0.8 : hovering ? 1.15 : 1,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >

          <Image src="/imgs/items/diamond-pickaxe.png" alt="" 
          width={32} height={32} 
          className="w-8 h-8 drop-shadow-lg"
          style={{ imageRendering: "pixelated" }} />
        </motion.div>
      )}

      {/* Block breaking particles */}
      <AnimatePresence>
        {effects.map((ef) => (
          <div key={ef.id} className="fixed pointer-events-none z-[9998]" style={{ left: ef.x, top: ef.y }}>
            {ef.particles.map((p, i) => {
              const angle = (i / ef.particles.length) * Math.PI * 2;
              const dist = 25 + Math.random() * 30;
              return (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: -6,
                    top: -6,
                    width: 12,
                    height: 12,
                    backgroundImage: `url(${p})`,
                    backgroundSize: "cover",
                    imageRendering: "pixelated",
                  }}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist + 20,
                    scale: 0,
                    opacity: 0,
                    rotate: Math.random() * 360,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </>
  );
}
