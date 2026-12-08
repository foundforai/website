import { useState } from 'react';
import { Link } from 'wouter';
import PageLayout from '@/components/PageLayout';
import { trackEvent } from '@/lib/analytics';
import { breadcrumbList } from '@/lib/breadcrumb';
import { submitLead } from '@/lib/leads';
import { faqPageSchema } from '@/lib/revamp-schema';
import { pricing } from '@/data/pricing';
import { LIVE_BUILD_BOOKING_URL, LIVE_BUILD_CTA_LABEL } from '@/data/site';

const PAGE = 'https://foundforai.com/live-build';

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What counts as a task?',
    a: 'Something one person on your team does by hand more than once a week, like follow-ups, quotes, review replies, intake forms, or posts. If it is too big for 30 minutes, we pick the smallest useful first piece.',
  },
  {
    q: 'Do I need new software?',
    a: 'No. We build it with the tools you already use, including the AI subscription you may already have.',
  },
  {
    q: 'Is my data safe?',
    a: 'We work from sample or redacted examples on the call. Nobody shares logins or payment details. Anything that needs real access to your systems gets scoped separately, and you approve it first.',
  },
  {
    q: 'Do I really keep it?',
    a: 'Yes. The prompts, templates, and steps are yours, whether or not you ever hire us.',
  },
  {
    q: 'What does it cost?',
    a: `The live build is free. If you want the task set up properly in your tools, tested, and handed over, setups start at ${pricing.workflow.priceLabel.replace('From ', '')}, delivered in ${pricing.deliveryBusinessDays} business days, and we fix anything we set up for free for ${pricing.fixItFreeDays} days.`,
  },
  {
    q: 'Can AI guarantee more customers?',
    a: 'No. A live build saves time on a task you already do. Getting found when people ask ChatGPT or Gemini is a separate step, and nobody can promise a recommendation. We can show you where you stand with the free audit.',
  },
  {
    q: 'Where is it?',
    a: 'Over video, from anywhere in Utah. In person around Holladay, Millcreek, and Cottonwood Heights if you prefer.',
  },
];

const WHAT_YOU_GET = [
  'One working AI setup for one real task, built on the call',
  'A plain one-page summary of how to run it again',
  'The prompts, templates, or steps, yours to keep',
  'An honest read on whether it is worth setting up properly',
];

const FIRST_TASKS = [
  'Turning messy notes into a customer email or a quote follow-up',
  'Replying to reviews in your voice',
  'Turning a photo of a paper form or a messy spreadsheet into a clean table',
  'A text or email after a missed call',
  'A week of posts from one finished job',
  'An FAQ page from the five questions customers ask every week',
];

const STEPS = [
  {
    title: 'Book a time',
    body: 'Tell us the one task and who does it.',
  },
  {
    title: 'We build it live',
    body: 'In 30 minutes, with you or the person who does the task, using the tools you already have.',
  },
  {
    title: 'You keep it',
    body: 'It is yours when the call ends, with a one-page summary.',
  },
  {
    title: "Decide what's next",
    body: `Run it yourself, or have us set it up properly in your tools. Setups start at ${pricing.workflow.priceLabel.replace('From ', '')}.`,
  },
];

const schemas = [
  breadcrumbList([
    { name: 'Home', url: 'https://foundforai.com/' },
    { name: 'Free live build', url: PAGE },
  ]),
  faqPageSchema(`${PAGE}#faq`, FAQS),
  {
    '@type': 'Service',
    '@id': `${PAGE}#free-live-build`,
    name: pricing.liveBuild.name,
    serviceType: 'Free live build',
    description:
      'Bring one task your team still does by hand. We build it with you on a free 30-minute call, and you keep it.',
    provider: { '@id': 'https://foundforai.com/#org' },
    areaServed: { '@type': 'State', name: 'Utah' },
    url: PAGE,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: pricing.currency,
      description: 'Free. 30 minutes. You keep what we build.',
    },
  },
];

export default function LiveBuild() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    website: '',
    task: '',
    tools: '',
    consent: false,
    gotcha: '',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!form.consent) {
      setError('Please agree that we can email you about this request.');
      return;
    }
    if (form.gotcha) return;
    setLoading(true);
    try {
      const ok = await submitLead({
        name: form.name,
        email: form.email,
        website: form.website,
        task: form.task,
        tools: form.tools,
        consent: 'Yes',
        _gotcha: form.gotcha,
        _subject: `Live build request: ${form.website || form.email}`,
      });
      if (!ok) {
        setError('Submission failed. Please email info@foundforai.com directly.');
        return;
      }
      trackEvent('contact_form_submit', {
        form_location: '/live-build',
        form_name: 'live_build_request',
      });
      setDone(true);
    } catch {
      setError('Submission failed. Please email info@foundforai.com.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageLayout
      title="Free live build for your business | Found For AI"
      description="Bring one task your team still does by hand. We build it with you on a free 30-minute call, and you keep it."
      canonical={PAGE}
      schemas={schemas}
    >
      <div className="revamp">
        <section className="revamp-hero">
          <div className="revamp-wrap" style={{ maxWidth: 800 }}>
            <span className="revamp-eyebrow">Free live build</span>
            <h1>Bring one task. We'll build it with you, live.</h1>
            <p className="revamp-lead">
              A free 30-minute call for Utah business owners. You pick one thing you do by hand every week. We build the AI version of it together while you watch, and you keep it.
            </p>
            <div className="revamp-ctas">
              <a href={LIVE_BUILD_BOOKING_URL} className="revamp-btn">
                {LIVE_BUILD_CTA_LABEL}
              </a>
              <Link href="/audit" className="revamp-btn ghost">
                Get my free audit
              </Link>
            </div>
            <p className="revamp-note" style={{ textAlign: 'left' }}>
              Free. 30 minutes. You keep what we build.
            </p>
          </div>
        </section>

        <section className="revamp-section">
          <div className="revamp-wrap">
            <h2>What you get</h2>
            <div className="revamp-grid2">
              {WHAT_YOU_GET.map((item, index) => (
                <article className="revamp-card" key={item}>
                  <div className="revamp-ic">{index + 1}</div>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="revamp-section alt">
          <div className="revamp-wrap revamp-prose">
            <h2>Who it's for</h2>
            <p>
              Owners and managers of local and service businesses with 1 to 25 people, in Utah or working with Utah customers. If one person on your team keeps doing the same thing over and over, this is for you.
            </p>
            <p>Good first tasks:</p>
            <ul className="revamp-list">
              {FIRST_TASKS.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="revamp-section" id="how">
          <div className="revamp-wrap">
            <h2>How it works</h2>
            <div className="revamp-grid2">
              {STEPS.map((step, index) => (
                <article className="revamp-card" key={step.title}>
                  <div className="revamp-ic num">{index + 1}</div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="revamp-section alt">
          <div className="revamp-wrap revamp-prose">
            <h2>What to bring</h2>
            <p>
              One task, a few real examples (we use sample or redacted versions on the call), and the tools you use for it (Gmail, a spreadsheet, a booking tool). Please don't share passwords or card details on the call. You will not need to.
            </p>
          </div>
        </section>

        <section className="revamp-section">
          <div className="revamp-wrap revamp-faq">
            <h2>Common questions</h2>
            <div style={{ height: 20 }} />
            {FAQS.map((item, index) => (
              <details key={item.q} open={index < 2}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="revamp-section alt" id="book">
          <div className="revamp-wrap revamp-hero-grid">
            <div>
              <h2>Book your free live build</h2>
              <p className="revamp-lead">
                Tell us the one task. We reply by email within one business day and send you times.
              </p>
            </div>
            {done ? (
              <div className="revamp-form" data-testid="live-build-success">
                <h2>Request received</h2>
                <p className="revamp-muted" style={{ marginTop: 12 }}>
                  We'll reply by email within one business day and send you times.
                </p>
              </div>
            ) : (
              <form className="revamp-form" onSubmit={handleSubmit} data-testid="form-live-build">
                <h2>Send a request</h2>
                <label htmlFor="live-name">Name</label>
                <input
                  id="live-name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <label htmlFor="live-email">Email</label>
                <input
                  id="live-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <label htmlFor="live-website">Business website</label>
                <input
                  id="live-website"
                  type="url"
                  required
                  placeholder="https://yourbusiness.com"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
                <label htmlFor="live-task">The one task</label>
                <textarea
                  id="live-task"
                  required
                  rows={4}
                  placeholder="The thing one person on your team still does by hand"
                  value={form.task}
                  onChange={(e) => setForm({ ...form, task: e.target.value })}
                />
                <label htmlFor="live-tools">Tools you use for it</label>
                <input
                  id="live-tools"
                  required
                  placeholder="Gmail, a spreadsheet, a booking tool"
                  value={form.tools}
                  onChange={(e) => setForm({ ...form, tools: e.target.value })}
                />
                <label className="revamp-check">
                  <input
                    type="checkbox"
                    required
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  />
                  <span>I agree Found For AI can email me about this request.</span>
                </label>
                <label className="revamp-hp" aria-hidden="true">
                  Company website
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.gotcha}
                    onChange={(e) => setForm({ ...form, gotcha: e.target.value })}
                  />
                </label>
                <button className="revamp-btn block" type="submit" disabled={loading}>
                  {loading ? 'Sending...' : LIVE_BUILD_CTA_LABEL}
                </button>
                <p className="revamp-note">
                  We reply by email within one business day and send you times.
                </p>
                {error ? <p className="revamp-error">{error}</p> : null}
              </form>
            )}
          </div>
        </section>

        <section className="revamp-band-wrap">
          <div className="revamp-wrap">
            <div className="revamp-band">
              <div>
                <h2>Not ready for a live build?</h2>
                <p>
                  Run the free 3-minute self check, or get the free audit to see what AI assistants find when they look for you.
                </p>
              </div>
              <div className="revamp-band-action">
                <Link href="/agentic-web-assessment" className="revamp-btn">
                  Take the 3-minute self check
                </Link>
                <Link href="/audit" className="revamp-btn ghost">
                  Get my free audit
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
