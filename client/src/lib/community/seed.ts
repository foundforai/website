import type { CommunityEvent } from './types.ts';

/**
 * Seeded events already published on foundforai.com. Do not add invented
 * events here. Keep ids, titles, and times aligned with client/src/data/events.ts.
 */
export const SEEDED_EVENTS: CommunityEvent[] = [
  {
    id: 'ai-visibility-workshop-june-2026',
    title: 'AI Visibility Workshop: Get Your Business Found For AI',
    description:
      'A one-hour, in-person workshop held on June 18, 2026 at Kiln in Holladay, Utah. It focused on what ChatGPT, Gemini, Perplexity, and Claude read on a small business website, and the changes that help them recommend the business.',
    hostBrand: 'foundforai',
    start: '2026-06-18T10:30:00-06:00',
    end: '2026-06-18T11:30:00-06:00',
    timeZone: 'America/Denver',
    venue: 'Kiln, 1895 E Rodeo Walk Dr Suite B200, Holladay, UT 84117',
    onlineUrl: null,
    capacity: null,
    registrationStatus: 'closed',
    topic: 'AI visibility for small business websites',
    instructor: 'Dustin Crump and Brian Jolley',
    image: 'https://foundforai.com/events/june-2026-workshop-1.jpg',
    registrationUrl: null,
  },
  {
    id: 'put-ai-to-work-workshop-january-2027',
    title: 'Put AI to Work in Your Business: 7 Practical Ways to Start',
    description:
      'A free 75-minute workshop for local business owners and their teams. We go through 7 practical ways to start using AI in a real business, with live demos you can copy the same day: writing emails and quotes, customer and review replies, showing up when people ask ChatGPT or Gemini, paperwork and forms, bookings and follow-ups, marketing, and a simple team playbook. No technical background needed. Bring your phone and one task you wish someone else would do. You leave with a one-page handout of prompts and a checklist. Snacks provided. Seats are limited. Hosted by Dustin Crump, Found For AI.',
    hostBrand: 'foundforai',
    start: '2027-01-21T11:30:00-07:00',
    end: '2027-01-21T12:45:00-07:00',
    timeZone: 'America/Denver',
    venue: 'Kiln, The Theater, 1895 E Rodeo Walk Dr, Suite B200, Holladay, UT 84117',
    onlineUrl: null,
    capacity: null,
    registrationStatus: 'open',
    topic: 'Practical ways to start using AI in a local business',
    instructor: 'Dustin Crump',
    image: 'https://foundforai.com/events/dustin-crump.jpg',
    registrationUrl: 'https://luma.com/515em9bc',
  },
];

export function mergeEvents(stored: CommunityEvent[]): CommunityEvent[] {
  const byId = new Map<string, CommunityEvent>();
  for (const event of SEEDED_EVENTS) byId.set(event.id, event);
  for (const event of stored) byId.set(event.id, event);
  return Array.from(byId.values()).sort((a, b) => a.start.localeCompare(b.start));
}
