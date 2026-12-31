import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pricing } from './pricing.ts';
import { LIVE_BUILD_BOOKING_URL, PARENT_BRAND_LINE } from './site.ts';
import { escapeJsonLd } from '../lib/ssr-head.ts';
import {
  AI_TRAINING_BOOKED_BANNER,
  AI_TRAINING_CUSTOM_FIT,
  AI_TRAINING_FAQS,
  AI_TRAINING_OFFERS,
  AI_TRAINING_PAGE,
  AI_TRAINING_PHOTOS,
  AI_TRAINING_STRIPE_URL,
  AI_TRAINING_TRAINER_PHOTO,
  AI_TRAINING_WORKSHOPS,
  buildAiTrainingSchemas,
  isAiTrainingBookedSearch,
} from './ai-training.ts';

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const routes = readFileSync(new URL('./routes.ts', import.meta.url), 'utf8');
const blog = readFileSync(new URL('./blog-posts.ts', import.meta.url), 'utf8');
const llms = readFileSync(new URL('../../public/llms.txt', import.meta.url), 'utf8');

const tests: Array<[string, () => void]> = [
  ['booking url is the calendar link', () => {
    const site = readFileSync(new URL('./site.ts', import.meta.url), 'utf8');
    assert(
      LIVE_BUILD_BOOKING_URL === 'https://calendar.app.google/AYMUxxACaLnscpD98',
      `unexpected booking url: ${LIVE_BUILD_BOOKING_URL}`,
    );
    assert(!site.includes('#book'), 'booking hash placeholder still in site.ts');
    assert(!/TODO/i.test(site), 'booking TODO still in site.ts');
    assert(PARENT_BRAND_LINE === 'Found For AI is a brand of Fripse LLC.', 'parent line changed');
  }],
  ['published prices', () => {
    assert(pricing.liveBuild.lowPrice === 0 && pricing.liveBuild.highPrice === 0, 'live build');
    assert(pricing.audit.lowPrice === 0, 'audit');
    assert(pricing.monitoring.lowPrice === 199 && pricing.monitoring.highPrice === 399, 'monitoring');
    assert(pricing.setup.lowPrice === 1500 && pricing.setup.highPrice === 2500, 'ai actions');
    assert(pricing.receptionist.lowPrice === 500 && pricing.receptionist.plansFrom === 299, 'receptionist');
    assert(pricing.workflow.priceLabel === 'From $1,500' && pricing.workflow.lowPrice === 1500 && pricing.workflow.priceFloor === true, 'workflow');
    assert(pricing.deliveryBusinessDays === 7 && pricing.fixItFreeDays === 60, 'guarantee');
  }],
  ['live build route is prerendered and in the sitemap list', () => {
    assert(routes.includes("path: '/live-build', prerender: true, sitemap: true"), 'route entry missing');
  }],
  ['loxxie case study is prerendered, in the sitemap, and stays public-only', () => {
    assert(routes.includes("path: '/case-studies', prerender: true, sitemap: true"), 'case studies index missing');
    assert(
      routes.includes("path: '/case-studies/loxxie-hair-chatgpt', prerender: true, sitemap: true"),
      'loxxie route missing',
    );
    const page = readFileSync(new URL('../pages/LoxxieCaseStudy.tsx', import.meta.url), 'utf8');
    assert(page.includes('Try Loxxie Hair in ChatGPT'), 'button label missing');
    assert(page.includes('className="revamp-btn"'), 'button style missing');
    assert(page.includes('https://chatgpt.com/b/loxxie-hair'), 'agent url missing');
    assert(page.includes('target="_blank"'), 'new tab missing');
    assert(page.includes('rel="noopener noreferrer"'), 'rel missing');
    assert(page.includes('292'), 'offer count missing');
    assert(!page.includes('\u2014') && !page.includes('\u2013'), 'dash in case study copy');
    assert(!/openworks/i.test(page), 'OpenWorks mentioned');
    assert(!/tesla/i.test(page), 'past employer mentioned');
    assert(!/partnership/i.test(page), 'partnership mentioned');
    assert(!/kellie|kevin/i.test(page), 'internal name mentioned');
    assert(!page.includes('fact-check') && !page.includes('SEO and publishing'), 'internal notes on page');
    assert(!/tel:|\(\d{3}\)|\d{3}[-.]\d{3}[-.]\d{4}/.test(page), 'phone number');
    const escaped = escapeJsonLd('<script></script>');
    assert(!escaped.includes('<') && escaped.includes('\\u003c'), 'json-ld escape failed');
  }],
  ['blog no longer promotes Fripse, and the Goldsberry post is intact', () => {
    assert(!/fripse/i.test(blog), 'blog-posts.ts still mentions Fripse');
    assert(blog.includes("slug: 'goldsberry-orthodontics-ai-actions'"), 'goldsberry slug missing');
    assert(
      blog.includes('We call this AI Actions, and Goldsberry Orthodontics is one of the first practices using it.'),
      'goldsberry sentence changed',
    );
    assert(blog.includes("slug: 'missing-half-of-ai-seo-automation'"), 'missing half post missing');
    assert(blog.includes('/live-build'), 'missing half post does not point at the live build');
  }],
  ['retired product name is gone from the live site', () => {
    const root = new URL('../../..', import.meta.url);
    const hits: string[] = [];
    function walk(dir: string) {
      for (const entry of readdirSync(dir)) {
        const path = join(dir, entry);
        if (statSync(path).isDirectory()) {
          if (entry === 'node_modules' || entry === 'dist' || entry === 'dist-ssr') continue;
          walk(path);
          continue;
        }
        if (!/\.(tsx?|html|txt|md|json)$/.test(entry)) continue;
        if (entry === 'offer.test.ts') continue;
        const text = readFileSync(path, 'utf8');
        if (/visibility\s*fix/i.test(text)) hits.push(path);
      }
    }
    walk(new URL('./', root).pathname + 'client');
    const allowed = hits.filter((path) => !path.includes('goldsberry-orthodontics-ai-actions'));
    assert(allowed.length === 0, `retired name still in:\n${allowed.join('\n')}`);
  }],
  ['llms.txt lists the new offer and the parent line only', () => {
    assert(llms.includes(PARENT_BRAND_LINE), 'parent line missing');
    assert(!llms.includes('fripse.com') && !llms.includes('fripseai.com'), 'old Fripse URL still in llms.txt');
    assert(llms.includes('https://foundforai.com/live-build'), 'live build URL missing');
    assert(llms.includes('From $199/mo'), 'monitoring price missing');
    assert(!llms.includes('399'), 'old monitoring max price still in llms.txt');
    assert(llms.includes('$1,500 to $2,500'), 'ai actions price missing');
    assert(llms.includes('$500 setup'), 'receptionist setup missing');
    assert(llms.includes('$299'), 'receptionist monthly missing');
    assert(llms.includes('From $1,500'), 'workflow price missing');
    assert(llms.includes('https://foundforai.com/ai-training'), 'ai training URL missing from llms.txt');
  }],
  ['ai training page is prerendered, priced, and free of banned copy', () => {
    assert(routes.includes("path: '/ai-training', prerender: true, sitemap: true"), 'ai training route missing');
    const page = readFileSync(new URL('../pages/AiTraining.tsx', import.meta.url), 'utf8');
    const data = readFileSync(new URL('./ai-training.ts', import.meta.url), 'utf8');
    const footer = readFileSync(new URL('../components/Footer.tsx', import.meta.url), 'utf8');
    const app = readFileSync(new URL('../App.tsx', import.meta.url), 'utf8');
    const blob = `${page}\n${data}`;
    assert(app.includes('path="/ai-training"'), 'app route missing');
    assert(footer.includes('href="/ai-training"'), 'footer link missing');
    assert(page.includes("We'll train your staff to use AI."), 'headline missing');
    assert(page.includes('href={AI_TRAINING_BOOK_HREF}') || page.includes('href="/book-call"'), 'book a call href missing');
    assert(data.includes("AI_TRAINING_BOOK_HREF = '/book-call'"), 'booking route changed');
    assert(data.includes("AI_TRAINING_BOOK_LABEL = 'Book a call'"), 'book a call label missing');
    assert(AI_TRAINING_STRIPE_URL === 'https://buy.stripe.com/bJeaER5KgdLfchi0WZ3Nm0k', 'stripe url changed');
    assert(page.includes('href={AI_TRAINING_STRIPE_URL}'), 'buy now href missing');
    assert(page.includes('AI_TRAINING_BUY_LABEL'), 'buy now label missing');
    assert(data.includes("AI_TRAINING_BUY_LABEL = 'Buy now'"), 'buy now copy missing');
    assert(page.includes('target="_blank"'), 'buy now new tab missing');
    assert(page.includes('rel="noopener noreferrer"'), 'buy now rel missing');
    assert(!page.includes('buy.stripe.com/bJeaER5KgdLfchi0WZ3Nm0k?'), 'stripe tracking params');
    assert(page.includes('href={AI_TRAINING_CONTACT_HREF}') || data.includes("AI_TRAINING_CONTACT_HREF = '/contact'"), 'contact route missing');
    assert(data.includes("AI_TRAINING_CONTACT_HREF = '/contact'"), 'contact href changed');
    assert(
      AI_TRAINING_BOOKED_BANNER ===
        "Thanks! Your session is booked. We'll email you within one business day to schedule your time.",
      'banner copy changed',
    );
    assert(page.includes('role="status"'), 'status role missing');
    assert(page.includes('AI_TRAINING_BOOKED_BANNER'), 'banner copy not rendered from shared constant');
    assert(page.includes('useEffect'), 'banner must read the query param after mount');
    assert(isAiTrainingBookedSearch('?booked=1'), 'booked=1 should show banner');
    assert(isAiTrainingBookedSearch('booked=1'), 'booked=1 without question mark');
    assert(!isAiTrainingBookedSearch(''), 'banner must stay hidden without the param');
    assert(!isAiTrainingBookedSearch('?booked=0'), 'booked=0 must not show banner');
    assert(!isAiTrainingBookedSearch('?foo=1'), 'unrelated query must not show banner');
    assert(data.includes('Starting at $200 per 90-minute session.'), 'coaching price missing');
    assert(data.includes('Starting at $1,500 for a small team, priced by team size.'), 'workshop price missing');
    assert(data.includes("priceLabel: 'Contact us'"), 'brokerage price missing');
    assert(data.includes(AI_TRAINING_CUSTOM_FIT), 'custom fit line missing');
    assert(data.includes('may be able to'), 'custom fit hedge missing');
    assert(!/https?:\/\/[^\s'"]*custom.?fit/i.test(data), 'unverified custom fit url');
    for (const workshop of AI_TRAINING_WORKSHOPS) {
      assert(data.includes(workshop.href), `workshop href missing: ${workshop.href}`);
      assert(data.includes(workshop.title), `workshop title missing: ${workshop.title}`);
    }
    assert(AI_TRAINING_FAQS.length === 4, 'faq count');
    assert(AI_TRAINING_OFFERS.length === 3, 'offer count');
    assert(AI_TRAINING_PHOTOS.length === 3, 'workshop photo count');
    assert(AI_TRAINING_PHOTOS[0].src === '/events/june-2026-workshop-1.jpg', 'photo 1 path');
    assert(AI_TRAINING_PHOTOS[1].src === '/events/june-2026-workshop-2.jpg', 'photo 2 path');
    assert(AI_TRAINING_PHOTOS[2].src === '/events/june-2026-workshop-3.jpg', 'photo 3 path');
    assert(AI_TRAINING_PHOTOS[0].width === 1600 && AI_TRAINING_PHOTOS[0].height === 1200, 'photo 1 size');
    assert(AI_TRAINING_PHOTOS[2].width === 1200 && AI_TRAINING_PHOTOS[2].height === 1600, 'photo 3 size');
    assert(AI_TRAINING_TRAINER_PHOTO.src === '/events/dustin-crump.jpg', 'trainer photo path');
    for (const photo of AI_TRAINING_PHOTOS) {
      assert(photo.alt.trim().length > 0, 'photo alt');
      assert(!photo.alt.includes('\u2014') && !photo.alt.includes('\u2013'), 'dash in photo alt');
      assert(!/dustin|brian/i.test(photo.alt), 'named person in workshop photo alt');
    }
    assert(AI_TRAINING_TRAINER_PHOTO.alt.includes('Dustin Crump'), 'trainer alt');
    assert(page.includes('AI_TRAINING_PHOTOS'), 'page renders workshop photos');
    assert(!page.includes('ai-training-photo-slot'), 'placeholder slot still on page');
    assert(!data.includes('src: null'), 'placeholder src still in data');
    assert(!blob.includes('\u2014') && !blob.includes('\u2013'), 'dash in ai training copy');
    assert(!/openworks/i.test(blob), 'OpenWorks mentioned');
    assert(!/openai/i.test(blob), 'OpenAI mentioned');
    assert(!/fripse/i.test(blob), 'Fripse mentioned');
    assert(!/partnership/i.test(blob), 'partnership mentioned');
    assert(!/tesla/i.test(blob), 'past employer mentioned');
    assert(!/tel:|\(\d{3}\)|\d{3}[-.]\d{3}[-.]\d{4}/.test(blob), 'phone number');
    const schemas = buildAiTrainingSchemas();
    const json = JSON.stringify(schemas);
    assert(!json.includes('\u2014') && !json.includes('\u2013'), 'dash in ai training schema');
    const types = schemas.map((node) => (node as { '@type': string })['@type']);
    assert(types.includes('BreadcrumbList'), 'breadcrumb');
    assert(types.includes('FAQPage'), 'faq schema');
    assert(types.includes('Service'), 'service schema');
    const crumbs = schemas.find((node) => (node as { '@type': string })['@type'] === 'BreadcrumbList') as {
      itemListElement: Array<{ name: string; item: string }>;
    };
    assert(crumbs.itemListElement.length === 2, 'breadcrumb depth');
    assert(crumbs.itemListElement[0].name === 'Home', 'home crumb');
    assert(crumbs.itemListElement[1].name === 'AI Training', 'training crumb');
    assert(crumbs.itemListElement[1].item === AI_TRAINING_PAGE, 'training crumb url');
    const faq = schemas.find((node) => (node as { '@type': string })['@type'] === 'FAQPage') as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    assert(faq.mainEntity.length === AI_TRAINING_FAQS.length, 'faq schema count');
    AI_TRAINING_FAQS.forEach((item, index) => {
      assert(faq.mainEntity[index].name === item.q, `faq question ${index}`);
      assert(faq.mainEntity[index].acceptedAnswer.text === item.a, `faq answer ${index}`);
      assert(page.includes('AI_TRAINING_FAQS'), 'page does not render shared faqs');
    });
    const service = schemas.find((node) => (node as { '@type': string })['@type'] === 'Service') as {
      serviceType: string;
      provider: { '@id': string };
      areaServed: Array<{ '@type': string; name: string; sameAs: string[] }>;
      offers: Array<{
        name: string;
        url?: string;
        description?: string;
        priceSpecification?: { minPrice?: number; priceCurrency?: string; unitText?: string };
        price?: string;
      }>;
    };
    assert(service.serviceType === 'AI training', 'serviceType');
    assert(service.provider['@id'] === 'https://foundforai.com/#org', 'provider');
    assert(service.areaServed.length === 2, 'areaServed count');
    assert(service.areaServed[0].name === 'Salt Lake City', 'slc name');
    assert(service.areaServed[0]['@type'] === 'City', 'slc type');
    assert(service.areaServed[0].sameAs.includes('https://www.wikidata.org/wiki/Q23337'), 'slc wikidata');
    assert(service.areaServed[0].sameAs.includes('https://en.wikipedia.org/wiki/Salt_Lake_City'), 'slc wikipedia');
    assert(service.areaServed[1].name === 'Utah', 'utah name');
    assert(service.areaServed[1]['@type'] === 'State', 'utah type');
    assert(service.areaServed[1].sameAs.includes('https://www.wikidata.org/wiki/Q829'), 'utah wikidata');
    assert(service.areaServed[1].sameAs.includes('https://en.wikipedia.org/wiki/Utah'), 'utah wikipedia');
    assert(service.offers.length === 3, 'three offers');
    assert(service.offers[0].url === AI_TRAINING_STRIPE_URL, 'coaching offer url');
    assert(service.offers[0].priceSpecification?.minPrice === 200, 'coaching minPrice');
    assert(service.offers[0].priceSpecification?.priceCurrency === 'USD', 'coaching currency');
    assert(service.offers[0].priceSpecification?.unitText === '90-minute session', 'coaching unit');
    assert(service.offers[1].priceSpecification?.minPrice === 1500, 'workshop minPrice');
    assert(service.offers[1].priceSpecification?.priceCurrency === 'USD', 'workshop currency');
    assert(!('price' in service.offers[2]) && !service.offers[2].priceSpecification, 'brokerage must not have a price');
    assert(/contact us/i.test(service.offers[2].description || ''), 'brokerage contact us');
  }],
];

let failed = 0;
for (const [name, run] of tests) {
  try {
    run();
    console.log(`ok ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL ${name}`);
    console.error(error);
  }
}

if (failed > 0) process.exit(1);
