import PageLayout from '@/components/PageLayout';
import { CtaBand, FaqList, HowItWorks, ProofSection, SampleReport, TierGrid } from '@/components/marketing/RevampBlocks';
import { HOME_FAQS } from '@/data/revamp-copy';
import BookLiveBuildLink from '@/components/BookLiveBuildLink';
import { AUDIT_CTA_LABEL, AUDIT_PATH, LIVE_BUILD_CTA_LABEL } from '@/data/site';
import { breadcrumbList } from '@/lib/breadcrumb';
import { faqPageSchema, tierServiceSchemas } from '@/lib/revamp-schema';

const PAGE = 'https://foundforai.com/';

const schemas = [
  breadcrumbList([{ name: 'Home', url: PAGE }]),
  faqPageSchema('https://foundforai.com/#faq', HOME_FAQS),
  ...tierServiceSchemas('https://foundforai.com/services'),
];

export default function Home() {
  return (
    <PageLayout
      title="Get found by AI. Then put it to work. | Found For AI"
      description="Utah businesses use Found For AI to show up when people ask ChatGPT and Gemini, and to hand the boring work to AI. Start with one free live build."
      canonical="https://foundforai.com/"
      schemas={schemas}
    >
      <div className="revamp">
        <section className="revamp-hero">
          <div className="revamp-wrap revamp-hero-grid">
            <div>
              <span className="revamp-eyebrow">Salt Lake City, Utah</span>
              <h1>
                Get found by AI. <em>Then put it to work.</em>
              </h1>
              <p className="revamp-lead">
                Utah businesses use Found For AI to show up when people ask ChatGPT and Gemini, and to hand the boring work to AI. Start with one free live build.
              </p>
              <div className="revamp-ctas">
                <BookLiveBuildLink className="revamp-btn">
                  {LIVE_BUILD_CTA_LABEL}
                </BookLiveBuildLink>
                <a href={AUDIT_PATH} className="revamp-btn ghost">
                  {AUDIT_CTA_LABEL}
                </a>
              </div>
              <ul className="revamp-ticks">
                <li>Free</li>
                <li>30 minutes</li>
                <li>You keep what we build</li>
              </ul>
            </div>
            <SampleReport />
          </div>
        </section>

        <section className="revamp-section">
          <div className="revamp-wrap">
            <h2>Getting mentioned is only half of it.</h2>
            <p className="revamp-sub">
              AI assistants are getting better at finding businesses. Plenty of sites still lose the customer right after.
            </p>
            <div className="revamp-grid3">
              <article className="revamp-card">
                <div className="revamp-ic">1</div>
                <h3>Stuck at the widget</h3>
                <p>The assistant finds you, then can't figure out your booking widget.</p>
              </article>
              <article className="revamp-card">
                <div className="revamp-ic">2</div>
                <h3>Request never sent</h3>
                <p>It can't tell what you need from a new patient or customer, so it gives up.</p>
              </article>
              <article className="revamp-card">
                <div className="revamp-ic">3</div>
                <h3>Phone tag</h3>
                <p>When a request does come through, it's missing details and your team chases it.</p>
              </article>
            </div>
          </div>
        </section>

        <HowItWorks />

        <CtaBand
          title="Bring one task. We'll build it with you."
          body="Free, 30 minutes, and you keep what we build. Or get the free audit if you want to see where an assistant gets stuck."
        />

        <ProofSection title="It's already working." />
        <TierGrid />
        <FaqList items={HOME_FAQS} />
        <CtaBand
          title="Ready when you are."
          body="Book a free live build, or get the free audit."
        />
      </div>
    </PageLayout>
  );
}
