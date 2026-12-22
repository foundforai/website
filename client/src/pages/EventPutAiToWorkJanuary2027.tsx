import { Link } from 'wouter';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { breadcrumbList } from '@/lib/breadcrumb';
import { cn } from '@/lib/utils';
import { EVENTS, buildEventSchema } from '@/data/events';

function requireJanuaryWorkshop() {
  const found = EVENTS.find((item) => item.slug === 'put-ai-to-work-workshop-january-2027');
  if (!found) {
    throw new Error('Missing January 2027 workshop event');
  }
  return found;
}

const event = requireJanuaryWorkshop();

const PAGE_URL = `https://foundforai.com/events/${event.slug}`;
const TITLE = 'Put AI to Work Workshop in Holladay, UT | January 21, 2027 | Found For AI';
const DESCRIPTION =
  'A free 75-minute workshop at Kiln in Holladay, UT on January 21, 2027. Seven practical ways to start using AI in a local business, with live demos you can copy the same day.';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Kiln+1895+E+Rodeo+Walk+Dr+Suite+B200+Holladay+UT+84117';

const SPEAKERS = [
  {
    name: 'Dustin Crump',
    role: 'Founder, Found For AI',
    bio:
      'Dustin built Found For AI to help local businesses use AI in practical day-to-day work and to measure how ChatGPT, Gemini, Perplexity, and Claude describe, or ignore, those businesses.',
    photo: '/events/dustin-crump.jpg',
  },
];

const TOPICS = [
  {
    title: 'Writing emails and quotes',
    body:
      'Live demos for drafting emails and quotes you can copy the same day, using a real business task rather than a generic prompt.',
  },
  {
    title: 'Customer and review replies',
    body:
      'How to draft customer replies and review responses, then check the wording before anything goes out.',
  },
  {
    title: 'Showing up when people ask ChatGPT or Gemini',
    body:
      'A practical look at how a local business can show up when people ask ChatGPT or Gemini for help, without a technical background.',
  },
  {
    title: 'Paperwork, forms, bookings, and follow-ups',
    body:
      'Ways to use AI for paperwork and forms, plus bookings and follow-ups that still take time by hand.',
  },
  {
    title: 'Marketing and a simple team playbook',
    body:
      'Marketing uses you can try the same day, and a simple team playbook so the work does not stay with one person.',
  },
];

const FAQS = [
  {
    q: 'Who is this workshop for?',
    a: 'This workshop is for local business owners and their teams. No technical background is needed. Bring your phone and one task you wish someone else would do.',
  },
  {
    q: 'Is this workshop free?',
    a: 'Yes. The workshop on January 21, 2027 is free to attend. Registration is required, and seats are limited.',
  },
  {
    q: 'Where and when is the workshop?',
    a: 'The workshop is at Kiln, The Theater, 1895 E Rodeo Walk Dr, Suite B200, Holladay, UT 84117. It is an in-person event on Thursday, January 21, 2027, from 11:30 AM to 12:45 PM MST. Doors open at 11:15 AM.',
  },
  {
    q: 'What will we cover?',
    a: 'We go through 7 practical ways to start using AI in a real business, with live demos you can copy the same day: writing emails and quotes, customer and review replies, showing up when people ask ChatGPT or Gemini, paperwork and forms, bookings and follow-ups, marketing, and a simple team playbook. You leave with a one-page handout of prompts and a checklist. Snacks provided.',
  },
  {
    q: 'How do I register?',
    a: 'Register on the Luma event page at https://luma.com/515em9bc. The workshop is hosted by Dustin Crump, Found For AI.',
  },
];

const webPageSchema = {
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: TITLE,
  isPartOf: { '@id': 'https://foundforai.com/#website' },
  about: { '@id': 'https://foundforai.com/#org' },
  description: DESCRIPTION,
  inLanguage: 'en-US',
  primaryImageOfPage: `https://foundforai.com${event.image}`,
};

const faqSchema = {
  '@type': 'FAQPage',
  '@id': `${PAGE_URL}#faq`,
  mainEntity: FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

const pageSchemas = [
  breadcrumbList([
    { name: 'Home', url: 'https://foundforai.com/' },
    { name: 'Events', url: 'https://foundforai.com/events' },
    { name: event.title, url: PAGE_URL },
  ]),
  webPageSchema,
  buildEventSchema(event),
  faqSchema,
];

const textLink =
  'inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

const primaryAction = cn(
  buttonVariants({ size: 'lg' }),
  'font-semibold whitespace-normal h-auto text-center',
);

const secondaryAction = cn(
  buttonVariants({ variant: 'outline', size: 'lg' }),
  'font-semibold whitespace-normal h-auto text-center',
);

export default function EventPutAiToWorkJanuary2027() {
  return (
    <PageLayout
      title={TITLE}
      description={DESCRIPTION}
      canonical={PAGE_URL}
      ogImage={event.image}
      schemas={pageSchemas}
    >
      <section className="border-b">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20 text-center">
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-semibold">
              Free, registration required
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
              Hosted by Dustin Crump, Found For AI
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
              <Calendar className="h-3.5 w-3.5" />
              January 21, 2027
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm font-semibold">
              <MapPin className="h-3.5 w-3.5" />
              Holladay, UT
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            {event.title}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            This free 75-minute workshop is in person on {event.dateLabel}, from {event.timeLabel},
            at Kiln, The Theater, in Holladay, Utah. Hosted by Dustin Crump, Found For AI.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={event.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryAction}
              style={{ backgroundColor: '#0F5FDB', borderColor: '#0F5FDB' }}
            >
              Register on Luma
            </a>
            <a href="#logistics" className={secondaryAction}>
              See logistics
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30 border-b">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">
            What this workshop covers
          </div>
          <p className="mt-4 text-2xl md:text-3xl font-semibold leading-snug tracking-tight">
            {event.description}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary">
              Seven practical ways to start
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
              Live demos you can copy the same day
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((topic, index) => (
              <Card key={topic.title} className="h-full">
                <CardContent className="p-6">
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    0{index + 1}
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug">{topic.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{topic.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30 border-y">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary">
              Host
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
              Hosted by Dustin Crump
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-1 max-w-2xl mx-auto">
            {SPEAKERS.map((speaker) => (
              <Card key={speaker.name} className="h-full">
                <CardContent className="p-6 flex gap-5">
                  <img
                    src={speaker.photo}
                    alt={`Headshot of ${speaker.name}, ${speaker.role}`}
                    width={96}
                    height={96}
                    className="w-24 h-24 rounded-full object-cover flex-none bg-muted"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="text-lg font-bold">{speaker.name}</h3>
                    <div className="text-xs font-semibold uppercase tracking-widest text-primary mt-1">
                      {speaker.role}
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{speaker.bio}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="logistics" className="py-16 md:py-24 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary">
              Logistics
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">When and where</h2>
          </div>

          <Card className="mt-10">
            <CardContent className="p-6 md:p-10 grid gap-8 md:grid-cols-2">
              <div className="space-y-5">
                <DetailBlock label="Date" value={event.dateLabel} />
                <DetailBlock label="Time" value={event.timeLabel} />
                <DetailBlock label="Cost" value={event.cost} />
              </div>
              <div className="space-y-5">
                <DetailBlock label="Venue" value={event.location.name} />
                <DetailBlock
                  label="Address"
                  value={`${event.location.street}, ${event.location.city}, ${event.location.region} ${event.location.postal}`}
                />
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30 border-y">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary">
              Common questions
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">Frequently asked</h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item) => (
              <details key={item.q} className="group rounded-lg border bg-card p-5">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <span className="text-base font-semibold leading-snug">{item.q}</span>
                  <span className="text-primary text-xl leading-none group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Save a seat for January 21
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Registration is free and required. Seats are limited. Snacks provided.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={event.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryAction}
              style={{ backgroundColor: '#0F5FDB', borderColor: '#0F5FDB' }}
            >
              Register on Luma
            </a>
            <Link
              href="/events"
              className="text-primary font-semibold hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              View events
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

function DetailBlock({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-widest text-primary">{label}</div>
      <div className="mt-2 text-base text-foreground">{value}</div>
    </div>
  );
}
