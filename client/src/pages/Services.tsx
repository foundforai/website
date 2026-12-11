import { Link } from 'wouter';
import PageLayout from '@/components/PageLayout';
import { CtaBand, FaqList, TierGrid } from '@/components/marketing/RevampBlocks';
import { HOME_FAQS } from '@/data/revamp-copy';
import { pricing } from '@/data/pricing';
import BookLiveBuildLink from '@/components/BookLiveBuildLink';
import { AUDIT_CTA_LABEL, AUDIT_PATH, LIVE_BUILD_CTA_LABEL } from '@/data/site';
import { breadcrumbList } from '@/lib/breadcrumb';
import { faqPageSchema, tierServiceSchemas } from '@/lib/revamp-schema';

const PAGE = 'https://foundforai.com/services';

const schemas = [
  breadcrumbList([
    { name: 'Home', url: 'https://foundforai.com/' },
    { name: 'Services', url: PAGE },
  ]),
  faqPageSchema(`${PAGE}#faq`, HOME_FAQS),
  ...tierServiceSchemas(PAGE),
];

export default function Services() {
  return (
    <PageLayout
      title="Get found in AI, then put AI to work | Found For AI"
      description={`Step 1, Monitoring + Visibility, is ${pricing.monitoring.priceLabel} ${pricing.monitoring.cadenceLabel}. Step 2, Put AI to work: AI Actions Setup ${pricing.setup.priceLabel} ${pricing.setup.cadenceLabel}, AI Receptionist ${pricing.receptionist.priceLabel} with ${pricing.receptionist.cadenceLabel}, and Workflow Setup ${pricing.workflow.priceLabel} ${pricing.workflow.cadenceLabel}.`}
      canonical={PAGE}
      schemas={schemas}
    >
      <div className="revamp">
        <section className="revamp-hero">
          <div className="revamp-wrap" style={{ maxWidth: 800 }}>
            <span className="revamp-eyebrow">Services</span>
            <h1>Step 1: get found. Step 2: put AI to work.</h1>
            <p className="revamp-lead">
              Monitoring and visibility is how assistants find you. AI Actions, an AI Receptionist, and workflow setup are how the work gets done. Start with a free live build, or get the free audit.
            </p>
            <div className="revamp-ctas">
              <BookLiveBuildLink className="revamp-btn">
                {LIVE_BUILD_CTA_LABEL}
              </BookLiveBuildLink>
              <Link href={AUDIT_PATH} className="revamp-btn ghost">
                {AUDIT_CTA_LABEL}
              </Link>
            </div>
          </div>
        </section>

        <TierGrid />

        <section className="revamp-section" id="enterprise">
          <div className="revamp-wrap">
            <h2>Multi-location and agencies</h2>
            <p className="revamp-sub">
              Custom scoping when one location is not the whole job. We keep the conversation on the footprint you actually have.
            </p>
            <div className="revamp-grid3">
              <article className="revamp-card" data-testid="card-enterprise-multilocation">
                <h3>Multi-location and multi-brand</h3>
                <p>Rollouts across many locations, with each location's facts kept clear and one place to govern them.</p>
              </article>
              <article className="revamp-card" data-testid="card-enterprise-agency">
                <h3>Agency partnerships</h3>
                <p>We handle the AI Actions and visibility layer while you keep the client relationship.</p>
              </article>
              <article className="revamp-card" data-testid="card-enterprise-reporting">
                <h3>Custom programs and reporting</h3>
                <p>Scoping and reporting shaped to your stakeholders, from a first audit through month to month checks.</p>
              </article>
            </div>
            <div className="revamp-ctas">
              <Link href="/book-call" className="revamp-btn">
                Request a consult
              </Link>
            </div>
            <p className="revamp-note" style={{ textAlign: 'left' }}>
              Tell us about the footprint. We'll reply by email. This doesn't book anything.
            </p>
          </div>
        </section>

        <section className="revamp-section alt">
          <div className="revamp-wrap revamp-prose">
            <h2>What a setup includes</h2>
            <p>
              Delivered in {pricing.deliveryBusinessDays} business days. We Fix It Free for {pricing.fixItFreeDays} days if something we set up is wrong, missing, or breaks.
            </p>
            <ul className="revamp-list">
              <li>The action you care about, usually a consult or quote request</li>
              <li>A services and hours lookup</li>
              <li>A confirmation step the customer sees before the request is sent</li>
              <li>Routing into the inbox you already use</li>
              <li>A re-test after the work ships</li>
            </ul>
            <p style={{ marginTop: 18 }}>
              <Link href="/ai-actions" className="revamp-link">
                Read how AI Actions work →
              </Link>
            </p>
            <p style={{ marginTop: 12 }}>
              <Link href="/case-studies/loxxie-hair-chatgpt" className="revamp-link">
                Case study: Loxxie Hair in ChatGPT →
              </Link>
            </p>
            <h2 style={{ marginTop: 36 }}>Workflow Setup</h2>
            <p>
              Workflow Setup takes the task from your live build, such as quotes, follow-ups, bookings, review replies, or intake forms, and sets it up in the tools you already use. {pricing.workflow.priceLabel} {pricing.workflow.cadenceLabel}. Delivered in {pricing.deliveryBusinessDays} business days, with We Fix It Free for {pricing.fixItFreeDays} days.
            </p>
            <h2 style={{ marginTop: 36 }}>AI Receptionist</h2>
            <p>
              AI Receptionist answers your phone line when staff can't. It talks with callers naturally, answers common questions such as hours and services, and books, reschedules, or routes callers into the tools you already use. {pricing.receptionist.priceLabel}, {pricing.receptionist.cadenceLabel}. Found For AI sets it up and is the local first call for changes.
            </p>
            <p>
              A fit for phone-heavy local businesses such as dental and orthodontic offices, salons, auto repair, and HVAC.
            </p>
            <p style={{ marginTop: 18 }}>
              <Link href="/ai-receptionist" className="revamp-link">
                See AI Receptionist →
              </Link>
            </p>
          </div>
        </section>

        <FaqList items={HOME_FAQS} />
        <CtaBand
          title="Start with one task."
          body="Book a free live build, or get the free audit to see what assistants find."
        />
      </div>
    </PageLayout>
  );
}
