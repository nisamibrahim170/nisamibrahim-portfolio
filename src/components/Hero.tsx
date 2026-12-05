// src/components/Hero.tsx
import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import { showreel } from '../data/portfolioData';
import VideoModal from './VideoModal';
import { scrollToId } from '../lib/scroll';

interface HeroProps {
  onArrange: () => void;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero({ onArrange }: HeroProps) {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" className="relative scroll-mt-24">
      <div
        ref={heroRef}
        className="relative min-h-[100svh] w-full overflow-hidden bg-ink"
      >
        <motion.div
          style={reduce ? undefined : { scale: imageScale, y: imageY }}
          className="absolute inset-0"
        >
          <picture>
            <source srcSet="/images/hero.webp" type="image/webp" />
            <img
              src="/images/hero.jpg"
              alt="Nisam Ibrahim — cinematic frame from a recent shoot"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </picture>
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1B1A]/85 via-[#1C1B1A]/55 to-[#1C1B1A]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B1A]/70 via-transparent to-transparent" />

        {!reduce && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-1/4 h-[420px] w-[420px] rounded-full bg-clay/20 blur-[120px]"
            animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        <motion.div
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
          className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8"
        >
          <motion.div
            variants={containerVariants}
            initial={reduce ? false : 'hidden'}
            animate={reduce ? undefined : 'visible'}
          >
            <motion.p
              variants={itemVariants}
              className="text-[10px] font-medium uppercase tracking-[0.32em] text-white/80 sm:text-[11px]"
            >
              Wedding Films &nbsp;•&nbsp; Brand Reels &nbsp;•&nbsp; Live Events
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="mt-6 max-w-3xl font-serif text-[2rem] font-light leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl sm:leading-[1.08]"
            >
              Reels that hit. <br />
              Memories that stay.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-7 max-w-xl text-[13px] leading-relaxed text-white/80 sm:text-sm lg:text-base"
            >
              17 years old, 20K+ strong on Instagram, <br />
              Weddings, brands, live events — shot in 4K.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-10 sm:gap-3"
            >
              <button
                type="button"
                onClick={onArrange}
                className="inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-150 hover:bg-clay-dark active:scale-[0.97] sm:px-8 sm:py-4 sm:text-[11px]"
              >
                Arrange a Service
              </button>
              <button
                type="button"
                onClick={() => setShowreelOpen(true)}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/40 px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-150 hover:border-white hover:bg-white/10 active:scale-[0.97] sm:gap-3 sm:px-7 sm:py-4 sm:text-[11px]"
              >
                <span className="relative flex h-3 w-3 items-center justify-center sm:h-3.5 sm:w-3.5">
                  <span className="absolute inset-0 rounded-full bg-white/30 opacity-0 transition-opacity duration-200 group-hover:animate-ping group-hover:opacity-100" />
                  <Play className="relative h-3 w-3 translate-x-[1px] fill-white sm:h-3.5 sm:w-3.5" strokeWidth={0} />
                </span>
                Watch Featured Reel
              </button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-9 flex w-full max-w-md items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md sm:mt-14 sm:gap-4 sm:p-4"
            >
              <button
                type="button"
                onClick={() => setShowreelOpen(true)}
                aria-label="Play the featured reel"
                className="group relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/40 bg-white/20 transition-colors duration-200 hover:bg-clay sm:h-14 sm:w-14"
              >
                <Play
                  className="h-3.5 w-3.5 translate-x-[1px] fill-white text-white transition-transform duration-200 group-hover:scale-110 sm:h-4 sm:w-4"
                  strokeWidth={0}
                />
              </button>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-white sm:text-[11px]">
                  Featured Reel
                </p>
                <p className="mt-0.5 truncate text-[11px] text-white/70 sm:mt-1 sm:text-xs">
                  {showreel.title} &nbsp;·&nbsp; {showreel.duration}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        <button
          type="button"
          onClick={() => scrollToId('work')}
          aria-label="Scroll to portfolio"
          className="absolute bottom-8 right-6 hidden h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white/80 transition-colors hover:border-white hover:text-white lg:flex"
        >
          <motion.span
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
          </motion.span>
        </button>
      </div>

      <VideoModal
        open={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        title={showreel.title}
        subtitle="Featured Reel"
        embedUrl={showreel.embedUrl}
        vertical={showreel.vertical}
        brief={showreel.subtitle}
        meta={[
          { label: 'Duration', value: showreel.duration },
          { label: 'Format', value: '4K · 9:16 · Colour Graded' },
          { label: 'Year', value: '2025' },
          { label: 'Availability', value: 'Worldwide' },
        ]}
        onBookSimilar={() => {
          setShowreelOpen(false);
          onArrange();
        }}
      />
    </section>
  );
}