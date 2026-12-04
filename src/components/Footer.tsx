// src/components/Footer.tsx
import { ArrowUp, Instagram, Mail, MessageCircle, Youtube } from 'lucide-react';
import { SITE } from '../lib/site';
import { scrollToId } from '../lib/scroll';

const LINKS = [
  { label: 'Portfolio', id: 'work' },
  { label: 'Services', id: 'services' },
  { label: 'Process', id: 'process' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone bg-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex flex-col items-start leading-none">
              <span className="font-serif text-3xl font-medium tracking-tight text-ink">NI</span>
              <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-taupe">
                Nisam Ibrahim
              </span>
              <span className="mt-1 text-[8px] uppercase tracking-[0.3em] text-taupe/70">
                Films &amp; Visuals
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-taupe">
              Wedding cinema, brand films and live event coverage — crafted with intention from
              first frame to final grade.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-taupe">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(link.id)}
                    className="text-sm text-ink transition-colors hover:text-clay"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-taupe">Connect</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-clay"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.75} />
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SITE.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-clay"
                >
                  <Youtube className="h-4 w-4" strokeWidth={1.75} />
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SITE.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-clay"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-clay"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-stone pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-taupe">
            © {year} Nisam Ibrahim. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => scrollToId('home')}
            className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-taupe transition-colors hover:text-clay"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </footer>
  );
}