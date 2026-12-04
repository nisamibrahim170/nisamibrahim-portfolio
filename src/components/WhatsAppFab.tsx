// src/components/WhatsAppFab.tsx
import { MessageCircle } from 'lucide-react';
import { SITE } from '../lib/site';

export default function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
        'Hi Nisam, I’d like to inquire about a shoot.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition-transform hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2} />
    </a>
  );
}