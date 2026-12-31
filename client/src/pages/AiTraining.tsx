import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import PageLayout from '@/components/PageLayout';
import { CtaBand } from '@/components/marketing/RevampBlocks';
import {
  AI_TRAINING_BOOK_HREF,
  AI_TRAINING_BOOK_LABEL,
  AI_TRAINING_BOOKED_BANNER,
  AI_TRAINING_BUY_LABEL,
  AI_TRAINING_CONTACT_HREF,
  AI_TRAINING_CONTACT_LABEL,
  AI_TRAINING_CUSTOM_FIT,
  AI_TRAINING_DESCRIPTION,
  AI_TRAINING_FAQS,
  AI_TRAINING_OFFERS,
  AI_TRAINING_OG_IMAGE,
  AI_TRAINING_PAGE,
  AI_TRAINING_PHOTOS,
  AI_TRAINING_TRAINER_PHOTO,
  AI_TRAINING_STRIPE_URL,
  AI_TRAINING_TITLE,
  AI_TRAINING_WORKSHOPS,
  buildAiTrainingSchemas,
  isAiTrainingBookedSearch,
} from '@/data/ai-training';

const schemas = buildAiTrainingSchemas();

function OfferCtas({ offerId }: { offerId: (typeof AI_TRAINING_OFFERS)[number]['id'] }) {
  if (offerId === 'coaching') {
    return (
      <div className="revamp-ctas">
        <a
          href={AI_TRAINING_STRIPE_URL}
          className="revamp-btn"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="button-buy-now-coaching"
        >
          {AI_TRAINING_BUY_LABEL}
        </a>
        <Link href={AI_TRAINING_BOOK_HREF} className="revamp-btn ghost">
          {AI_TRAINING_BOOK_LABEL}
        </Link>
      </div>
    );
  }

  if (offerId === 'brokerage') {
    return (
      <div className="revamp-ctas">
        <Link href={AI_TRAINING_CONTACT_HREF} className="revamp-btn">
          {AI_TRAINING_CONTACT_LABEL}
        </Link>
      </div>
    );
  }

  return (
    <div className="revamp-ctas">
      <Link href={AI_TRAINING_BOOK_HREF} className="revamp-btn">
        {AI_TRAINING_BOOK_LABEL}
      </Link>
    </div>
  );
}

export default function AiTraining() {
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    setBooked(isAiTrainingBookedSearch(window.location.search));
  }, []);

  return (
    <PageLayout
      title={AI_TRAINING_TITLE}
      description={AI_TRAINING_DESCRIPTION}
      canonical={AI_TRAINING_PAGE}
      ogImage={AI_TRAINING_OG_IMAGE}
      schemas={schemas}
    >
      <div className="revamp">
        {booked ? (
          <div className="ai-training-booked" role="status" data-testid="banner-session-booked">
            <div className="revamp-wrap">{AI_TRAINING_BOOKED_BANNER}</div>
          </div>
        ) : null}
        <section className="revamp-hero">
          <div className="revamp-wrap" style={{ maxWidth: 800 }}>
            <span className="revamp-eyebrow">AI training</span>
            <h1>We'll train your staff to use AI.</h1>
            <p className="revamp-lead">
              Hands-on, plain-language AI training for small local businesses that do not have tech staff. We cover practical uses such as writing estimates, customer replies, follow-ups, and staying in touch with past clients.
            </p>
            <div className="revamp-ctas">
              <Link href={AI_TRAINING_BOOK_HREF} className="revamp-btn" data-testid="button-book-a-call-hero">
                {AI_TRAINING_BOOK_LABEL}
              </Link>
            </div>
          </div>
        </section>

        <section className="revamp-section" id="offers">
          <div className="revamp-wrap">
            <h2>Three ways to train your team</h2>
            <p className="revamp-sub">
              Pick the format that fits the business. Coaching is priced per session. Team workshops are priced by team size. Brokerage and sales-meeting classes are quoted when you contact us.
            </p>
            <div className="revamp-tiers">
              {AI_TRAINING_OFFERS.map((offer) => (
                <article className="revamp-tier" key={offer.id} data-testid={`offer-${offer.id}`}>
                  <h3>{offer.name}</h3>
                  <div className="revamp-price">
                    {offer.priceLabel}
                  </div>
                  <p className="revamp-muted" style={{ marginTop: 16, flex: 1 }}>
                    {offer.body}
                  </p>
                  <OfferCtas offerId={offer.id} />
                </article>
              ))}
            </div>
            <p className="revamp-note" style={{ textAlign: 'left' }}>
              {AI_TRAINING_CUSTOM_FIT}
            </p>
          </div>
        </section>

        <section className="revamp-section alt" id="practice">
          <div className="revamp-wrap">
            <h2>What staff practice</h2>
            <p className="revamp-sub">
              Sessions stay on the work a small local business already does. No technical background is required.
            </p>
            <div className="revamp-grid2">
              <article className="revamp-card">
                <h3>Writing estimates</h3>
                <p>Draft a clear estimate from the notes you already take, then edit it before it goes to the customer.</p>
              </article>
              <article className="revamp-card">
                <h3>Customer replies</h3>
                <p>Write a first draft of a customer reply, then check the facts and tone before you send it.</p>
              </article>
              <article className="revamp-card">
                <h3>Follow-ups</h3>
                <p>Prepare a short follow-up after a quote, a visit, or a missed call, using the details you already have.</p>
              </article>
              <article className="revamp-card">
                <h3>Past clients</h3>
                <p>Stay in touch with past clients with a simple check-in note your staff can review and send.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="revamp-section" id="trainer">
          <div className="revamp-wrap ai-training-trainer">
            <img
              src={AI_TRAINING_TRAINER_PHOTO.src}
              alt={AI_TRAINING_TRAINER_PHOTO.alt}
              width={AI_TRAINING_TRAINER_PHOTO.width}
              height={AI_TRAINING_TRAINER_PHOTO.height}
              loading="lazy"
              decoding="async"
            />
            <div>
              <h2>Who leads the training</h2>
              <p className="revamp-sub" style={{ marginBottom: 0 }}>
                Dustin Crump, founder of Found For AI, leads the coaching, team workshops, and sales-meeting classes in plain language.
              </p>
            </div>
          </div>
        </section>

        <section className="revamp-section alt" id="photos">
          <div className="revamp-wrap">
            <h2>Workshop photos</h2>
            <p className="revamp-sub">
              Photos from the June 18, 2026 session at Kiln in Holladay.
            </p>
            <div className="ai-training-photos">
              {AI_TRAINING_PHOTOS.map((photo) => (
                <figure className="ai-training-photo" key={photo.src}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="revamp-section alt" id="workshops">
          <div className="revamp-wrap revamp-prose">
            <h2>Public workshops</h2>
            <p>
              Found For AI also hosts public workshops. These pages have the dates, location, and details.
            </p>
            <ul className="revamp-list">
              {AI_TRAINING_WORKSHOPS.map((workshop) => (
                <li key={workshop.href}>
                  <Link href={workshop.href} className="revamp-link">
                    {workshop.title}
                  </Link>
                  {': '}
                  {workshop.note}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="revamp-section" id="faq">
          <div className="revamp-wrap revamp-faq">
            <h2>Common questions</h2>
            <div style={{ height: 20 }} />
            {AI_TRAINING_FAQS.map((item, index) => (
              <details key={item.q} open={index < 2}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <CtaBand
          title="Ready to train your staff?"
          body="Book a call and tell us about the team and the tasks you want to cover. We'll reply by email."
          href={AI_TRAINING_BOOK_HREF}
          label={AI_TRAINING_BOOK_LABEL}
          secondaryHref="/contact"
          secondaryLabel="Contact us"
        />
      </div>
    </PageLayout>
  );
}
