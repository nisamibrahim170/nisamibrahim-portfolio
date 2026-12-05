// src/components/VideoModal.tsx
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { startScroll, stopScroll } from '../lib/lenis';

interface ModalMeta {
  label: string;
  value: string;
}

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  embedUrl: string;
  vertical?: boolean;
  meta?: ModalMeta[];
  brief?: string;
  deliverables?: string[];
  equipment?: string;
  style?: string;
  onBookSimilar?: () => void;
}

export default function VideoModal({
  open,
  onClose,
  title,
  subtitle,
  embedUrl,
  vertical = false,
  meta = [],
  brief,
  deliverables = [],
  equipment,
  style,
  onBookSimilar,
}: VideoModalProps) {
useEffect(() => {
  if (!open) return;

  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onClose();
  };

  document.addEventListener('keydown', onKey);
  const previous = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  stopScroll();

  return () => {
    document.removeEventListener('keydown', onKey);
    document.body.style.overflow = previous;
    startScroll();
  };
}, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="fixed inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={`relative z-10 my-auto w-full overflow-hidden rounded-2xl bg-white shadow-2xl ${
              vertical ? 'max-w-[min(92vw,420px)]' : 'max-w-4xl'
            }`}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:bg-clay hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>

            {vertical ? (
              <div className="flex justify-center bg-ink p-3 sm:p-4">
                <div className="relative aspect-[9/16] w-full max-w-[min(85vw,380px)] overflow-hidden rounded-lg">
                  <iframe
                    key={embedUrl}
                    src={embedUrl}
                    title={title}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            ) : (
              <div className="aspect-video w-full bg-ink">
                <iframe
                  key={embedUrl}
                  src={embedUrl}
                  title={title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            )}

            <div className="max-h-[40vh] overflow-y-auto px-6 py-7 sm:px-9 sm:py-8">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-clay">
                {subtitle ?? 'Project'}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">{title}</h3>

              {meta.length > 0 && (
                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-stone py-5 sm:grid-cols-4">
                  {meta.map((item) => (
                    <div key={item.label}>
                      <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-taupe">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {brief && (
                <p className="mt-5 text-sm leading-relaxed text-taupe sm:text-[15px]">{brief}</p>
              )}

              {deliverables.length > 0 && (
                <div className="mt-5">
                  <h4 className="text-[10px] font-medium uppercase tracking-[0.2em] text-taupe">
                    Deliverables
                  </h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-clay" strokeWidth={2} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {equipment && (
                  <div className="rounded-xl border border-stone bg-ivory p-4">
                    <h4 className="text-[10px] font-medium uppercase tracking-[0.2em] text-taupe">
                      Equipment
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{equipment}</p>
                  </div>
                )}
                {style && (
                  <div className="rounded-xl border border-stone bg-ivory p-4">
                    <h4 className="text-[10px] font-medium uppercase tracking-[0.2em] text-taupe">
                      Style Notes
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{style}</p>
                  </div>
                )}
              </div>

              {onBookSimilar && (
                <button
                  type="button"
                  onClick={onBookSimilar}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-clay px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-clay-dark sm:w-auto"
                >
                  Book a Similar Shoot
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}