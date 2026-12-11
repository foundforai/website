import { Link } from 'wouter';
import PageLayout from '@/components/PageLayout';
import { breadcrumbList } from '@/lib/breadcrumb';
import { PROOF_BODY } from '@/data/revamp-copy';

const PAGE = 'https://foundforai.com/case-studies';
const DESCRIPTION =
  'Case studies from Found For AI: Loxxie Hair in ChatGPT, and a Salt Lake orthodontist consult request.';

const schemas = [
  breadcrumbList([
    { name: 'Home', url: 'https://foundforai.com/' },
    { name: 'Case Studies', url: PAGE },
  ]),
  {
    '@type': 'CollectionPage',
    '@id': `${PAGE}#page`,
    name: 'Case Studies',
    url: PAGE,
    description: DESCRIPTION,
    isPartOf: { '@id': 'https://foundforai.com/#website' },
    publisher: { '@id': 'https://foundforai.com/#org' },
  },
];

export default function CaseStudiesIndex() {
  return (
    <PageLayout
      title="Case Studies | Found For AI"
      description={DESCRIPTION}
      canonical={PAGE}
      schemas={schemas}
    >
      <div className="revamp">
        <section className="revamp-hero">
          <div className="revamp-wrap" style={{ maxWidth: 800 }}>
            <span className="revamp-eyebrow">Case studies</span>
            <h1>Case Studies</h1>
            <p className="revamp-lead" style={{ maxWidth: 640 }}>
              Two published examples: a ChatGPT shopping assistant for Loxxie Hair, and a consult request sent through a Salt Lake orthodontist's website.
            </p>
          </div>
        </section>

        <section className="revamp-section">
          <div className="revamp-wrap">
            <div className="revamp-grid2">
              <article className="revamp-card">
                <span className="revamp-eyebrow">December 11, 2026</span>
                <h2 style={{ fontSize: 24, lineHeight: 1.25, marginTop: 14 }}>
                  How Found For AI Brought Loxxie Hair Into ChatGPT Using OpenAI's Business Hub
                </h2>
                <p>
                  How Found For AI helped Loxxie Hair, a hair extension brand in Salt Lake City, Utah, sell and help customers inside ChatGPT.
                </p>
                <p style={{ marginTop: 18 }}>
                  <Link href="/case-studies/loxxie-hair-chatgpt" className="revamp-link">
                    Read the case study →
                  </Link>
                </p>
              </article>

              <article className="revamp-card">
                <span className="revamp-eyebrow">October 27, 2026</span>
                <h2 style={{ fontSize: 24, lineHeight: 1.25, marginTop: 14 }}>
                  A Salt Lake orthodontist, tested for real
                </h2>
                <p>{PROOF_BODY}</p>
                <p style={{ marginTop: 18 }}>
                  <Link href="/case-studies/salt-lake-orthodontist" className="revamp-link">
                    Read the case study →
                  </Link>
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
