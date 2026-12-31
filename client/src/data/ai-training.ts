import { breadcrumbList } from '../lib/breadcrumb.ts';

export const AI_TRAINING_PAGE = 'https://foundforai.com/ai-training';
export const AI_TRAINING_OG_IMAGE = '/og-image.jpg';
export const AI_TRAINING_BOOK_HREF = '/book-call';
export const AI_TRAINING_BOOK_LABEL = 'Book a call';
export const AI_TRAINING_CONTACT_HREF = '/contact';
export const AI_TRAINING_CONTACT_LABEL = 'Contact us';
export const AI_TRAINING_BUY_LABEL = 'Buy now';
export const AI_TRAINING_STRIPE_URL = 'https://buy.stripe.com/bJeaER5KgdLfchi0WZ3Nm0k';
export const AI_TRAINING_BOOKED_BANNER =
  "Thanks! Your session is booked. We'll email you within one business day to schedule your time.";

export function isAiTrainingBookedSearch(search: string): boolean {
  const raw = search.startsWith('?') ? search.slice(1) : search;
  return new URLSearchParams(raw).get('booked') === '1';
}

export const AI_TRAINING_TITLE = 'AI training for small business staff | Found For AI';
export const AI_TRAINING_DESCRIPTION =
  'Hands-on, plain-language AI training for small local businesses. One-on-one coaching starts at $200 per 90-minute session. Team workshops start at $1,500. Book a call.';

export const AI_TRAINING_CUSTOM_FIT =
  "Utah businesses may be able to offset training costs through Utah's Custom Fit training program.";

export const AI_TRAINING_OFFERS = [
  {
    id: 'coaching',
    name: 'One-on-one AI coaching',
    priceLabel: 'Starting at $200 per 90-minute session.',
    body: 'A private session for an owner or staff member. We work through the tasks you already do, such as writing estimates, customer replies, and follow-ups, in plain language.',
  },
  {
    id: 'team-workshop',
    name: 'Team workshop at your business',
    priceLabel: 'Starting at $1,500 for a small team, priced by team size.',
    body: 'A hands-on workshop at your location for a small team. Staff practice the same day-to-day work they already handle, with time to try it on real examples from the business.',
  },
  {
    id: 'brokerage',
    name: 'Brokerage and sales-meeting classes',
    priceLabel: 'Contact us',
    body: 'A class for real estate offices and sales teams. We cover practical uses such as customer replies, follow-ups, and staying in touch with past clients.',
  },
] as const;

export const AI_TRAINING_WORKSHOPS = [
  {
    href: '/events/put-ai-to-work-workshop-january-2027',
    title: 'Put AI to Work in Your Business: 7 Practical Ways to Start',
    note: 'Upcoming public workshop at Kiln in Holladay.',
  },
  {
    href: '/events/ai-visibility-workshop-june-2026',
    title: 'AI Visibility Workshop: Get Your Business Found For AI',
    note: 'Past public workshop at Kiln in Holladay.',
  },
] as const;

export type AiTrainingPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

/** Same June 2026 Kiln files used on /events/ai-visibility-workshop-june-2026. */
export const AI_TRAINING_PHOTOS: AiTrainingPhoto[] = [
  {
    src: '/events/june-2026-workshop-1.jpg',
    alt: 'A presenter explaining a slide to a seated audience during a hands-on AI workshop for local business owners at Kiln in Holladay, Utah',
    caption: 'June 18, 2026 workshop at Kiln in Holladay.',
    width: 1600,
    height: 1200,
  },
  {
    src: '/events/june-2026-workshop-2.jpg',
    alt: 'Two presenters leading a hands-on AI workshop for local business owners at Kiln in Holladay, Utah',
    caption: 'Presenters and a seated audience at the Kiln workshop.',
    width: 1600,
    height: 1200,
  },
  {
    src: '/events/june-2026-workshop-3.jpg',
    alt: 'Presenters walking through a slide during a hands-on AI workshop at Kiln in Holladay, Utah',
    caption: 'A slide walkthrough during the June 2026 workshop.',
    width: 1200,
    height: 1600,
  },
];

export const AI_TRAINING_TRAINER_PHOTO = {
  src: '/events/dustin-crump.jpg',
  alt: 'Dustin Crump, founder of Found For AI',
  width: 600,
  height: 600,
} as const;

export const AI_TRAINING_FAQS: { q: string; a: string }[] = [
  {
    q: 'How long is a session or workshop?',
    a: 'One-on-one AI coaching is a 90-minute session. A team workshop at your business is typically a half-day, and we confirm the length when we plan it with you. Brokerage and sales-meeting classes are scheduled with the office.',
  },
  {
    q: 'In person or remote?',
    a: 'Both. One-on-one coaching and team workshops can be in person or remote. Brokerage and sales-meeting classes are typically in person at the office.',
  },
  {
    q: 'What tools do you cover (ChatGPT, Grok, Claude)?',
    a: 'We cover ChatGPT, Grok, and Claude. We match the tools to the work your staff already do, such as writing estimates, customer replies, follow-ups, and staying in touch with past clients.',
  },
  {
    q: 'Do my staff need any tech background?',
    a: 'No. Training is in plain language for small local businesses that do not have tech staff.',
  },
];

const AREA_SERVED = [
  {
    '@type': 'City',
    name: 'Salt Lake City',
    sameAs: [
      'https://www.wikidata.org/wiki/Q23337',
      'https://en.wikipedia.org/wiki/Salt_Lake_City',
    ],
  },
  {
    '@type': 'State',
    name: 'Utah',
    sameAs: [
      'https://www.wikidata.org/wiki/Q829',
      'https://en.wikipedia.org/wiki/Utah',
    ],
  },
];

export function aiTrainingServiceSchema() {
  return {
    '@type': 'Service',
    '@id': `${AI_TRAINING_PAGE}#service`,
    name: 'AI training for small business staff',
    serviceType: 'AI training',
    description:
      'Hands-on, plain-language AI training for small local businesses that do not have tech staff. Practical uses include writing estimates, customer replies, follow-ups, and staying in touch with past clients.',
    provider: { '@id': 'https://foundforai.com/#org' },
    areaServed: AREA_SERVED,
    url: AI_TRAINING_PAGE,
    offers: [
      {
        '@type': 'Offer',
        name: 'One-on-one AI coaching',
        url: AI_TRAINING_STRIPE_URL,
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: 200,
          priceCurrency: 'USD',
          unitText: '90-minute session',
        },
        description: 'Starting at $200 per 90-minute session.',
      },
      {
        '@type': 'Offer',
        name: 'Team workshop at your business',
        url: AI_TRAINING_PAGE,
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: 1500,
          priceCurrency: 'USD',
        },
        description: 'Starting at $1,500 for a small team, priced by team size.',
      },
      {
        '@type': 'Offer',
        name: 'Brokerage and sales-meeting classes',
        url: AI_TRAINING_PAGE,
        description: 'Contact us. A class for real estate offices and sales teams.',
      },
    ],
  };
}

function faqPageSchema(id: string, faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

export function buildAiTrainingSchemas() {
  return [
    breadcrumbList([
      { name: 'Home', url: 'https://foundforai.com/' },
      { name: 'AI Training', url: AI_TRAINING_PAGE },
    ]),
    faqPageSchema(`${AI_TRAINING_PAGE}#faq`, AI_TRAINING_FAQS),
    aiTrainingServiceSchema(),
  ];
}
