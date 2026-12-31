import { readFileSync } from 'node:fs';
import {
  HOME_CTA_LABEL,
  HOME_DALLAS_APEX_PLACEHOLDER,
  HOME_DESCRIPTION,
  HOME_FAQS,
  HOME_HEADLINE,
  HOME_LOXXIE_BODY,
  HOME_OFFERS,
  HOME_TITLE,
} from './homepage-copy.ts';
import { AUDIT_PATH } from './site.ts';

const schemaSource = readFileSync(new URL('../lib/revamp-schema.ts', import.meta.url), 'utf8');

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const homePage = readFileSync(new URL('../pages/Home.tsx', import.meta.url), 'utf8');
const homeCopy = readFileSync(new URL('./homepage-copy.ts', import.meta.url), 'utf8');
const llms = readFileSync(new URL('../../public/llms.txt', import.meta.url), 'utf8');
const homepageBlob = `${homePage}\n${homeCopy}`;

const FORBIDDEN = [
  { name: 'em dash', test: (text: string) => text.includes('\u2014') },
  { name: 'en dash', test: (text: string) => text.includes('\u2013') },
  { name: 'WebMCP', test: (text: string) => /webmcp/i.test(text) },
  { name: 'OpenWorks', test: (text: string) => /openworks/i.test(text) },
  { name: 'OpenAI', test: (text: string) => /openai/i.test(text) },
  { name: 'Fripse', test: (text: string) => /fripse/i.test(text) },
  { name: 'phone number', test: (text: string) => /tel:|\(\d{3}\)|\d{3}[-.]\d{3}[-.]\d{4}/.test(text) },
];

const tests: Array<[string, () => void]> = [
  ['homepage headline, CTA, and audit route', () => {
    assert(
      HOME_HEADLINE ===
        'AI visibility: when someone asks ChatGPT for a business like yours, you show up.',
      'headline changed',
    );
    assert(HOME_CTA_LABEL === 'Get a free AI visibility check', 'cta label changed');
    assert(AUDIT_PATH === '/audit', 'audit path changed');
    assert(homePage.includes('HOME_HEADLINE'), 'homepage missing headline');
    assert(homePage.includes('AUDIT_PATH'), 'homepage missing audit path');
    assert(homePage.includes('HOME_CTA_LABEL'), 'homepage missing cta');
    assert(!homePage.includes('BookLiveBuildLink'), 'homepage still books a live build');
    assert(!homePage.includes('ProofSection'), 'homepage still uses orthodontist proof');
    assert(!homePage.includes('TierGrid'), 'homepage still uses the old offer grid');
    assert(!/orthodont/i.test(homepageBlob), 'homepage still mentions orthodontist');
    assert(!/free live build/i.test(homepageBlob), 'homepage still features the free build');
  }],
  ['homepage proof uses published Loxxie facts and a Dallas Apex placeholder', () => {
    assert(HOME_LOXXIE_BODY.includes('Loxxie Hair'), 'loxxie name missing');
    assert(HOME_LOXXIE_BODY.includes('292'), 'loxxie offer count missing');
    assert(HOME_LOXXIE_BODY.includes('December 11, 2026'), 'loxxie launch date missing');
    assert(HOME_LOXXIE_BODY.includes('Salt Lake City, Utah'), 'loxxie location missing');
    assert(homePage.includes('HOME_LOXXIE_HREF'), 'loxxie link missing');
    assert(HOME_DALLAS_APEX_PLACEHOLDER === 'Dallas Apex results: pending client approval', 'placeholder text changed');
    assert(homePage.includes('placeholder'), 'placeholder styling missing');
  }],
  ['homepage lists the three offers and training path', () => {
    assert(HOME_OFFERS.length === 3, 'expected three offers');
    assert(HOME_OFFERS[0].name === 'Monthly AI Visibility', 'monthly offer missing');
    assert(HOME_OFFERS[0].price === '$199 to $399', 'monthly price missing');
    assert(HOME_OFFERS[1].name === 'Staff AI Training', 'training offer missing');
    assert(HOME_OFFERS[1].moreHref === '/ai-training', 'training path missing');
    assert(HOME_OFFERS[2].name === 'One-time AI Setup', 'setup offer missing');
    assert(HOME_OFFERS[2].price === 'From $1,500', 'setup price missing');
    assert(homePage.includes('/ai-training') || homeCopy.includes('/ai-training'), 'training link missing');
  }],
  ['homepage FAQ keeps the honest guarantee and matches schema', () => {
    const guarantee = HOME_FAQS.find((item) => item.q === 'Can you guarantee AI will recommend me?');
    assert(guarantee, 'guarantee question missing');
    assert(guarantee.a.startsWith('No one honestly can.'), 'guarantee answer changed too far');
    assert(HOME_FAQS.length >= 4 && HOME_FAQS.length <= 6, 'faq count out of range');
    assert(homePage.includes('faqPageSchema('), 'homepage faq schema missing');
    assert(homePage.includes('HOME_FAQS'), 'homepage faq source missing');
    assert(schemaSource.includes('export function homeOfferSchemas'), 'home offer schema helper missing');
    assert(schemaSource.includes("HOME_OFFERS[0]"), 'schema monthly offer source missing');
    assert(schemaSource.includes("HOME_OFFERS[1]"), 'schema training offer source missing');
    assert(schemaSource.includes("HOME_OFFERS[2]"), 'schema setup offer source missing');
    assert(schemaSource.includes("lowPrice: '200'"), 'schema coaching price missing');
    assert(schemaSource.includes("lowPrice: '1500'"), 'schema workshop price missing');
    assert(schemaSource.includes('pricing.monitoring.lowPrice'), 'schema monthly price missing');
    assert(schemaSource.includes('pricing.workflow.lowPrice'), 'schema setup price missing');
  }],
  ['homepage copy has no dashes, jargon, or banned names', () => {
    for (const rule of FORBIDDEN) {
      assert(!rule.test(homepageBlob), `homepage copy contains ${rule.name}`);
      assert(!rule.test(HOME_TITLE), `homepage title contains ${rule.name}`);
      assert(!rule.test(HOME_DESCRIPTION), `homepage description contains ${rule.name}`);
      assert(!rule.test(JSON.stringify(HOME_FAQS)), `homepage faq contains ${rule.name}`);
      assert(!rule.test(schemaSource.slice(schemaSource.indexOf('export function homeOfferSchemas'))), `homepage schema contains ${rule.name}`);
    }
  }],
  ['llms.txt homepage summary matches the new offer set', () => {
    assert(llms.includes('AI visibility: when someone asks ChatGPT for a business like yours, you show up.'), 'llms homepage summary missing');
    assert(llms.includes('Monthly AI Visibility'), 'llms monthly offer missing');
    assert(llms.includes('Staff AI Training'), 'llms training offer missing');
    assert(llms.includes('One-time AI Setup'), 'llms setup offer missing');
    assert(!llms.includes('Home. Get found by AI, then put it to work.'), 'old homepage summary still in llms.txt');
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
