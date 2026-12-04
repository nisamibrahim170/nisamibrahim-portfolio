// src/components/Reveal.tsx
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Direction = 'up' | 'down' | 'left' | 'right' | 'fade';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  distance?: number;
  className?: string;
  duration?: number;
}

const OFFSETS: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 28 },
  down: { x: 0, y: -28 },
  left: { x: 28, y: 0 },
  right: { x: -28, y: 0 },
  fade: { x: 0, y: 0 },
};

export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  distance,
  className,
  duration = 0.8,
}: RevealProps) {
  const reduce = useReducedMotion();
  const offset = OFFSETS[direction];
  const x = distance !== undefined ? Math.sign(offset.x) * distance : offset.x;
  const y = distance !== undefined ? Math.sign(offset.y) * distance : offset.y;

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, x, y }}
      whileInView={reduce ? undefined : { opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}