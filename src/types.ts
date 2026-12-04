// src/types.ts
export type ProjectCategory = 'Wedding' | 'Promotional' | 'Event';

export type BookingCategory =
  | 'Wedding'
  | 'Promotional / Brand'
  | 'Event Coverage'
  | 'Custom Project';

export interface Project {
  id: string;
  title: string;
  client: string;
  location: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  duration: string;
  thumbnail: string;
  embedUrl: string;
  specs: string[];
  brief: string;
  deliverables: string[];
  equipment: string;
  style: string;
  vertical?: boolean;   // ← new
}

export interface ServicePackage {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  turnaround: string;
  startingAt: string;
  bookingCategory: BookingCategory;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Showreel {
  title: string;
  subtitle: string;
  duration: string;
  embedUrl: string;
  vertical?: boolean;   // ← new
}

export interface BookingPreset {
  category: BookingCategory;
  token: number;
}