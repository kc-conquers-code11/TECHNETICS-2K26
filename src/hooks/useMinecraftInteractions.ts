"use client";

import { useState, useEffect, useRef } from 'react';

// --- SOUND SYNTHESIS (Web Audio API) ---
const playBreakSound = () => {
  try {
    const AudioContext = (window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext) as typeof window.AudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    // Retro block breaking "crunch"
    osc.type = 'square';
    osc.frequency.setValueAtTime(120, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.15);
    
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {
    console.error("Audio synthesis failed", e);
  }
};

export function useMinecraftInteractions() {
  const [particles, setParticles] = useState<{ id: number, x: number, y: number, vx: number, vy: number, color: string }[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Background Music Logic
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/10/25/audio_145d8b8e8f.mp3?filename=ambient-piano-loop-85bpm-122961.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.2;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        audioRef.current?.pause();
      } else if (!isMuted) {
        audioRef.current?.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      audioRef.current?.pause();
    };
  }, [isMuted]);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play blocked by browser", e));
    }
  }, [isMuted]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      const isInteractable = target.closest('.clickable') || target.closest('button') || target.closest('a');
      setIsHovering(!!isInteractable);
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true);
      
      const target = (e.target as HTMLElement).closest('.clickable, button, a') as HTMLElement;
      
      // ONLY apply break effects if clicking on a valid interactive element
      if (target) {
        playBreakSound();
        
        // Add Local Shake to the element
        target.classList.add('animate-block-shake');
        setTimeout(() => target.classList.remove('animate-block-shake'), 200);

        // Spawn Particles at click position
        const particleColors = ['#866043', '#7d7d7d', '#5b8731', '#3b3b3b'];
        const newParticles = Array.from({ length: 8 }).map((_, i) => ({
          id: Date.now() + i,
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 150,
          vy: (Math.random() - 1) * 150, // Bias upwards
          color: particleColors[Math.floor(Math.random() * particleColors.length)]
        }));
        setParticles(prev => [...prev, ...newParticles]);
        
        // Cleanup particles
        setTimeout(() => {
          setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
        }, 600);
      }
    };

    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return {
    mousePos,
    isHovering,
    isClicking,
    particles,
    isMuted,
    setIsMuted
  };
}
