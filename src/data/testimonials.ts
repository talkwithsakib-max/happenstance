import type { ImageMetadata } from 'astro';
import daniel from '../assets/testimonials/sample-daniel.png';
import nora from '../assets/testimonials/sample-nora.png';
import lucas from '../assets/testimonials/sample-lucas.png';
import owen from '../assets/testimonials/sample-owen.png';

export interface Testimonial {
  name: string;
  /** Missing until a real photo is supplied; the card then shows the Figma placeholder. */
  photo?: ImageMetadata;
  /** Headline shown above the quote; the `accent` part renders in slate. */
  headline?: { lead: string; accent: string };
  quote?: string;
  role?: string;
  /**
   * Illustrative sample: a fictional person (AI-generated portrait, made-up name and quote).
   * The section labels these as samples. Swap in real customers' words and photos when available.
   */
  sample?: boolean;
}

// Order matches the Figma stage from left to right (2058:20178). Casey Goldstein's quote is the
// featured one; the portraits around it are AI mock-ups the design marks "replace before
// publishing", so their cards carry sample copy and the section labels them as samples.
export const testimonials: Testimonial[] = [
  {
    name: 'Adam Novak',
    photo: daniel,
    sample: true,
    headline: { lead: 'Warm intros,', accent: 'without the spreadsheet' },
    quote: '“I used to keep a spreadsheet of who knew who. Now I just ask Happenstance, and the warmest intro is right there.”',
    role: 'Product Engineer',
  },
  {
    name: 'Olivia Moore',
    photo: nora,
    sample: true,
    headline: { lead: 'The right person,', accent: 'in minutes' },
    quote: '“I found three people who could introduce me to the team I wanted, faster than I could write a cold email.”',
    role: 'Seed Investor',
  },
  {
    name: 'Casey Goldstein',
    headline: { lead: 'Step one of any job search,', accent: 'according to MCJ' },
    quote: '“For anyone looking for a job, make a Happenstance account.”',
    role: 'Investor, MCJ',
  },
  {
    name: 'Marc Hamel',
    photo: lucas,
    sample: true,
    headline: { lead: 'My network,', accent: 'finally searchable' },
    quote: '“It surfaced people I’d forgotten I even knew. That’s exactly who you want vouching for you.”',
    role: 'Startup Founder',
  },
  {
    name: 'Yann Sarfati',
    photo: owen,
    sample: true,
    headline: { lead: 'The first search', accent: 'I run every morning' },
    quote: '“Before any meeting, I check who we know in common. It changes the whole conversation.”',
    role: 'Head of Operations',
  },
];

/** Index of the testimonial that is centred on load (Casey Goldstein, as in Figma). */
export const initialTestimonial = 2;
