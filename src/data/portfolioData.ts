// src/data/portfolioData.ts
//
// ⚠️ Replace the Vimeo IDs below (900000001…900000006) with the real video IDs
//    from your Vimeo account. Keep the query params — they match your site's
//    clay accent and hide Vimeo branding.
//
// ⚠️ Replace the Unsplash thumbnail URLs with real frames from your videos
//    (grab a screenshot from Vimeo's player or Instagram).

import type { ProcessStep, Project, ServicePackage, Showreel } from '../types';

export const showreel: Showreel = {
  title: 'BMW — The Showcase',
  subtitle: 'A high-energy automotive reel, shot and cut for the scroll.',
  duration: '00:32',
  embedUrl: 'https://player.vimeo.com/video/1252780534?autopause=0&amp;player_id=0&amp;app_id=58479',
  vertical: true,
};

export const projects: Project[] = [
  // ─── NIKAH FILMS ──────────────────────────────────────────────────
  {
    id: 'w-01',
    title: 'The Nikah — A Quiet Ceremony',
    client: 'Private Client',
    location: 'Kozhikode, Kerala',
    category: 'Wedding',
    categoryLabel: 'Nikah Film',
    year: '2025',
    duration: '00:28',
    thumbnail:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://player.vimeo.com/video/1252780466?autopause=0&amp;player_id=0&amp;app_id=58479',
    vertical: true,
    specs: ['4K', '9:16', 'Colour Graded'],
    brief:
      'An intimate Nikah shot documentary-first — no staged moments, only the family as it actually was. Soft available light, candid frames, and the ceremony’s real sound carrying the edit.',
    deliverables: ['Vertical Reel (60–90s)', 'Full Ceremony Edit', 'Photo Still Frames'],
    equipment: 'Sony a6700, 35mm f/1.4, available light',
    style: 'Natural warm grade, minimal transitions, live audio bed',
  },
  {
    id: 'w-02',
    title: 'Two Families, One Vow',
    client: 'Private Client',
    location: 'Kozhikode, Kerala',
    category: 'Wedding',
    categoryLabel: 'Nikah Film',
    year: '2025',
    duration: '00:30',
thumbnail: 'https://images.pexels.com/photos/26665104/pexels-photo-26665104.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    embedUrl: 'https://player.vimeo.com/video/1252780538?autopause=0&amp;player_id=0&amp;app_id=58479',
    vertical: true,
    specs: ['4K', '9:16', 'Colour Graded'],
    brief:
      'Built around movement — hands, fabric, glances, and the in-between moments that hold the day together. Shot vertical-first for social, then cut for the family archive.',
    deliverables: ['Vertical Reel (90s)', 'Extended Family Edit'],
    equipment: 'Sony a6700, 24–70mm f/2.8, gimbal',
    style: 'Editorial warm grade, subtle slow-mo, soft score',
  },
  {
    id: 'w-03',
    title: 'Golden Hour Nikah',
    client: 'Private Client',
    location: 'Kozhikode, Kerala',
    category: 'Wedding',
    categoryLabel: 'Nikah Film',
    year: '2024',
    duration: '00:25',
    thumbnail:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://player.vimeo.com/video/1252780465?autopause=0&amp;player_id=0&amp;app_id=58479',
    vertical: true,
    specs: ['4K', '9:16', 'Colour Graded'],
    brief:
      'Timed so the ceremony landed in the last hour of daylight — shot almost entirely on natural light, with a warm filmic grade that feels like the day felt.',
    deliverables: ['Vertical Reel (75s)', 'Highlight Film'],
    equipment: 'Sony a6700, 50mm f/1.2, natural light',
    style: 'Golden warm grade, filmic halation, gentle pacing',
  },

  // ─── BRAND REELS ──────────────────────────────────────────────────
  {
    id: 'p-01',
    title: 'BMW — The Showcase',
    client: 'BMW',
    location: 'Kozhikode, Kerala',
    category: 'Promotional',
    categoryLabel: 'Brand Reel',
    year: '2025',
    duration: '00:23',
    thumbnail:
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://player.vimeo.com/video/1252780519?autopause=0&amp;player_id=0&amp;app_id=58479',
    vertical: true,
    specs: ['4K', '9:16', 'Colour Graded', 'Automotive'],
    brief:
      'A high-energy automotive showcase cut for the scroll — fast transitions, low-angle hero shots, and sound design synced to every beat. Built for Reels first, then exported for a wider web placement.',
    deliverables: ['9:16 Reel (30–45s)', 'Square Cutdown', 'Still Frames'],
    equipment: 'Sony FX3, 24–70mm, gimbal',
    style: 'High-contrast automotive grade, punchy sound design, beat-matched cuts',
  },
  {
    id: 'p-02',
    title: 'Feel Laban — Payyoli',
    client: 'Feel Laban',
    location: 'Payyoli, Kozhikode',
    category: 'Promotional',
    categoryLabel: 'Brand Reel',
    year: '2025',
    duration: '00:35',
    thumbnail:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://player.vimeo.com/video/1252780464?autopause=0&amp;player_id=0&amp;app_id=58479',
    vertical: true,
    specs: ['4K', '9:16', 'Colour Graded'],
    brief:
      'A brand film for Feel Laban shot on location in Payyoli — atmosphere first, product second. Warm interiors, natural light, and a rhythm that lets the space breathe.',
    deliverables: ['9:16 Reel (45–60s)', 'Brand Highlight Cut'],
    equipment: 'Sony FX3, 35mm f/1.4, available light',
    style: 'Warm muted grade, natural texture, ambient sound bed',
  },
  {
  id: 'e-01',
  title: 'RHAPSODY — UDAYA FEST 2K25',
  client: 'Udaya Fest',
  location: 'Kozhikode, Kerala',
  category: 'Event',
  categoryLabel: 'Event Recap',
  year: '2025',
  duration: '00:29',
  thumbnail:
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
  embedUrl: 'https://player.vimeo.com/video/1252780467?autopause=0&amp;player_id=0&amp;app_id=58479',
  vertical: true,
  specs: ['4K', '9:16', 'Cinematic', 'Trending Reel'],
  brief:
    'The full RHAPSODY event at Udaya Fest 2K25 — condensed into one cinematic, trending vertical reel. Multi-cam coverage, stage lighting, crowd energy, and the moments between performances, all cut to the beat and delivered as a single scroll-stopping piece.',
  deliverables: ['9:16 Event Reel (45–60s)', 'Extended Event Cut', 'Vertical Social Cutdowns'],
  equipment: 'Sony FX3 ×2, 24–70mm, 70–200mm, gimbal',
  style: 'High-energy concert grade, beat-matched cuts, strobe-aware exposure, trending audio mix',
},
];

export const services: ServicePackage[] = [
  {
    id: 'wedding-cinema',
    title: 'Nikah Films & Wedding Cinema',
    tagline: 'Films that hold the feeling of the day — shot like cinema, cut like memory.',
    description:
      'A documentary-first approach to Nikah and wedding films — unobtrusive coverage, real sound, and an edit built around the moments that actually mattered.',
    deliverables: [
      'Vertical Reel (60–90s)',
      'Full Ceremony Edit',
      'Multi-Cam Coverage',
        'Thumbnail Frames',
      'Colour Grading & Sound Design',
      'Photo Still Frames',
    ],
    turnaround: '1–3 days',
    startingAt: 'From ₹3,299',
    bookingCategory: 'Wedding',
  },
  {
    id: 'brand-reels',
    title: 'Brand Reels & Promotional Content',
    tagline: 'Scroll-stopping reels for brands that want to be seen — 9:16, 4K, built to trend.',
    description:
      'Concept-led vertical content for brands and creators — product showcases, launches and high-retention reels designed for Instagram, TikTok and paid social.',
    deliverables: [
      '9:16 Hero Reel (30–60s)',
      'Alternate Cutdowns',
      'Product & Detail Inserts',
      'Colour Grading & Sound Design',
      'Thumbnail Frames',
      'Ready-to-Post Export Set',
    ],
    turnaround: '3–5 days',
    startingAt: 'From ₹3,999',
    bookingCategory: 'Promotional / Brand',
  },
  {
    id: 'live-events',
    title: 'Live Events & Coverage',
    tagline: 'Recaps that carry the energy of the room — delivered fast.',
    description:
      'Concerts, launches, cultural and private events covered with multi-cam setups and fast-turnaround edits — including same-day deliverables when the moment can’t wait.',
    deliverables: [
      'Vertical Recap Reel (45–90s)',
      'Multi-Cam Coverage',
      'Same-Day / 48-Hour Edit Option',
      'Full Session Recordings',
      'Vertical Social Cutdowns',
      'Archive Handover',
    ],
    turnaround: '12 hours – 1 day',
    startingAt: 'From ₹4,499',
    bookingCategory: 'Event Coverage',
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Vision',
    description:
      'A quick call about the story, the vibe and the audience. We align on references, tone and what success looks like before anything is booked.',
  },
  {
    number: '02',
    title: 'Pre-Production & Planning',
    description:
      'Shot list, schedule, location, gear — locked in. You get a clear run-of-day so nothing is improvised on the shoot date.',
  },
  {
    number: '03',
    title: 'On-Location Shoot',
    description:
      'Calm, organised and unobtrusive. Coverage is captured with intent, and audio is treated as seriously as picture.',
  },
  {
    number: '04',
    title: 'Editing, Colour & Delivery',
    description:
      'Story assembly, sound design, colour grading and revisions — delivered in every format you need, ready to post or screen.',
  },
];