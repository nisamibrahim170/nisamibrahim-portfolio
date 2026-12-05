// src/components/Navbar.tsx
//
// ⚠️ HEIGHT NOTE: If you've customized the logo and h-16 (64px) feels cramped,
//    change `h-16` below to `h-[68px]` or `h-[72px]` for extra breathing room.
//    Everything else in this file is unchanged from your last working version.

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { scrollToId } from '../lib/scroll';

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Portfolio', id: 'work' },
  { label: 'Services', id: 'services' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 260 : 0);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md transition-shadow duration-200 ${
        scrolled
          ? 'border-b border-stone shadow-[0_1px_20px_rgba(28,27,26,0.05)]'
          : 'border-b border-transparent'
      }`}
    >
      {/* ← HEIGHT CHANGE: h-20 → h-16 (mobile only); sm:h-20 lg:h-24 unchanged */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:h-24 lg:px-8">
        <button
          type="button"
          onClick={() => go('home')}
          aria-label="Nisam Ibrahim — back to top"
          className="flex flex-col items-start leading-none"
        >
          <span className="font-serif text-2xl font-medium tracking-tight text-ink">NI</span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.25em] text-taupe">
            Nisam Ibrahim
          </span>
          <span className="mt-0.5 text-[8px] uppercase tracking-[0.3em] text-taupe/70">
            Films &amp; Visuals
          </span>
        </button>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => go(link.id)}
              className="group relative text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-150 hover:text-clay"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-clay transition-all duration-200 group-hover:w-full" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => go('contact')}
            className="rounded-full bg-clay px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-150 hover:bg-clay-dark active:scale-[0.97]"
          >
            Book a Shoot
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone text-ink transition-colors duration-150 hover:border-clay hover:text-clay lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      {createPortal(
        <AnimatePresence>
          {open && (
            <>
              <motion.div
                className="fixed inset-0 z-[90] bg-ink/50 backdrop-blur-sm lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setOpen(false)}
              />
              <motion.aside
                className="fixed right-0 top-0 z-[100] flex h-full w-[82%] max-w-sm flex-col bg-[#FAF8F5] px-6 py-7 shadow-2xl lg:hidden"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                aria-label="Mobile navigation"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-medium text-ink">NI</span>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone bg-white text-ink transition-colors duration-150 hover:border-clay hover:text-clay"
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="mt-12 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => go(link.id)}
                      className="border-b border-stone/60 py-4 text-left font-serif text-2xl text-ink transition-colors duration-150 hover:text-clay"
                    >
                      {link.label}
                    </button>
                  ))}
                </nav>

                <button
                  type="button"
                  onClick={() => go('contact')}
                  className="mt-auto w-full rounded-full bg-clay px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-150 hover:bg-clay-dark active:scale-[0.98]"
                >
                  Book a Shoot
                </button>
              </motion.aside>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </header>
  );
}