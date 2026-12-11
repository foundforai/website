import { Link } from 'wouter';
import PageLayout from '@/components/PageLayout';
import { breadcrumbList } from '@/lib/breadcrumb';

const PAGE = 'https://foundforai.com/case-studies/loxxie-hair-chatgpt';
const AGENT_URL = 'https://chatgpt.com/b/loxxie-hair';
const TITLE = 'OpenAI ChatGPT Commerce Case Study: Loxxie Hair';
const DESCRIPTION =
  "ChatGPT Business Hub implementation case study: how Found For AI launched Loxxie Hair's ChatGPT Business Agent, connected to 292 Shopify product offers.";
const H1 = "How Found For AI Brought Loxxie Hair Into ChatGPT Using OpenAI's Business Hub";
const OG_IMAGE = '/found-for-ai-logo-2026.png';

const schemas = [
  breadcrumbList([
    { name: 'Home', url: 'https://foundforai.com/' },
    { name: 'Case Studies', url: 'https://foundforai.com/case-studies' },
    { name: H1, url: PAGE },
  ]),
  {
    '@type': 'Article',
    '@id': `${PAGE}#article`,
    headline: H1,
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    author: { '@id': 'https://foundforai.com/#org' },
    publisher: { '@id': 'https://foundforai.com/#org' },
    description: DESCRIPTION,
    mainEntityOfPage: PAGE,
    image: `https://foundforai.com${OG_IMAGE}`,
    about: {
      '@type': 'Organization',
      name: 'Loxxie Hair',
      url: 'https://loxxiehair.com',
    },
  },
];

function ExtLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="revamp-link" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function LoxxieCaseStudy() {
  return (
    <PageLayout
      title={TITLE}
      description={DESCRIPTION}
      canonical={PAGE}
      ogImage={OG_IMAGE}
      schemas={schemas}
    >
      <div className="revamp">
        <section className="revamp-hero">
          <div className="revamp-wrap" style={{ maxWidth: 800 }}>
            <span className="revamp-eyebrow">Case study</span>
            <h1>{H1}</h1>
            <p className="revamp-lead" style={{ maxWidth: 'none' }}>
              How Found For AI helped <ExtLink href="https://loxxiehair.com">Loxxie Hair</ExtLink>, a hair extension brand in Salt Lake City, Utah, sell and help customers inside ChatGPT.
            </p>
          </div>
        </section>

        <section className="revamp-section">
          <div className="revamp-wrap revamp-prose revamp-stack" style={{ maxWidth: 800 }}>
            <p>
              Found For AI launched a dedicated AI shopping assistant for Loxxie Hair directly within ChatGPT, connected to its Shopify catalog of 292 product offers. The assistant helps customers discover products, compare hair extension methods, get personalized recommendations, explore color-matching options, understand purchasing policies, and go straight to the right product pages to buy.
            </p>

            <h2>Experience the Loxxie Hair AI Agent</h2>
            <p><em>Live client implementation</em></p>
            <p>
              Explore how Loxxie's AI shopping assistant helps customers discover hair extensions, compare products and receive personalized recommendations.
            </p>
            <div className="revamp-ctas">
              <a
                href={AGENT_URL}
                className="revamp-btn"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-try-loxxie-chatgpt"
              >
                Try Loxxie Hair in ChatGPT
              </a>
            </div>

            <h2>The challenge</h2>
            <p>
              Loxxie Hair makes premium human hair extensions and sells them online to shoppers and professional stylists. More shoppers now ask ChatGPT and other AI assistants to research, compare and find products before they buy. Loxxie wanted to be there when that happens.
            </p>
            <p>
              Ranking in search still matters. But a shopper who asks an assistant "which extensions match my hair?" needs more than a link. Loxxie needed its products, and good answers about them, to show up inside the conversation.
            </p>

            <h2>The solution</h2>
            <p>
              Loxxie's Business Agent is a shopping assistant and product consultant built for Loxxie inside ChatGPT. Unlike general ChatGPT shopping, it is set up around Loxxie's own products, business information, customer policies and brand voice.
            </p>
            <p>
              Found For AI worked with Loxxie's owners to set up and configure Loxxie Hair's ChatGPT Business Hub profile. The work included:
            </p>
            <ul className="revamp-list">
              <li>Setting up, verifying and optimizing the business profile</li>
              <li>Connecting Shopify through ChatGPT's Shopify app, so the product catalog syncs automatically</li>
              <li>Building on Loxxie's existing setup, where a custom website runs on top of Shopify for products and checkout</li>
              <li>Configuring the agent around Loxxie's products, policies and brand voice</li>
              <li>Testing the agent in preview before launch</li>
            </ul>
            <p>
              Along the way we worked through who owned the business profile and how the catalog connected. None of it required rebuilding Loxxie's website.
            </p>

            <h2>The results</h2>
            <p>
              On December 11, 2026, Loxxie Hair launched its customer-facing Business Agent in ChatGPT.
            </p>
            <p>What launched:</p>
            <ul className="revamp-list">
              <li>292 product offers from Shopify, with product details and images</li>
              <li>A published Loxxie Hair Business Agent that gives customers a personalized product consultation</li>
              <li>Product cards with real images and working links to buy</li>
              <li>Analytics available in Business Hub</li>
              <li>No major changes to the website</li>
            </ul>

            <h3>What the agent can do</h3>
            <p>
              These were tested in Loxxie's preview, including real product retrieval, product images, working purchase links and accurate return policy answers.
            </p>
            <ul className="revamp-list">
              <li><strong>Product discovery:</strong> "Find Loxxie 22-inch hair extensions"</li>
              <li><strong>Recommendations:</strong> suggests extensions based on hair type, desired length and volume</li>
              <li><strong>Product cards:</strong> shows actual product images and clickable shopping links</li>
              <li><strong>Comparisons:</strong> explains Genius vs. Hybrid vs. Hand-Tied wefts</li>
              <li><strong>Personalized consultations:</strong> asks questions to help customers choose the right extensions</li>
              <li><strong>Color matching:</strong> suggests shades based on hair color and undertones</li>
              <li><strong>Stylist guidance:</strong> explains professional stylist pricing and registration</li>
              <li><strong>Product education:</strong> explains installation methods, maintenance and hair care</li>
              <li><strong>Support questions:</strong> answers shipping, returns and policy questions</li>
              <li><strong>Buying:</strong> sends customers to Loxxie's Shopify product pages to purchase</li>
            </ul>
            <p>Customers finish checkout on Loxxie's Shopify store.</p>

            <h3>How customers reach it</h3>
            <p>
              Customers can find the agent through business discovery in ChatGPT, or through a direct link shared on Loxxie's website, email or social media. From there the agent helps them choose, pulls from the connected Shopify catalog, and sends them to the Loxxie storefront to complete the purchase.
            </p>

            <h2>Technology and platforms</h2>
            <p>
              Found For AI used OpenAI's new commerce capabilities and Loxxie's existing ecommerce setup to deliver this solution.
            </p>
            <ul className="revamp-list">
              <li>OpenAI ChatGPT Business Hub</li>
              <li>ChatGPT Business Agents and Agent Builder</li>
              <li>ChatGPT Shopping and product discovery</li>
              <li>Shopify Agentic Storefronts</li>
              <li>Automated Shopify product catalog synchronization</li>
              <li>ChatGPT Brand and Agent Insights</li>
              <li>Headless ecommerce architecture using Lovable and Shopify</li>
            </ul>

            <h2>Why it matters for shoppers</h2>
            <p>
              Buying extensions comes down to details: the method, the length, the shade, and how to blend it with your own hair. A shopper can now ask those questions in plain words and get Loxxie's products and guidance in the same conversation. The same guidance is on Loxxie's site in its <ExtLink href="https://loxxiehair.com/color-blending-guide">color blending guide</ExtLink> and <ExtLink href="https://loxxiehair.com/genius-weft-guide">genius weft guide</ExtLink>.
            </p>

            <h2>What's next</h2>
            <p>
              Found For AI will keep tracking how Loxxie shows up in AI answers, how shoppers use the agent, and how that turns into sales. Loxxie moves to online-only sales after its salon closes on December 31, so being easy to find and buy from inside ChatGPT matters even more next year.
            </p>
            <p>
              The agent now has its own direct link, <ExtLink href={AGENT_URL}>{AGENT_URL}</ExtLink>, which anyone can use to try it. Loxxie could also put that link on its own website as a "Shop with our AI Hair Extension Expert" button. That button is an option for Loxxie and is not live on its site.
            </p>
            <p>
              ChatGPT Ads are a possible opportunity for later, if Loxxie wants to reach more shoppers through eligible campaigns.
            </p>

            <h2>Helping small businesses use AI to sell</h2>
            <p>
              At Found For AI, we think advanced AI should be within reach for businesses of every size. We help businesses go beyond using AI tools and build AI into how they attract, serve and sell to customers.
            </p>
            <p>
              Found For AI works directly with small business owners to help them adopt OpenAI technologies, integrate AI into their existing operations, and build the knowledge and confidence to manage these capabilities on their own. Our approach combines hands-on implementation, technical expertise, and ongoing education to make new AI opportunities accessible to local businesses without expensive infrastructure or dedicated AI teams.
            </p>
            <p>
              Want your products in ChatGPT? Visit <Link href="/" className="revamp-link">FoundForAI.com</Link> to learn more.
            </p>
            <p>
              <Link href="/case-studies" className="revamp-link">
                All case studies →
              </Link>
            </p>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
