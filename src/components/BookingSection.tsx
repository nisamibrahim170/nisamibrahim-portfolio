// src/components/BookingSection.tsx
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SITE } from '../lib/site';
import type { BookingCategory, BookingPreset } from '../types';
import Reveal from './Reveal';

interface BookingSectionProps {
  preset: BookingPreset | null;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  category: BookingCategory | '';
  date: string;
  flexible: boolean;
  location: string;
  budget: string;
  deliverables: string[];
  notes: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const CATEGORIES: BookingCategory[] = [
  'Wedding',
  'Promotional / Brand',
  'Event Coverage',
  'Custom Project',
];

const BUDGETS = [
  'Essential Package',
  'Standard Production',
  'Full-Day / Multi-Day Cinema',
  'Custom Quote',
];

const DELIVERABLES = [
  'Highlight Film',
  'Vertical Reels / Shorts',
  'Full Event Edit',
  'Raw Footage',
];

const EMPTY_FORM: FormState = {
  name: '',
  phone: '',
  email: '',
  category: '',
  date: '',
  flexible: false,
  location: '',
  budget: '',
  deliverables: [],
  notes: '',
};

const inputClass =
  'w-full rounded-lg border border-stone bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-taupe/60 focus:border-clay focus:ring-2 focus:ring-clay/20';
const labelClass = 'text-[10px] font-medium uppercase tracking-[0.18em] text-taupe';

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};

  if (form.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = form.phone.replace(/\D/g, '');
  if (digits.length < 8) {
    errors.phone = 'Enter a valid phone or WhatsApp number.';
  }

  if (form.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = 'That email address looks incomplete.';
  }

  if (!form.category) {
    errors.category = 'Please choose a service category.';
  }

  return errors;
}

function buildMessage(form: FormState): string {
  const lines = [
    'New booking inquiry — Nisam Ibrahim Films',
    '',
    `Name: ${form.name.trim()}`,
    `Phone / WhatsApp: ${form.phone.trim()}`,
    `Email: ${form.email.trim() || '—'}`,
    `Service: ${form.category}`,
    `Date: ${form.flexible ? 'Flexible' : form.date || 'Not specified'}`,
    `Location: ${form.location.trim() || 'Not specified'}`,
    `Budget: ${form.budget || 'Not specified'}`,
    `Deliverables: ${form.deliverables.length > 0 ? form.deliverables.join(', ') : 'Not specified'}`,
    '',
    'Project vision & notes:',
    form.notes.trim() || '—',
  ];
  return lines.join('\n');
}

export default function BookingSection({ preset }: BookingSectionProps) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  useEffect(() => {
    if (!preset) return;
    setSubmitted(null);
    setErrors({});
    setForm((prev) => ({ ...prev, category: preset.category }));
  }, [preset]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const toggleDeliverable = (item: string) => {
    setForm((prev) => ({
      ...prev,
      deliverables: prev.deliverables.includes(item)
        ? prev.deliverables.filter((d) => d !== item)
        : [...prev.deliverables, item],
    }));
  };

 const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault(); // This must be first.
  const nextErrors = validate(form);
  setErrors(nextErrors);
  if (Object.keys(nextErrors).length > 0) return;

  // Build the message with proper encoding
  const message = buildMessage(form);
  // Ensure the number is digits-only (remove any non-digit characters)
  const cleanNumber = SITE.whatsappNumber.replace(/[^\d]/g, '');
  // Use the official wa.me URL format
  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

  // Use window.location.href to trigger a direct navigation.
  // This avoids popup blockers associated with window.open.
  window.location.href = href;

  setSubmitted(form);
};
  const whatsappHref = submitted
    ? `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(buildMessage(submitted))}`
    : '#';

  const mailtoHref = submitted
    ? `mailto:${SITE.email}?subject=${encodeURIComponent(
        `Booking Inquiry — ${submitted.category}`
      )}&body=${encodeURIComponent(buildMessage(submitted))}`
    : '#';

  return (
    <section id="contact" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-clay">
            Arrange a Service
          </p>
          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-xl font-serif text-4xl font-light leading-tight tracking-tight text-ink sm:text-5xl">
              Tell me about the shoot.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-taupe">
              Share a few details and you’ll get a reply within one business day with availability
              and a tailored quote.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
          {/* Form / Confirmation */}
          <Reveal>
            <div className="rounded-2xl border border-stone bg-white p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  >
                    <div className="flex items-start gap-3">
  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#25D366]" strokeWidth={1.75} />
  <div>
    <h3 className="font-serif text-2xl text-ink">Opening WhatsApp…</h3>
    <p className="mt-2 text-sm leading-relaxed text-taupe">
      Your message is pre-filled and on its way to Nisam. Just hit <strong>Send</strong> in
      WhatsApp to complete the inquiry.
    </p>
  </div>
</div>

                    <dl className="mt-7 divide-y divide-stone rounded-xl border border-stone bg-ivory px-5 py-2 text-sm">
                      {[
                        ['Name', submitted.name],
                        ['Phone', submitted.phone],
                        ['Email', submitted.email || '—'],
                        ['Service', submitted.category],
                        ['Date', submitted.flexible ? 'Flexible' : submitted.date || 'Not specified'],
                        ['Location', submitted.location || 'Not specified'],
                        ['Budget', submitted.budget || 'Not specified'],
                        [
                          'Deliverables',
                          submitted.deliverables.length > 0
                            ? submitted.deliverables.join(', ')
                            : 'Not specified',
                        ],
                        ['Notes', submitted.notes || '—'],
                      ].map(([label, value]) => (
                        <div key={label} className="flex gap-4 py-3">
                          <dt className="w-28 shrink-0 text-[10px] font-medium uppercase tracking-[0.16em] text-taupe">
                            {label}
                          </dt>
                          <dd className="flex-1 text-ink">{value}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
  <a
    href={whatsappHref}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-all hover:opacity-95 active:scale-[0.98]"
  >
    <MessageCircle className="h-4 w-4" strokeWidth={2} />
    Didn't open? Tap here
  </a>
  <a
    href={mailtoHref}
    className="inline-flex items-center justify-center gap-2 rounded-full border border-ink px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:border-clay hover:text-clay"
  >
    <Mail className="h-4 w-4" strokeWidth={2} />
    Send as Email
  </a>
</div>

                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-taupe underline underline-offset-4 transition-colors hover:text-clay"
                    >
                      Edit details
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-1">
                        <label htmlFor="name" className={labelClass}>
                          Full Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => update('name', e.target.value)}
                          placeholder="Your name"
                          className={`mt-2 ${inputClass}`}
                          aria-invalid={Boolean(errors.name)}
                        />
                        {errors.name && <p className="mt-1.5 text-xs text-[#B37757]">{errors.name}</p>}
                      </div>

                      <div className="sm:col-span-1">
                        <label htmlFor="phone" className={labelClass}>
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => update('phone', e.target.value)}
                          placeholder="+91 98765 43210"
                          className={`mt-2 ${inputClass}`}
                          aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-[#B37757]">{errors.phone}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="email" className={labelClass}>
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          placeholder="you@example.com"
                          className={`mt-2 ${inputClass}`}
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-[#B37757]">{errors.email}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <span className={labelClass}>Service Category *</span>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {CATEGORIES.map((category) => {
                            const selected = form.category === category;
                            return (
                              <button
                                key={category}
                                type="button"
                                onClick={() => update('category', category)}
                                className={`rounded-full border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                                  selected
                                    ? 'border-clay bg-clay text-white'
                                    : 'border-stone bg-white text-taupe hover:border-clay hover:text-clay'
                                }`}
                                aria-pressed={selected}
                              >
                                {category}
                              </button>
                            );
                          })}
                        </div>
                        {errors.category && (
                          <p className="mt-2 text-xs text-[#B37757]">{errors.category}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="date" className={labelClass}>
                          Preferred Shoot Date
                        </label>
                        <div className="relative mt-2">
                          <CalendarDays
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe"
                            strokeWidth={1.75}
                          />
                          <input
                            id="date"
                            type="date"
                            value={form.date}
                            disabled={form.flexible}
                            onChange={(e) => update('date', e.target.value)}
                            className={`${inputClass} pl-10 disabled:cursor-not-allowed disabled:bg-ivory disabled:text-taupe/60`}
                          />
                        </div>
                        <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-xs text-taupe">
                          <input
                            type="checkbox"
                            checked={form.flexible}
                            onChange={(e) => {
                              update('flexible', e.target.checked);
                              if (e.target.checked) update('date', '');
                            }}
                            className="h-4 w-4 rounded border-stone text-clay accent-[#C68B6B] focus:ring-clay/30"
                          />
                          Date is flexible
                        </label>
                      </div>

                      <div>
                        <label htmlFor="location" className={labelClass}>
                          Shoot Location / City
                        </label>
                        <input
                          id="location"
                          type="text"
                          value={form.location}
                          onChange={(e) => update('location', e.target.value)}
                          placeholder="City or venue"
                          className={`mt-2 ${inputClass}`}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="budget" className={labelClass}>
                          Estimated Budget Tier
                        </label>
                        <select
                          id="budget"
                          value={form.budget}
                          onChange={(e) => update('budget', e.target.value)}
                          className={`mt-2 ${inputClass}`}
                        >
                          <option value="">Select a range</option>
                          {BUDGETS.map((budget) => (
                            <option key={budget} value={budget}>
                              {budget}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <span className={labelClass}>Deliverables Needed</span>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {DELIVERABLES.map((item) => {
                            const selected = form.deliverables.includes(item);
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => toggleDeliverable(item)}
                                aria-pressed={selected}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[11px] font-medium tracking-[0.06em] transition-colors ${
                                  selected
                                    ? 'border-clay bg-clay/10 text-clay'
                                    : 'border-stone bg-white text-taupe hover:border-clay hover:text-clay'
                                }`}
                              >
                                {selected && <Check className="h-3 w-3" strokeWidth={3} />}
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="notes" className={labelClass}>
                          Project Vision &amp; Notes
                        </label>
                        <textarea
                          id="notes"
                          rows={4}
                          value={form.notes}
                          onChange={(e) => update('notes', e.target.value)}
                          placeholder="References, mood, schedule, anything that matters."
                          className={`mt-2 resize-none ${inputClass}`}
                        />
                      </div>
                    </div>

                  <button
  type="submit"
  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-150 hover:opacity-95 active:scale-[0.98]"
>
  <MessageCircle className="h-4 w-4" strokeWidth={2} />
  Send Directly via WhatsApp
</button>
<p className="mt-3 text-center text-[11px] text-taupe">
  Your inquiry opens in WhatsApp with every detail pre-filled. Just hit send.
</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Direct contact cards */}
          <Reveal delay={0.1}>
            <div className="space-y-4">
              <div className="rounded-2xl border border-stone bg-ivory p-6">
                <h3 className="font-serif text-xl text-ink">Prefer to reach out directly?</h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe">
                  Messages on WhatsApp usually get the fastest reply.
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={`https://wa.me/${SITE.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-stone bg-white px-4 py-3.5 transition-colors hover:border-clay"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366]">
                      <MessageCircle className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-taupe">
                        WhatsApp
                      </span>
                      <span className="block truncate text-sm font-medium text-ink">
                        {SITE.phoneDisplay}
                      </span>
                    </span>
                  </a>

                  <a
                    href={`tel:${SITE.whatsappNumber}`}
                    className="group flex items-center gap-3 rounded-xl border border-stone bg-white px-4 py-3.5 transition-colors hover:border-clay"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-clay/10 text-clay">
                      <Phone className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-taupe">
                        Call
                      </span>
                      <span className="block truncate text-sm font-medium text-ink">
                        {SITE.phoneDisplay}
                      </span>
                    </span>
                  </a>

                  <a
                    href={`mailto:${SITE.email}`}
                    className="group flex items-center gap-3 rounded-xl border border-stone bg-white px-4 py-3.5 transition-colors hover:border-clay"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-clay/10 text-clay">
                      <Mail className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-taupe">
                        Email
                      </span>
                      <span className="block truncate text-sm font-medium text-ink">
                        {SITE.email}
                      </span>
                    </span>
                  </a>

                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-stone bg-white px-4 py-3.5 transition-colors hover:border-clay"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-clay/10 text-clay">
                      <Instagram className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-taupe">
                        Instagram
                      </span>
                      <span className="block truncate text-sm font-medium text-ink">
                        {SITE.instagramHandle}
                      </span>
                    </span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-stone bg-white p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" strokeWidth={2} />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-taupe">
                      Base Location
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">{SITE.location}</p>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-taupe">
                  Travel available across India and internationally. Travel and stay are quoted
                  separately and always confirmed in writing before booking.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}