import { HOME_OFFERS } from '@/data/homepage-copy';
import { pricing, pricingTiers } from '@/data/pricing';

export function faqPageSchema(id: string, faqs: { q: string; a: string }[]) {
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

type PricingTier = (typeof pricingTiers)[number];

function tierOffers(tier: PricingTier) {
  if ('priceFloor' in tier && tier.priceFloor) {
    return {
      '@type': 'AggregateOffer',
      lowPrice: String(tier.lowPrice),
      priceCurrency: pricing.currency,
      description: [tier.priceLabel, tier.cadenceLabel].filter(Boolean).join(' '),
    };
  }

  if ('plansFrom' in tier) {
    return [
      {
        '@type': 'Offer',
        name: 'Setup',
        price: String(tier.lowPrice),
        priceCurrency: pricing.currency,
      },
      {
        '@type': 'Offer',
        name: 'Monthly plans',
        price: String(tier.plansFrom),
        priceCurrency: pricing.currency,
        description: tier.cadenceLabel,
      },
    ];
  }

  return tier.lowPrice === tier.highPrice
    ? {
        '@type': 'Offer',
        price: String(tier.lowPrice),
        priceCurrency: pricing.currency,
      }
    : {
        '@type': 'AggregateOffer',
        lowPrice: String(tier.lowPrice),
        highPrice: String(tier.highPrice),
        priceCurrency: pricing.currency,
      };
}

export function serviceSchema(pageUrl: string, tier: PricingTier) {
  const slug = tier.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const priceBits = [tier.priceLabel, tier.cadenceLabel].filter(Boolean).join(', ');
  return {
    '@type': 'Service',
    '@id': `${pageUrl}#${slug}`,
    name: tier.name,
    description: `${tier.name}. ${priceBits}. ${tier.items.join('. ')}.`,
    serviceType: tier.name,
    provider: { '@id': 'https://foundforai.com/#org' },
    areaServed: { '@type': 'Country', name: 'United States', sameAs: ['https://www.wikidata.org/wiki/Q30', 'https://en.wikipedia.org/wiki/United_States'] },
    url: pageUrl,
    offers: tierOffers(tier),
  };
}

export function tierServiceSchemas(pageUrl: string) {
  return pricingTiers.map((tier) => serviceSchema(pageUrl, tier));
}

const HOME_AREA_SERVED = {
  '@type': 'Country',
  name: 'United States',
  sameAs: ['https://www.wikidata.org/wiki/Q30', 'https://en.wikipedia.org/wiki/United_States'],
} as const;

export function homeOfferSchemas(pageUrl: string) {
  const monthly = HOME_OFFERS[0];
  const training = HOME_OFFERS[1];
  const setup = HOME_OFFERS[2];

  return [
    {
      '@type': 'Service',
      '@id': `${pageUrl}#monthly-ai-visibility`,
      name: monthly.name,
      description: `${monthly.name}. ${monthly.price}. ${monthly.items.join('. ')}.`,
      serviceType: monthly.name,
      provider: { '@id': 'https://foundforai.com/#org' },
      areaServed: HOME_AREA_SERVED,
      url: pageUrl,
      offers: {
        '@type': 'Offer',
        priceCurrency: pricing.currency,
        description: monthly.price,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: 199,
          priceCurrency: 'USD',
          unitText: 'monthly',
        },
      },
    },
    {
      '@type': 'Service',
      '@id': `${pageUrl}#staff-ai-training`,
      name: training.name,
      description: `${training.name}. Coaching from $200. Team workshops from $1,500. Brokerage classes: contact us.`,
      serviceType: training.name,
      provider: { '@id': 'https://foundforai.com/#org' },
      areaServed: HOME_AREA_SERVED,
      url: `${pageUrl.replace(/\/$/, '')}/ai-training`,
      offers: [
        {
          '@type': 'AggregateOffer',
          name: 'Coaching',
          lowPrice: '200',
          priceCurrency: pricing.currency,
        },
        {
          '@type': 'AggregateOffer',
          name: 'Team workshops',
          lowPrice: '1500',
          priceCurrency: pricing.currency,
        },
        {
          '@type': 'Offer',
          name: 'Brokerage classes',
          description: 'contact us',
          priceCurrency: pricing.currency,
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${pageUrl}#one-time-ai-setup`,
      name: setup.name,
      description: `${setup.name}. ${setup.price} ${setup.cadence}. ${setup.items.join('. ')}.`,
      serviceType: setup.name,
      provider: { '@id': 'https://foundforai.com/#org' },
      areaServed: HOME_AREA_SERVED,
      url: pageUrl,
      offers: {
        '@type': 'AggregateOffer',
        lowPrice: String(pricing.workflow.lowPrice),
        priceCurrency: pricing.currency,
        description: `${setup.price} ${setup.cadence}`,
      },
    },
  ];
}
