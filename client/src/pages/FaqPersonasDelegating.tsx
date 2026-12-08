import PageLayout from '@/components/PageLayout';
import { pricing } from '@/data/pricing';
import { LIVE_BUILD_BOOKING_URL } from '@/data/site';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { breadcrumbList } from '@/lib/breadcrumb';

const FAQS = [
  {
    q: "Why doesn't my business show up when I ask ChatGPT about it?",
    a: `The most common reason is that your website has no structured data. That layer tells AI tools what you do, who you serve, and where you operate. Without it, they have nothing clean to read. ${pricing.monitoring.name} is ${pricing.monitoring.priceLabel} ${pricing.monitoring.cadenceLabel}, and the first month covers those fixes. Nobody can promise an assistant will name you.`,
  },
  {
    q: "How do I get my business to show up in ChatGPT, Gemini, and Perplexity?",
    a: "Most small business sites fail on all three things you need to show up. First: your site has to be machine-readable — structured data describing your business, services, and service areas in a format AI parsers expect. Second: you need consistent off-site corroboration — directory listings, citations, and mentions so the AI can cross-check and trust what your site claims. Third: your content has to answer the specific questions people actually ask AI tools, not the keywords they used to type into Google. The work installs the structured layer, audits trust signals, and checks whether ChatGPT, Gemini, Perplexity, and Claude can find and describe the business when asked. That is not a promise they will recommend you.",
  },
  {
    q: "Is AI search a real thing or just hype I should ignore?",
    a: "It's real. A large share of the questions people used to type into Google now get asked inside an assistant: \"best HVAC company near me,\" \"who should I hire to train my dog,\" \"good CPA for a contractor.\" Google AI Overviews now answer directly across a broad share of searches instead of just listing links. The shift isn't that Google dies. It's that a chunk of high-intent research now happens inside an AI tool that names only a handful of businesses. If you're not one of the names it gives, you never get the shot. You don't need to panic either. You need a clear diagnosis and a fix.",
  },
  {
    q: "How do I know if my AI visibility work is actually working — like, what do I look at?",
    a: "Ask ChatGPT, Gemini, Perplexity, and Claude the questions your customers would ask, and track whether your business gets named, how it gets described, and whether the details are accurate. Nobody can honestly promise a recommendation rate. Run those checks before the work starts, then again after, then monthly. Secondary signals include referral traffic tagged as coming from AI tools and direct inbound that mentions an assistant by name.",
  },
  {
    q: "Do I need to hire someone to handle AI search the way my CPA handles my taxes, or is there a tool that just does it?",
    a: "There are tools, but none of them do the actual fix — they mostly report on where you stand. The work itself is part technical (installing structured data, fixing how your site is parsed) and part editorial (writing content that answers the questions AI tools are asked). It's closer to your CPA than to QuickBooks: you can buy software that tells you something is wrong, but you still need someone to do the work correctly the first time. For most owner-operators, the right move is a one-time done-for-you install to set up the fix, then light ongoing monitoring so it stays tuned as the AI tools keep changing. FoundForAI works exactly that way — a custom engagement scoped to your business, delivered in about a week and backed by a 60-day We Fix It Free guarantee, with ongoing optimization available after.",
  },
  {
    q: "What's the difference between AI SEO (AEO/GEO) and regular SEO, and do I need both?",
    a: `Regular SEO is for Google's list of links. AEO and GEO are for AI tools that give one answer instead of a list. They use structured data, a clear business name, and the same facts in more than one place. ${pricing.monitoring.name} is ${pricing.monitoring.priceLabel} ${pricing.monitoring.cadenceLabel}, and the first month covers the AI-side fixes. You can keep regular SEO too. Nobody can promise a recommendation.`,
  },
  {
    q: "How much should a small business owner expect to pay to get found in ChatGPT and other AI tools?",
    a: `The free live build is ${pricing.liveBuild.priceLabel}. The free AI Actions Audit is ${pricing.audit.priceLabel}. Step 1, Monitoring + Visibility, is ${pricing.monitoring.priceLabel} ${pricing.monitoring.cadenceLabel}. Step 2, Put AI to work: AI Actions Setup is ${pricing.setup.priceLabel} ${pricing.setup.cadenceLabel}, AI Receptionist is ${pricing.receptionist.priceLabel} with ${pricing.receptionist.cadenceLabel}, and Workflow Setup is ${pricing.workflow.priceLabel.toLowerCase()} ${pricing.workflow.cadenceLabel}. AI Actions Setup and Workflow Setup are delivered in ${pricing.deliveryBusinessDays} business days and include We Fix It Free for ${pricing.fixItFreeDays} days. Multi-location and agency work is scoped separately. A written proposal confirms the exact fee before work starts.`,
  },
  {
    q: "My SEO guy says he's \"adding AI services\" — is that the same thing as hiring an AI visibility specialist?",
    a: `Probably not. Ask what schema he installs and whether he can show the JSON-LD. Ask whether he queries ChatGPT, Gemini, Perplexity, and Claude before and after. Ask how he handles llms.txt and AI crawler access. Vague answers mean the work is not really there. ${pricing.monitoring.name} is ${pricing.monitoring.priceLabel} ${pricing.monitoring.cadenceLabel}, and the first month covers those fixes.`,
  },
  {
    q: "How long does it take before AI tools like ChatGPT actually start mentioning my business after the work is done?",
    a: `Nobody can say when an assistant will mention you, or promise that it will. Some tools read a public page change sooner than others. ${pricing.monitoring.name} is ${pricing.monitoring.priceLabel} ${pricing.monitoring.cadenceLabel}. The first month covers the fixes, and later months re-test. If something we set up breaks within ${pricing.fixItFreeDays} days, we fix it free.`,
  },
  {
    q: "If I do nothing about AI search right now, am I going to lose customers to competitors who already did this?",
    a: `Some people ask an assistant for a business and get a short list of names. If you are not on the list, you never saw the question. Nobody can promise you will be named. Start with the free audit, or book a free live build at ${LIVE_BUILD_BOOKING_URL}.`,
  },
  {
    q: "Do I need to learn any of this to make it work, or can I just hand it off?",
    a: `You can hand it off. It starts with a 20-minute intake call. ${pricing.monitoring.name} is ${pricing.monitoring.priceLabel} ${pricing.monitoring.cadenceLabel}, and the first month covers the fixes. We need your services, where you work, and who you serve, plus website access or a contact at your web agency. After that you get a plain monthly report. You check the report. You do not have to do the work.`,
  },
  {
    q: "What do I actually need to provide to get started — what's on me versus on you?",
    a: "The intake list is short. Your business details — services, service areas, hours, specialties — usually captured in a 20-minute call. Website admin access, or a contact at your web agency if you use one. Google Business Profile access. Any existing customer reviews or case studies worth surfacing. FoundForAI handles everything else: structured data installation, content adjustments, AI crawler configuration, and before/after verification across ChatGPT, Gemini, Perplexity, and Claude. Most clients say the intake takes less time than filling out a new patient form at a doctor's office.",
  },
  {
    q: "How do I verify the work was actually done if I'm not technical enough to check it myself?",
    a: "Three checks any non-technical business owner can run. First: paste your URL into Google's Rich Results Test (search for it — it's free) — if structured data was installed, it shows up there in plain terms. Second: ask ChatGPT, Gemini, or Perplexity \"best [your service] in [your city]\" before and after the engagement — if your business gets named and the details are accurate, the work landed. Third: ask your provider to walk you through both checks on a screen share — if they dodge it, something's wrong. FoundForAI sends a verification report showing all three before and after for every engagement. You don't need to dig for it.",
  },
];

const PAGE_URL = 'https://foundforai.com/faq/personas/delegating-owner-operator';

export default function FaqPersonasDelegating() {
  const pageSchemas = [
    breadcrumbList([
      { name: 'Home', url: 'https://foundforai.com/' },
      { name: 'FAQ', url: 'https://foundforai.com/faq/personas/delegating-owner-operator' },
    ]),
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      "url": PAGE_URL,
      "name": "AI Visibility FAQ for Owner-Operators | Found For AI",
      "isPartOf": { "@id": "https://foundforai.com/#website" },
      "about": { "@id": "https://foundforai.com/#org" },
      "description": "Plain-language answers for owner-operators about getting their business found by ChatGPT, Gemini, Perplexity, and Claude — what it costs, how to measure it, and how it differs from regular SEO.",
      "inLanguage": "en-US",
      "primaryImageOfPage": "https://foundforai.com/found-for-ai-logo-white.png",
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      "url": PAGE_URL,
      "isPartOf": { "@id": `${PAGE_URL}#webpage` },
      "mainEntity": FAQS.map((f) => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a,
        },
      })),
    },
  ];

  return (
    <PageLayout
      title="AI Visibility FAQ for Owner-Operators | Found For AI"
      description="Plain-language answers for owner-operators about getting their business found by ChatGPT, Gemini, Perplexity, and Claude — what it costs, how to measure it, and how it differs from regular SEO."
      canonical={PAGE_URL}
      schemas={pageSchemas}
    >
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              FAQ · For owner-operators delegating their AI visibility
            </p>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              The questions owner-operators ask AI tools about getting found
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              These are the real questions small business owners ask ChatGPT, Gemini, Perplexity, and Claude when they realize their business isn't showing up. Below are direct, no-hype answers — what's actually happening, what to do about it, and what it costs.
            </p>
          </div>

          <div className="space-y-10">
            {FAQS.map((f, i) => (
              <article key={i} className="border-b border-border pb-10 last:border-b-0">
                <h2
                  className="text-xl md:text-2xl font-semibold mb-4 leading-snug"
                  style={{ color: '#0F5FDB' }}
                >
                  {f.q}
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {f.a}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 p-8 md:p-10 rounded-2xl bg-muted/40 border border-border text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Want to see how AI tools describe your business right now?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Run a free AI Visibility Check. We show you what ChatGPT, Gemini, Perplexity, and Claude say — or don't say — about your business, and exactly what to fix.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/audit">
                <Button size="lg" className="inline-flex items-center gap-2" data-testid="cta-faq-audit">
                  Run my free check <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/book-call">
                <Button size="lg" variant="outline" data-testid="cta-faq-book-call">
                  Request a consult
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
