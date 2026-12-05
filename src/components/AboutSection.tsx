// src/components/AboutSection.tsx
import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Reveal from './Reveal';

const METRICS = [
  { value: 20, suffix: 'K+', label: 'Instagram Community' },
  { value: 4, suffix: '+', label: 'Years Behind the Lens' },
  { value: 17, suffix: '', label: 'Years Young' },
];

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="about" className="scroll-mt-24 bg-ivory py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="right">
            <div ref={portraitRef} className="relative">
              <div className="absolute -left-4 -top-4 hidden h-full w-full rounded-2xl border border-clay/40 sm:block" />
              <motion.div
                style={reduce ? undefined : { y: portraitY }}
                className="relative overflow-hidden rounded-2xl border border-stone bg-white"
              >
                <div className="aspect-[4/5] w-full">
                  <picture>
                    <source srcSet="/images/nisam-portrait.webp" type="image/webp" />
                    <img
                      src="/images/nisam-portrait.jpg"
                      alt="Nisam Ibrahim behind a cinema camera on location"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
              </motion.div>
              <div className="absolute bottom-4 right-4 rounded-xl bg-white/95 px-3 py-2.5 shadow-lg backdrop-blur-sm sm:bottom-5 sm:right-5 sm:px-4 sm:py-3 lg:right-8">
                <p className="font-serif text-base leading-none text-ink sm:text-lg">
                  Nisam Ibrahim
                </p>
                <p className="mt-1.5 text-[8px] uppercase tracking-[0.22em] text-taupe sm:text-[9px] sm:tracking-[0.24em]">
                  Videographer &amp; Content Creator
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} direction="left">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-clay">
              About Nisam
            </p>
            <h2 className="mt-4 font-serif text-3xl font-light leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
              17 years old. 20K+ followers. Just getting warmed up.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-taupe sm:text-[15px]">
              <p>
                Nisam Ibrahim is a videographer and content creator from Kozhikode, Kerala — four
                years behind the lens, 20K+ strong on Instagram, and building a body of work that
                moves between two lanes: scroll-stopping brand reels and emotionally-driven
                wedding films.
              </p>
              <p>
                At 17, he’s already shot brands for BMW, Feel Laban, MYOS and more, filmed on
                location for several brands, and cut viral recaps for several live events. Every
                project is shot in cinematic 4K, colour graded by hand, and cut to land — whether
                that’s a 15-second reel built to trend or a full wedding film designed to be
                watched for years.
              </p>
              <p>
                Reliable, easy to work with, and obsessed with pacing. If it doesn’t look good in
                frame, it doesn’t ship.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-stone pt-6 sm:mt-10 sm:pt-8">
              {METRICS.map((metric) => (
                <div key={metric.label}>
                  <dt className="font-serif text-2xl leading-none text-ink sm:text-3xl lg:text-4xl">
                    <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                  </dt>
                  <dd className="mt-2 text-[9px] font-medium uppercase leading-relaxed tracking-[0.14em] text-taupe sm:text-[10px] sm:tracking-[0.16em]">
                    {metric.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}