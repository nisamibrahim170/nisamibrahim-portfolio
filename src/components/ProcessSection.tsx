// src/components/ProcessSection.tsx
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { processSteps } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ProcessSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const inView = useInView(lineRef, { once: true, margin: '-100px' });
  const reduce = useReducedMotion();

  return (
    <section id="process" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-clay">
            How It Works
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight tracking-tight text-ink sm:text-5xl">
            A calm, four-step production process.
          </h2>
        </Reveal>

        <div ref={lineRef} className="relative mt-16">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-stone lg:block">
            <motion.div
              className="h-full origin-left bg-clay"
              initial={{ scaleX: 0 }}
              animate={inView && !reduce ? { scaleX: 1 } : {}}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.1}>
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-stone bg-white font-serif text-lg text-clay">
                    {step.number}
                  </div>
                  <h3 className="mt-6 font-serif text-xl leading-snug text-ink">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-taupe">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}