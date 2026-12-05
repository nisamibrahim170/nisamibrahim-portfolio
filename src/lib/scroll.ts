// src/lib/scroll.ts
import { getLenis } from './lenis';

export function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;

  const lenis = getLenis();

  if (lenis) {
    lenis.scrollTo(el, {
      offset: -80, // clears the sticky navbar
      duration: 1.4, // slightly longer than the wheel duration → feels intentional
    });
    return;
  }

  // Fallback when Lenis is disabled (reduced motion)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}