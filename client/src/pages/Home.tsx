import { Link } from 'wouter';
import PageLayout from '@/components/PageLayout';
import { CtaBand, FaqList } from '@/components/marketing/RevampBlocks';
import {
  HOME_CTA_LABEL,
  HOME_DALLAS_APEX_PLACEHOLDER,
  HOME_DESCRIPTION,
  HOME_FAQS,
  HOME_HEADLINE,
  HOME_LOXXIE_BODY,
  HOME_LOXXIE_HREF,
  HOME_LOXXIE_LINK_LABEL,
  HOME_LOXXIE_TITLE,
  HOME_OFFERS,
  HOME_OFFERS_SUB,
  HOME_OFFERS_TITLE,
  HOME_PROBLEM_BODY,
  HOME_PROBLEM_TITLE,
  HOME_PROOF_TITLE,
  HOME_SUBLINE,
  HOME_TITLE,
  HOME_WHY_BODY,
  HOME_WHY_POINTS,
  HOME_WHY_TITLE,
} from '@/data/homepage-copy';
import { AUDIT_PATH } from '@/data/site';
import { breadcrumbList } from '@/lib/breadcrumb';
import { faqPageSchema, homeOfferSchemas } from '@/lib/revamp-schema';

const PAGE = 'https://foundforai.com/';

const schemas = [
  breadcrumbList([{ name: 'Home', url: PAGE }]),
  faqPageSchema('https://foundforai.com/#faq', HOME_FAQS),
  ...homeOfferSchemas(PAGE),
];

function VisibilitySample() {
  return (
    <div className="revamp-chat" data-testid="visibility-sample">
      <div className="revamp-chat-top">
        <span>Sample assistant answer</span>
        <span className="revamp-tag">Example</span>
      </div>
      <div className="revamp-msgs">
        <div className="revamp-bubble user">Who is a good local business for this?</div>
        <div className="revamp-bubble bot">
          Here are three businesses people often hear about: Example Shop, Sample Studio, and Demo Co.
        </div>
      </div>
      <p className="revamp-cap">Example only. Assistants usually name a short list.</p>
    </div>
  );
}

export default function Home() {
  return (
    <PageLayout
      title={HOME_TITLE}
      description={HOME_DESCRIPTION}
      canonical="https://foundforai.com/"
      schemas={schemas}
    >
      <div className="revamp">
        <section className="revamp-hero">
          <div className="revamp-wrap revamp-hero-grid">
            <div>
              <span className="revamp-eyebrow">AI visibility</span>
              <h1>{HOME_HEADLINE}</h1>
              <p className="revamp-lead">{HOME_SUBLINE}</p>
              <div className="revamp-ctas">
                <Link href={AUDIT_PATH} className="revamp-btn" data-testid="button-home-visibility-check">
                  {HOME_CTA_LABEL}
                </Link>
              </div>
            </div>
            <VisibilitySample />
          </div>
        </section>

        <section className="revamp-section">
          <div className="revamp-wrap">
            <h2>{HOME_PROBLEM_TITLE}</h2>
            <p className="revamp-sub">{HOME_PROBLEM_BODY}</p>
          </div>
        </section>

        <section className="revamp-section alt">
          <div className="revamp-wrap">
            <h2>{HOME_WHY_TITLE}</h2>
            <p className="revamp-sub">{HOME_WHY_BODY}</p>
            <div className="revamp-grid3">
              {HOME_WHY_POINTS.map((point) => (
                <article className="revamp-card" key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="revamp-section">
          <div className="revamp-wrap">
            <h2>{HOME_PROOF_TITLE}</h2>
            <p className="revamp-sub">Published client work only. No invented results.</p>
            <div className="revamp-grid2">
              <article className="revamp-card" data-testid="proof-loxxie">
                <span className="revamp-eyebrow">Case study</span>
                <h3>{HOME_LOXXIE_TITLE}</h3>
                <p>{HOME_LOXXIE_BODY}</p>
                <p style={{ marginTop: 18 }}>
                  <Link href={HOME_LOXXIE_HREF} className="revamp-link">
                    {HOME_LOXXIE_LINK_LABEL}
                  </Link>
                </p>
              </article>
              <article className="revamp-card placeholder" data-testid="proof-dallas-apex-placeholder">
                <span className="revamp-placeholder-label">Placeholder</span>
                <h3>Dallas Apex</h3>
                <p>{HOME_DALLAS_APEX_PLACEHOLDER}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="revamp-section alt" id="offers">
          <div className="revamp-wrap">
            <h2>{HOME_OFFERS_TITLE}</h2>
            <p className="revamp-sub">{HOME_OFFERS_SUB}</p>
            <div className="revamp-tiers">
              {HOME_OFFERS.map((offer) => (
                <article className="revamp-tier" key={offer.id} data-testid={`offer-${offer.id}`}>
                  <h3>{offer.name}</h3>
                  <div className="revamp-price">
                    {offer.price} <small>{offer.cadence}</small>
                  </div>
                  <ul>
                    {offer.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {'moreHref' in offer && offer.moreHref && offer.moreLabel ? (
                    <p className="revamp-offer-more">
                      <Link href={offer.moreHref} className="revamp-link">
                        {offer.moreLabel}
                      </Link>
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
            <div className="revamp-ctas" style={{ justifyContent: 'center' }}>
              <Link href={AUDIT_PATH} className="revamp-btn" data-testid="button-home-visibility-check-offers">
                {HOME_CTA_LABEL}
              </Link>
            </div>
          </div>
        </section>

        <FaqList items={HOME_FAQS} />
        <CtaBand
          title="See whether assistants name your business."
          body="Get a free AI visibility check. We look at what assistants find, and we send a plain report."
          href={AUDIT_PATH}
          label={HOME_CTA_LABEL}
          secondaryLabel=""
        />
      </div>
    </PageLayout>
  );
}
