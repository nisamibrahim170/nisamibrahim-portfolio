// src/components/PortfolioSection.tsx
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { projects } from '../data/portfolioData';
import type { BookingCategory, Project, ProjectCategory } from '../types';
import VideoModal from './VideoModal';
import Reveal from './Reveal';

type FilterId = 'all' | ProjectCategory;

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'Wedding', label: 'Nikah Films' },
  { id: 'Promotional', label: 'Brand Reels' },
  { id: 'Event', label: 'Live Events' },
];

const BOOKING_CATEGORY: Record<ProjectCategory, BookingCategory> = {
  Wedding: 'Wedding',
  Promotional: 'Promotional / Brand',
  Event: 'Event Coverage',
};

interface PortfolioSectionProps {
  onBookSimilar: (category: BookingCategory) => void;
}

export default function PortfolioSection({ onBookSimilar }: PortfolioSectionProps) {
  const [filter, setFilter] = useState<FilterId>('all');
  const [active, setActive] = useState<Project | null>(null);

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="work" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-clay">
            Selected Work
          </p>
          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-xl font-serif text-4xl font-light leading-tight tracking-tight text-ink sm:text-5xl">
              Nikah films, brand reels, and the work in between.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-taupe">
              Every piece shot in 4K, colour graded by hand, and cut to land — whether it’s a
              wedding audience of 200 or a feed scrolling past.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap items-center gap-2 border-b border-stone pb-4">
            {FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`relative rounded-full px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-150 ${
                    isActive ? 'text-white' : 'text-taupe hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-clay"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
            <span className="ml-auto text-[11px] uppercase tracking-[0.16em] text-taupe">
              {visible.length} {visible.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.button
                key={project.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2, delay: 0, ease: 'easeOut' },
                }}
                onClick={() => setActive(project)}
                className="group text-left"
                aria-label={`Open ${project.title}`}
              >
                <div className="relative overflow-hidden rounded-xl border border-stone bg-ivory transition-all duration-300 group-hover:border-clay/40 group-hover:shadow-[0_20px_60px_rgba(28,27,26,0.12)]">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink">
                    {project.categoryLabel}
                  </span>

                  <span className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-3 py-1 text-[10px] font-medium tracking-wider text-white backdrop-blur-sm">
                    {project.duration}
                  </span>

                  <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 scale-95 items-center justify-center rounded-full bg-white/95 opacity-0 shadow-lg transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100">
                    <Play className="h-5 w-5 translate-x-[1px] fill-clay text-clay" strokeWidth={0} />
                  </span>
                </div>

                <div className="mt-4 px-0.5">
                  <h3 className="font-serif text-xl leading-snug text-ink transition-colors duration-150 group-hover:text-clay">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-taupe">
                    {project.client} &nbsp;·&nbsp; {project.location}
                  </p>
                  <p className="mt-2 text-[11px] tracking-wide text-taupe/80">
                    {project.specs.join(' • ')}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <VideoModal
        open={active !== null}
        onClose={() => setActive(null)}
        title={active?.title ?? ''}
        subtitle={active?.categoryLabel}
        embedUrl={active?.embedUrl ?? ''}
        vertical={active?.vertical}
        brief={active?.brief}
        deliverables={active?.deliverables}
        equipment={active?.equipment}
        style={active?.style}
        meta={
          active
            ? [
                { label: 'Client', value: active.client },
                { label: 'Location', value: active.location },
                { label: 'Year', value: active.year },
                { label: 'Duration', value: active.duration },
              ]
            : []
        }
        onBookSimilar={
          active
            ? () => {
                const category = BOOKING_CATEGORY[active.category];
                setActive(null);
                onBookSimilar(category);
              }
            : undefined
        }
      />
    </section>
  );
}