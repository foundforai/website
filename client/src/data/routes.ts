import { blogPosts } from './blog-posts';

export type ChangeFreq = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

export interface RouteEntry {
  path: string;
  prerender: boolean;
  sitemap: boolean;
  priority?: number;
  changefreq?: ChangeFreq;
  /**
   * ISO 8601 date (YYYY-MM-DD) reflecting the last meaningful content
   * change for this route. Drives <lastmod> in sitemap.xml and the
   * 7-day window the IndexNow cron uses to pick recent URLs to submit.
   * Update this when you actually change a page's content.
   */
  lastmod?: string;
}

// Default lastmod for static routes. The site was substantially refactored
// during the Replit -> Vercel migration; this is the cutover/baseline date.
// Going forward, when a static page's content actually changes, update its
// own lastmod (or this constant if the change spans many pages).
const STATIC_DEFAULT_LASTMOD = '2026-05-04';
const REVAMP_LASTMOD = '2026-10-27';

const STATIC_ROUTES: RouteEntry[] = [
  { path: '/', prerender: true, sitemap: true, priority: 1.0, changefreq: 'weekly', lastmod: '2026-12-31' },
  { path: '/ai-actions', prerender: true, sitemap: true, priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-11' },
  { path: '/ai-receptionist', prerender: true, sitemap: true, priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-26' },
  { path: '/ai-training', prerender: true, sitemap: true, priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-31' },
  { path: '/dental', prerender: true, sitemap: true, priority: 0.9, changefreq: 'monthly', lastmod: REVAMP_LASTMOD },
  { path: '/visibility', prerender: true, sitemap: true, priority: 0.9, changefreq: 'monthly', lastmod: REVAMP_LASTMOD },
  { path: '/case-studies', prerender: true, sitemap: true, priority: 0.7, changefreq: 'monthly', lastmod: '2026-12-11' },
  { path: '/case-studies/loxxie-hair-chatgpt', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-11' },
  { path: '/case-studies/salt-lake-orthodontist', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-11' },
  { path: '/audit', prerender: true, sitemap: true, priority: 0.9, changefreq: 'monthly', lastmod: REVAMP_LASTMOD },
  { path: '/scorecard', prerender: false, sitemap: false },
  { path: '/agentic-web-assessment', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: REVAMP_LASTMOD },
  { path: '/scorecard/results', prerender: false, sitemap: false },
  { path: '/services', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-11' },
  { path: '/live-build', prerender: true, sitemap: true, priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-08' },
  { path: '/playbook', prerender: true, sitemap: true, priority: 0.9, changefreq: 'monthly', lastmod: STATIC_DEFAULT_LASTMOD },
  { path: '/playbook/access', prerender: true, sitemap: false },
  { path: '/playbook/thanks', prerender: true, sitemap: false },
  { path: '/aeo', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: REVAMP_LASTMOD },
  { path: '/what-is-ai-seo', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: REVAMP_LASTMOD },
  { path: '/retrieval-layer-seo', prerender: true, sitemap: true, priority: 0.9, changefreq: 'monthly', lastmod: REVAMP_LASTMOD },
  { path: '/what-is-found-for-ai', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: REVAMP_LASTMOD },
  { path: '/ai-search-visibility', prerender: false, sitemap: false },
  { path: '/insights', prerender: false, sitemap: false },
  { path: '/about', prerender: true, sitemap: true, priority: 0.7, changefreq: 'monthly', lastmod: '2026-12-08' },
  { path: '/community', prerender: true, sitemap: true, priority: 0.7, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/community/unsubscribe', prerender: true, sitemap: false, lastmod: '2026-11-24' },
  { path: '/admin/community', prerender: true, sitemap: false, lastmod: '2026-11-24' },
  { path: '/contact', prerender: true, sitemap: true, priority: 0.7, changefreq: 'monthly', lastmod: STATIC_DEFAULT_LASTMOD },
  { path: '/book-call', prerender: true, sitemap: true, priority: 0.7, changefreq: 'monthly', lastmod: REVAMP_LASTMOD },
  { path: '/thank-you', prerender: true, sitemap: false },
  { path: '/blog', prerender: true, sitemap: true, priority: 0.8, changefreq: 'weekly', lastmod: '2026-12-11' },
  { path: '/tools', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: '2026-05-12' },
  { path: '/tools/llms-txt-generator', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: '2026-05-12' },
  { path: '/tools/schema-validator', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: '2026-05-12' },
  { path: '/faq/personas/delegating-owner-operator', prerender: true, sitemap: true, priority: 0.7, changefreq: 'monthly', lastmod: '2026-12-08' },
  { path: '/events', prerender: true, sitemap: true, priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/events/ai-visibility-workshop-june-2026', prerender: true, sitemap: true, priority: 0.7, changefreq: 'monthly', lastmod: '2026-11-23' },
  { path: '/events/put-ai-to-work-workshop-january-2027', prerender: true, sitemap: true, priority: 0.8, changefreq: 'weekly', lastmod: '2026-12-22' },
  { path: '/media', prerender: true, sitemap: true, priority: 0.6, changefreq: 'monthly', lastmod: STATIC_DEFAULT_LASTMOD },
  { path: '/media/small-lake-city-podcast', prerender: true, sitemap: true, priority: 0.6, changefreq: 'monthly', lastmod: '2026-12-08' },
  { path: '/privacy', prerender: true, sitemap: true, priority: 0.3, changefreq: 'yearly', lastmod: '2026-12-08' },
  { path: '/terms', prerender: true, sitemap: true, priority: 0.3, changefreq: 'yearly', lastmod: '2026-12-08' },
  { path: '/sms', prerender: false, sitemap: false },
  { path: '/refund-policy', prerender: true, sitemap: true, priority: 0.3, changefreq: 'yearly', lastmod: '2026-12-08' },
  // Standalone HTML pages (already static — not prerendered, but included in sitemap where appropriate)
  { path: '/ai-visibility', prerender: false, sitemap: false },
  { path: '/fix-plan', prerender: false, sitemap: false },
  { path: '/fix-plan/request', prerender: false, sitemap: false },
  { path: '/fix-plan/thanks', prerender: false, sitemap: false },
];

const BLOG_ROUTES: RouteEntry[] = blogPosts.map((p) => ({
  path: `/blog/${p.slug}`,
  prerender: true,
  sitemap: true,
  priority: 0.7,
  changefreq: 'monthly' as const,
  lastmod: p.dateModified || p.date,
}));

export const allRoutes: RouteEntry[] = [...STATIC_ROUTES, ...BLOG_ROUTES];

export const prerenderPaths: string[] = allRoutes
  .filter((r) => r.prerender)
  .map((r) => r.path);

export const sitemapEntries: RouteEntry[] = allRoutes.filter((r) => r.sitemap);
