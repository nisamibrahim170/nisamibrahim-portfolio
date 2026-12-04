// src/components/ServicesSection.tsx
import { ArrowUpRight, Check } from 'lucide-react';
import { services } from '../data/portfolioData';
import type { BookingCategory } from '../types';
import Reveal from './Reveal';

/**
 * Header images for each service card.
 * All three are free-to-use (Pexels + Unsplash, no attribution required).
 * To swap any image, replace the URL — the layout will adapt automatically.
 */
const SERVICE_IMAGES: Record<string, string> = {
  'wedding-cinema':
    'https://images.pexels.com/photos/10364972/pexels-photo-10364972.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'brand-reels':
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
  'live-events':
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
};

interface ServicesSectionProps {
  onSelectService: (category: BookingCategory) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="scroll-mt-24 bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-clay">
            Services &amp; Packages
          </p>
          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-xl font-serif text-4xl font-light leading-tight tracking-tight text-ink sm:text-5xl">
              Three lanes. One obsession with the craft.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-taupe">
              Transparent scopes, clear turnaround windows, and finished files delivered in every
              format you need — reels, films, stills.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => {
            const img = SERVICE_IMAGES[service.id];
            return (
              <Reveal key={service.id} delay={index * 0.1} direction="up">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-clay/40 hover:shadow-[0_24px_70px_rgba(28,27,26,0.10)]">
                  {img && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                      <img
                        src={img}
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur-sm">
                        0{index + 1}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <h3 className="font-serif text-2xl leading-snug text-ink">{service.title}</h3>
                    <p className="mt-3 text-sm italic leading-relaxed text-clay">
                      {service.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-taupe">{service.description}</p>

                    <ul className="mt-6 space-y-2.5 border-t border-stone pt-6">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-clay" strokeWidth={2} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-stone pt-6 text-sm">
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
                      onClick={() => onSelectService(service.bookingCategory)}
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
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}