import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

const researchAreas = [
  {
    number: "01",
    title: "Residential Property",
    description:
      "Understand how residential property values move across different neighbourhoods, property types and market segments.",
  },
  {
    number: "02",
    title: "Rental Market",
    description:
      "Explore rental market movements and the changing relationship between location, property characteristics and tenant demand.",
  },
  {
    number: "03",
    title: "Land Values",
    description:
      "Follow land-price movements and the factors that shape demand, development potential and investment decisions.",
  },
];

const indexUses = [
  {
    title: "For Homeowners",
    description:
      "Build a clearer picture of property-market movements when considering the value of your home.",
  },
  {
    title: "For Investors",
    description:
      "Use market context to assess locations, compare property segments and frame investment decisions.",
  },
  {
    title: "For Industry",
    description:
      "Access structured market information that can support research, planning and a deeper understanding of the sector.",
  },
];

export const metadata = {
  title: "STEMATIC Property Index | Kenya Real Estate Research",
  description:
    "Explore the STEMATIC Property Index, a property-market research initiative focused on residential prices, rental trends and land values in Kenya.",
};

export default function STEMATICIndexPage() {
  return (
    <>
      <SiteHeader />
      <main className="STEMATIC-index-page">
        <section className="STEMATIC-index-hero">
          <div className="STEMATIC-index-hero-shade" />
          <div className="STEMATIC-index-hero-content">
            <span className="eyebrow">PROPERTY MARKET INTELLIGENCE</span>
            <h1>THE STEMATIC<br /><em>PROPERTY INDEX.</em></h1>
            <p>
              Clarity for confident property decisions. Explore the market
              through research into residential values, rental trends and land
              prices across Kenya.
            </p>
            <a href="#index-overview" className="hero-button">
              EXPLORE THE INDEX <span aria-hidden="true">↗</span>
            </a>
          </div>
          <span className="STEMATIC-index-hero-caption">INSIGHT. CONTEXT. PERSPECTIVE.</span>
        </section>

        <section className="STEMATIC-index-intro section-pad" id="index-overview">
          <div className="STEMATIC-index-intro-heading">
            <span className="eyebrow">DATA DRIVEN DECISIONS</span>
            <h2>SEE THE MARKET<br /><em>MORE CLEARLY.</em></h2>
          </div>
          <div className="STEMATIC-index-intro-copy">
            <p>
              Property decisions are stronger when they are informed by a
              clearer understanding of the market. The STEMATIC Property Index
              is a research initiative focused on making property-market
              movements easier to understand.
            </p>
            <p>
              By examining residential prices, rental trends and land values,
              the Index is intended to provide useful context for homeowners,
              investors and professionals across the Kenyan real estate sector.
            </p>
            <p>
              The objective is simple: make relevant market information more
              accessible and support decisions grounded in evidence.
            </p>
          </div>
        </section>

        <section className="STEMATIC-index-research">
          <div className="STEMATIC-index-section-heading">
            <span className="eyebrow">WHAT THE INDEX EXPLORES</span>
            <h2>THREE LENSES.<br /><em>ONE PROPERTY MARKET.</em></h2>
            <p>
              Different parts of the property market tell different stories.
              The Index brings these perspectives into focus.
            </p>
          </div>
          <div className="STEMATIC-index-research-grid">
            {researchAreas.map((area) => (
              <article className="STEMATIC-index-research-card" key={area.number}>
                <span>{area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="STEMATIC-index-market">
          <div className="STEMATIC-index-market-image" role="img" aria-label="Nairobi city skyline and property market" />
          <div className="STEMATIC-index-market-copy">
            <span className="eyebrow">UNDERSTANDING KENYA</span>
            <h2>LOCAL INSIGHT.<br /><em>WIDER PERSPECTIVE.</em></h2>
            <p>
              Real estate is shaped by more than the price of an individual
              property. Location, supply, demand, infrastructure and changing
              lifestyles all influence how markets evolve.
            </p>
            <p>
              The STEMATIC Index is designed to help bring these factors into
              perspective, making it easier to explore the patterns behind
              property-market movements.
            </p>
          </div>
        </section>

        <section className="STEMATIC-index-audience section-pad">
          <div className="STEMATIC-index-section-heading">
            <span className="eyebrow">INFORMATION FOR BETTER DECISIONS</span>
            <h2>KNOWLEDGE THAT<br /><em>INFORMS ACTION.</em></h2>
          </div>
          <div className="STEMATIC-index-audience-grid">
            {indexUses.map((item, index) => (
              <article className="STEMATIC-index-audience-card" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="STEMATIC-index-publications">
          <div className="STEMATIC-index-publications-heading">
            <span className="eyebrow">RESEARCH AND PUBLICATIONS</span>
            <h2>THE STEMATIC<br /><em>INDEX ARCHIVE.</em></h2>
            <p>
              Quarterly research and market publications will be presented
              here as STEMATIC reports become available.
            </p>
          </div>
          <div className="STEMATIC-index-publications-panel">
            <span className="STEMATIC-index-publication-mark">S</span>
            <span className="eyebrow">QUARTERLY PROPERTY RESEARCH</span>
            <h3>Market reports are being prepared.</h3>
            <p>
              Contact our team for enquiries about property research,
              market intelligence and the STEMATIC Property Index.
            </p>
            <Link href="/contactus" className="text-link">
              CONTACT THE STEMATIC TEAM <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="STEMATIC-index-closing">
          <span className="eyebrow">MAKE INFORMED PROPERTY DECISIONS</span>
          <h2>INSIGHT THAT<br />MOVES YOU FORWARD.</h2>
          <p>Speak with STEMATIC Real Estate about the Kenyan property market.</p>
          <Link href="/contactus" className="hero-button">
            GET IN TOUCH <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
