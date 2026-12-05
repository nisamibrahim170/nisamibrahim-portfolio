// src/data/portfolioData.ts

import type { ProcessStep, Project, ServicePackage, Showreel } from '../types';

// ────────────────────────────────────────────────────────────────────
// HERO FEATURED REEL — stays BMW. Do not change embedUrl below.
// ────────────────────────────────────────────────────────────────────
export const showreel: Showreel = {
  title: 'BMW — The Showcase',
  subtitle: 'A high-energy automotive reel, shot and cut for the scroll.',
  duration: '00:32',
  embedUrl: 'https://player.vimeo.com/video/1252780534?autopause=0&amp;player_id=0&amp;app_id=58479',
  vertical: true,
};

export const projects: Project[] = [
  // ─── WEDDING FILMS ────────────────────────────────────────────────
  {
    id: 'w-01',
    title: 'A Quiet Ceremony',
    client: 'Private Client',
    location: 'Kozhikode, Kerala',
    category: 'Wedding',
    categoryLabel: 'Wedding Film',
    year: '2025',
    duration: '00:28',
    thumbnail:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    embedUrl: 'https://player.vimeo.com/video/1252891910?autopause=0&amp;player_id=0&amp;app_id=58479',
    vertical: true,
    specs: ['4K', '9:16', 'Colour Graded'],
    brief:
      'An intimate wedding shot documentary-first — no staged moments, only the family as it actually was. Soft available light, candid frames, and the ceremony’s real sound carrying the edit.',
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
    categoryLabel: 'Wedding Film',
    year: '2025',
    duration: '00:30',
    thumbnail:
      'https://images.pexels.com/photos/26665104/pexels-photo-26665104.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    embedUrl: 'https://player.vimeo.com/video/1252892061?autopause=0&amp;player_id=0&amp;app_id=58479',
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
    title: 'Golden Hour Wedding',
    client: 'Private Client',
    location: 'Kozhikode, Kerala',
    category: 'Wedding',
    categoryLabel: 'Wedding Film',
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
    title: 'MYOS Makeover Studio — The Promo Reel',
    client: 'MYOS Makeover Studio',
    location: 'Kozhikode, Kerala',
    category: 'Promotional',
    categoryLabel: 'Brand Reel',
    year: '2025',
    duration: '00:30',
    // ⚠️ Replace the thumbnail below with MYOS’s real cover frame if you have one.
    thumbnail:
      'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1200',
    // ⚠️ REPLACE the Vimeo ID below (9000000099) with MYOS’s real Vimeo video ID.
    embedUrl: 'https://player.vimeo.com/video/1252891909?autopause=0&amp;player_id=0&amp;app_id=58479',
    vertical: true,
    specs: ['4K', '9:16', 'Colour Graded', 'Beauty'],
    brief:
      'A promotional beauty reel for MYOS Makeover Studio — capturing the studio’s transformation work, makeover reveals and client moments in a soft, elegant vertical cut built for Instagram.',
    deliverables: ['9:16 Reel (30–45s)', 'Story Cutdown', 'Still Frames'],
    equipment: 'Sony a6700, 35mm f/1.4, softbox + natural light',
    style: 'Soft warm grade, elegant pacing, beauty-forward framing',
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

  // ─── LIVE EVENTS ──────────────────────────────────────────────────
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
    title: 'Wedding Films & Cinema',
    tagline: 'Films that hold the feeling of the day — shot like cinema, cut like memory.',
    description:
      'A documentary-first approach to wedding films — unobtrusive coverage, real sound, and an edit built around the moments that actually mattered.',
    deliverables: [
      'Vertical Reel (60–90s)',
      'Full Ceremony Edit',
      'Multi-Cam Coverage',
      'Thumbnail Frames',
      'Colour Grading & Sound Design',
      'Photo Still Frames',
    ],
    turnaround: '1–3 days',
    startingAt: 'From ₹2,299',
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
    startingAt: 'From ₹2,999',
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
    startingAt: 'From ₹3,499',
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