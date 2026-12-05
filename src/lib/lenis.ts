// src/lib/lenis.ts
import type Lenis from 'lenis';

let instance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return instance;
}

export function setLenis(lenis: Lenis | null): void {
  instance = lenis;
}

export function stopScroll(): void {
  instance?.stop();
}

export function startScroll(): void {
  instance?.start();
}