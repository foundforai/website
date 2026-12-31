export const HOME_HEADLINE =
  'AI visibility: when someone asks ChatGPT for a business like yours, you show up.';

export const HOME_SUBLINE =
  "AI names two or three businesses, and if you're not one of them you lose that customer without knowing.";

export const HOME_TITLE = `${HOME_HEADLINE} | Found For AI`;

export const HOME_DESCRIPTION = HOME_SUBLINE;

export const HOME_CTA_LABEL = 'Get a free AI visibility check';

export const HOME_PROBLEM_TITLE = 'AI assistants recommend a short list.';

export const HOME_PROBLEM_BODY =
  "Most local businesses aren't on it. When someone asks ChatGPT, Gemini, or another assistant for a business like yours, the answer is usually two or three names. If yours is missing, that customer often never finds you, and you never see the question.";

export const HOME_WHY_TITLE = 'AI cannot find clear facts, reviews, and mentions about you.';

export const HOME_WHY_BODY =
  'Assistants look for plain facts they can trust: what you do, where you work, what customers say, and whether other sites mention you. If those details are missing, mixed up, or hard to read, the assistant names someone else.';

export const HOME_WHY_POINTS = [
  {
    title: 'Clear facts',
    body: 'Your services, area, hours, and how to reach you need to be easy to find and consistent.',
  },
  {
    title: 'Reviews',
    body: 'Assistants look at what customers say, and whether those reviews are easy to connect to your business.',
  },
  {
    title: 'Mentions',
    body: 'Other sites, directories, and articles help an assistant decide you are a real local option.',
  },
] as const;

export const HOME_PROOF_TITLE = 'Real clients.';

export const HOME_LOXXIE_TITLE = 'Loxxie Hair';

export const HOME_LOXXIE_BODY =
  "Found For AI launched a dedicated AI shopping assistant for Loxxie Hair, a hair extension brand in Salt Lake City, Utah, directly within ChatGPT. It is connected to Loxxie's Shopify catalog of 292 product offers. The assistant helps customers discover products, compare hair extension methods, get personalized recommendations, explore color matching options, understand purchasing policies, and go to the right product pages to buy. Loxxie Hair launched the customer-facing assistant in ChatGPT on December 11, 2026. None of it required rebuilding Loxxie's website.";

export const HOME_LOXXIE_HREF = '/case-studies/loxxie-hair-chatgpt';

export const HOME_LOXXIE_LINK_LABEL = 'Read the Loxxie Hair case study';

export const HOME_DALLAS_APEX_PLACEHOLDER = 'Dallas Apex results: pending client approval';

export const HOME_OFFERS_TITLE = 'Three ways to work with Found For AI';

export const HOME_OFFERS_SUB =
  'Start with the free check. Then pick the monthly visibility work, staff training, or a one-time setup.';

export const HOME_OFFERS = [
  {
    id: 'monthly-ai-visibility',
    name: 'Monthly AI Visibility',
    price: '$199 to $399',
    cadence: 'per month',
    items: [
      'We check each month whether assistants can find and name your business',
      'We help you follow up with people who asked and then went quiet',
      'We tune the facts, reviews, and mentions assistants use to recommend a business',
      'You get a plain monthly report',
    ],
  },
  {
    id: 'staff-ai-training',
    name: 'Staff AI Training',
    price: 'From $200',
    cadence: 'coaching. Team workshops from $1,500. Brokerage classes: contact us.',
    items: [
      'Coaching from $200',
      'Team workshops from $1,500',
      'Brokerage classes: contact us',
    ],
    moreHref: '/ai-training',
    moreLabel: 'See Staff AI Training',
  },
  {
    id: 'one-time-ai-setup',
    name: 'One-time AI Setup',
    price: 'From $1,500',
    cadence: 'one time',
    items: [
      'AI Actions: consult or quote requests an assistant can send, with the customer confirming first',
      'Workflow Setup: quotes, follow-ups, bookings, review replies, or intake in the tools you already use',
      'AI Receptionist: $500 setup, plans from $299/mo. Answers the phone when staff cannot',
    ],
  },
] as const;

export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: 'Can you guarantee AI will recommend me?',
    a: 'No one honestly can. What we can do is make the facts, reviews, and mentions about your business clear enough for an assistant to find.',
  },
  {
    q: 'What is AI visibility?',
    a: 'It is whether ChatGPT and other assistants name your business when someone asks for a business like yours.',
  },
  {
    q: 'What does the free AI visibility check include?',
    a: 'We look at whether assistants can find you, and we send a plain report. The check is free. Request it on the audit page.',
  },
  {
    q: 'Do I need a new website?',
    a: 'No. We work with the site you already have.',
  },
  {
    q: 'What does Monthly AI Visibility cost?',
    a: 'Monthly AI Visibility is $199 to $399 per month. A written proposal confirms the exact fee inside that range.',
  },
  {
    q: 'What if I also want staff training or a one-time setup?',
    a: 'Staff AI Training starts with coaching from $200 and team workshops from $1,500. Brokerage classes are contact us. One-time AI Setup starts from $1,500, with AI Actions, Workflow Setup, and the AI Receptionist as examples.',
  },
];
