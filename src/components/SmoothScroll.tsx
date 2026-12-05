// src/components/SmoothScroll.tsx
import { useEffect } from 'react';
import Lenis from 'lenis';
import { setLenis } from '../lib/lenis';

export default function SmoothScroll() {
  useEffect(() => {
    // Honour accessibility preference — no smoothing for users who asked for less motion
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.15, // how long a scroll "settles" — this is the knob to tune
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // exponential ease-out
      smoothWheel: true, // smooth mouse wheel
      wheelMultiplier: 1, // wheel speed × 1
      touchMultiplier: 2, // touch speed × 2 (mobile feels better a bit faster)
    });

    setLenis(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}