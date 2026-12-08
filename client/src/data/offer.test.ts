import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pricing } from './pricing.ts';
import { LIVE_BUILD_BOOKING_URL, PARENT_BRAND_LINE } from './site.ts';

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
    assert(llms.includes('$199 to $399'), 'monitoring price missing');
    assert(llms.includes('$1,500 to $2,500'), 'ai actions price missing');
    assert(llms.includes('$500 setup'), 'receptionist setup missing');
    assert(llms.includes('$299'), 'receptionist monthly missing');
    assert(llms.includes('From $1,500'), 'workflow price missing');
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
