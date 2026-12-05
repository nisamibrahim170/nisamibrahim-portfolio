// src/components/ServicesSection.tsx
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { services } from '../data/portfolioData';
import type { BookingCategory, ServicePackage } from '../types';
import Reveal from './Reveal';

/**
 * Drop your own photos in `public/images/services/` with these exact names:
 *   wedding-cinema.jpg
 *   brand-reels.jpg
 *   live-events.jpg
 *
 * If a local file is missing, the fallback remote URL is used so the card
 * never displays a broken image.
 */
const FALLBACK_IMAGES: Record<string, string> = {
  'wedding-cinema':
    'https://images.pexels.com/photos/10364972/pexels-photo-10364972.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'brand-reels':
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
  'live-events':
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
};

interface ServiceCardProps {
  service: ServicePackage;
  index: number;
  onSelect: () => void;
}

function ServiceCard({ service, index, onSelect }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-clay/40 hover:shadow-[0_24px_70px_rgba(28,27,26,0.10)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
        <img
          src={`/images/services/${service.id}.jpg`}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGES[service.id];
          }}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur-sm">
          0{index + 1}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
        <h3 className="font-serif text-xl leading-snug text-ink sm:text-2xl">
          {service.title}
        </h3>
        <p className="mt-2 text-sm italic leading-relaxed text-clay sm:mt-3">
          {service.tagline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-taupe sm:mt-4">
          {service.description}
        </p>

        <ul className="mt-5 space-y-2 border-t border-stone pt-5 sm:mt-6 sm:space-y-2.5 sm:pt-6">
          {service.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-clay" strokeWidth={2} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-stone pt-5 text-sm sm:mt-6 sm:pt-6">
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-taupe">
              Turnaround
            </dt>
            <dd className="mt-1 font-medium text-ink">{service.turnaround}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-taupe">
              Investment
            </dt>
            <dd className="mt-1 font-medium text-ink">{service.startingAt}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={onSelect}
          className="group/button mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-all duration-150 hover:border-clay hover:bg-clay hover:text-white active:scale-[0.98]"
        >
          Select &amp; Inquire
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
            strokeWidth={2}
          />
        </button>
      </div>
    </article>
  );
}

interface ServicesSectionProps {
  onSelectService: (category: BookingCategory) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [isCarousel, setIsCarousel] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Detect carousel breakpoint (mobile + tablet), same as portfolio
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsCarousel(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Auto-advance carousel; pause on touch/drag, resume 7s after release
  useEffect(() => {
    if (!isCarousel) return;
    if (services.length <= 1) return;

    const container = scrollRef.current;
    if (!container) return;

    let paused = false;
    let resumeTimeout: ReturnType<typeof setTimeout> | undefined;

    const advance = () => {
      if (paused) return;
      const firstCard = container.querySelector<HTMLElement>('[data-card]');
      if (!firstCard) return;

      const step = firstCard.offsetWidth + 20; // card width + gap-5
      const maxScroll = container.scrollWidth - container.clientWidth;
      const nextLeft = container.scrollLeft + step;

      if (nextLeft > maxScroll + 20) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollTo({ left: nextLeft, behavior: 'smooth' });
      }
    };

    // 5s (slightly slower than portfolio's 4.2s — only 3 services, so give more time per card)
    const interval = setInterval(advance, 5000);

    const pause = () => {
      paused = true;
      if (resumeTimeout) clearTimeout(resumeTimeout);
    };

    const resume = () => {
      if (resumeTimeout) clearTimeout(resumeTimeout);
      resumeTimeout = setTimeout(() => {
        paused = false;
      }, 7000);
    };

    container.addEventListener('pointerdown', pause);
    container.addEventListener('touchstart', pause, { passive: true });
    container.addEventListener('pointerup', resume);
    container.addEventListener('touchend', resume);
    container.addEventListener('pointercancel', resume);

    return () => {
      clearInterval(interval);
      if (resumeTimeout) clearTimeout(resumeTimeout);
      container.removeEventListener('pointerdown', pause);
      container.removeEventListener('touchstart', pause);
      container.removeEventListener('pointerup', resume);
      container.removeEventListener('touchend', resume);
      container.removeEventListener('pointercancel', resume);
    };
  }, [isCarousel]);

  return (
    <section id="services" className="scroll-mt-24 bg-ivory py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-clay">
            Services &amp; Packages
          </p>
          <div className="mt-4 flex flex-col gap-4 sm:gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-xl font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl font-light">
              Three lanes. One obsession with the craft.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-taupe">
              Transparent scopes, clear turnaround windows, and finished files delivered in every
              format you need — reels, films, stills.
            </p>
          </div>
        </Reveal>

        {/* Mobile + Tablet: swipeable auto-advancing carousel (matches portfolio) */}
        {isCarousel ? (
          <div className="-mx-4 mt-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide sm:-mx-6 sm:mt-10">
            <div
              ref={scrollRef}
              className="flex gap-5 px-4 pb-2 sm:px-6"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {services.map((service, index) => (
                <div
                  key={service.id}
                  data-card
                  className="snap-center shrink-0 w-[86vw] sm:w-[68vw]"
                >
                  <ServiceCard
                    service={service}
                    index={index}
                    onSelect={() => onSelectService(service.bookingCategory)}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Desktop: 3-column grid */
          <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.1} direction="up">
                <ServiceCard
                  service={service}
                  index={index}
                  onSelect={() => onSelectService(service.bookingCategory)}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}