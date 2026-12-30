import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import {
  portfolioPages,
  type PortfolioItem,
} from "@/lib/portfolio-data";

function PropertyCard({ item }: { item: PortfolioItem }) {
  return (
    <article className="portfolio-card">
      <div
        className="portfolio-card-image"
        role="img"
        aria-label={`${item.name} property`}
        style={{ backgroundImage: `url("${item.image}")` }}
      >
        {item.status && <span className="portfolio-status">{item.status}</span>}
      </div>
      <div className="portfolio-card-content">
        <span className="portfolio-card-location">{item.location}</span>
        <h3>{item.name}</h3>
        <p>{item.descriptor}</p>
        <ul>
          {item.facts.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
        {item.href ? (
          <Link href={item.href} className="portfolio-enquire">
            DETAILS <span aria-hidden="true">↗</span>
          </Link>
        ) : (
          <Link href="/contactus" className="portfolio-enquire">
            ENQUIRE <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </article>
  );
}

export function PortfolioPage({ slug }: { slug: string }) {
  const page = portfolioPages[slug];

  if (!page) {
    return <main className="portfolio-not-found">Portfolio page unavailable.</main>;
  }

  return (
    <>
      <SiteHeader />
      <main className="portfolio-page">
        <section
          className="portfolio-hero"
          style={{ backgroundImage: `url("${page.image}")` }}
        >
          <div className="portfolio-hero-shade" />
          <div className="portfolio-hero-content">
            <span className="eyebrow">{page.eyebrow}</span>
            <h1>{page.title}</h1>
            <p>{page.description}</p>
            <Link href="/contactus" className="hero-button">
              GET IN TOUCH <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <nav className="portfolio-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">HOME</Link>
          <span>/</span>
          <Link href="/developments">PROPERTY PORTFOLIO</Link>
          <span>/</span>
          <span>{page.title}</span>
        </nav>

        <div className="portfolio-content">
          {page.sections.map((section) => (
            <section className="portfolio-section" key={section.title}>
              <div className="portfolio-section-heading">
                <span className="eyebrow">STEMATIC REAL ESTATE</span>
                <h2>{section.title}</h2>
                {section.description && <p>{section.description}</p>}
              </div>
              <div className="portfolio-grid">
                {section.items.map((item) => (
                  <PropertyCard key={`${section.title}-${item.name}`} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="portfolio-contact">
          <span className="eyebrow">STEMATIC REAL ESTATE</span>
          <h2>FIND THE RIGHT PROPERTY.</h2>
          <p>Speak to our team about the properties in our portfolio.</p>
          <Link href="/contactus" className="hero-button">
            CONTACT US <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
