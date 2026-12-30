import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { developments } from "@/lib/development-data";

export function DevelopmentDetail({ slug }: { slug: string }) {
  const development = developments[slug];

  if (!development) {
    return <main className="development-not-found">Development not found.</main>;
  }

  return (
    <>
      <SiteHeader />

      <main className="development-detail">
        <section
          className="development-hero"
          style={{ backgroundImage: `url("${development.gallery[0]}")` }}
        >
          <div className="development-hero-shade" />
          <div className="development-hero-content">
            <span className="eyebrow">{development.eyebrow}</span>
            <h1>{development.name}</h1>
            <h2>{development.headline}</h2>
            <p>{development.summary}</p>
            <Link href="/contactus" className="hero-button">
              ENQUIRE NOW <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <span className="development-hero-location">{development.location}</span>
        </section>

        <nav className="development-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">HOME</Link>
          <span>/</span>
          <Link href="/developments">DEVELOPMENTS</Link>
          <span>/</span>
          <span>{development.name}</span>
        </nav>

        <section className="development-facts">
          <div>
            <span>RESIDENCE TYPE</span>
            <strong>{development.residenceType}</strong>
          </div>
          <div>
            <span>BEDROOMS</span>
            <strong>{development.bedrooms}</strong>
          </div>
          <div>
            <span>PRICES FROM</span>
            <strong>{development.price}</strong>
          </div>
          <div>
            <span>COMPLETION</span>
            <strong>{development.completion}</strong>
          </div>
          {development.payment && (
            <div>
              <span>PAYMENT PLAN</span>
              <strong>{development.payment}</strong>
            </div>
          )}
        </section>

        {development.availability && (
          <p className="development-availability">{development.availability}</p>
        )}

                {development.resources && development.resources.length > 0 && (
          <section className="development-resources development-section">
            <div className="development-section-heading">
              <span className="eyebrow">EXPLORE THE DEVELOPMENT</span>
              <h2>MORE TO<br /><em>DISCOVER.</em></h2>
            </div>
            <div className="development-resource-links">
              {development.resources.map((resource) => (
                <a
                  key={resource.label}
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="development-resource-link"
                >
                  <span>{resource.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>
        )}
        <section className="development-overview development-section">
          <div className="development-section-copy">
            <span className="eyebrow">DISCOVER {development.name}</span>
            <h2>A PLACE TO<br /><em>CALL YOUR OWN.</em></h2>
          </div>
          <div className="development-overview-text">
            <p>{development.overview}</p>
            <p className="development-location-line">{development.location}</p>
            <Link href="/contactus" className="text-link">
              ENQUIRE ABOUT {development.name} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="development-highlights development-section">
          <div className="development-section-heading">
            <span className="eyebrow">THE DEVELOPMENT</span>
            <h2>DESIGNED AROUND<br /><em>THE DETAILS.</em></h2>
          </div>
          <div className="development-highlight-grid">
            {development.highlights.map((item, index) => (
              <div className="development-highlight" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="development-gallery-section">
          <div className="development-section-heading">
            <span className="eyebrow">A CLOSER LOOK</span>
            <h2>THE ART OF<br /><em>GOOD LIVING.</em></h2>
          </div>
          <div className="development-gallery">
            {development.gallery.map((image, index) => (
              <div
                key={image}
                className={`development-gallery-image development-gallery-image-${index + 1}`}
                role="img"
                aria-label={`${development.name} illustrative property image ${index + 1}`}
                style={{ backgroundImage: `url("${image}")` }}
              />
            ))}
          </div>
          <p className="development-image-note">
            Illustrative stock photography used where original development imagery is unavailable.
          </p>
        </section>

        <section className="development-lifestyle development-section">
          <div className="development-lifestyle-copy">
            <span className="eyebrow">LIFESTYLE AND AMENITIES</span>
            <h2>{development.lifestyleTitle}</h2>
            <p>{development.lifestyleDescription}</p>
          </div>
          <div className="development-amenities">
            {development.amenities.map((amenity, index) => (
              <div key={amenity} className="development-amenity">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{amenity}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="development-location">
          <div>
            <span className="eyebrow">THE LOCATION</span>
            <h2>CONNECTED TO<br /><em>WHAT MATTERS.</em></h2>
            <p>{development.locationDescription}</p>
            <strong>{development.location}</strong>
          </div>
          <div
            className="development-location-image"
            role="img"
            aria-label={`Illustrative location image for ${development.name}`}
            style={{ backgroundImage: `url("${development.gallery[1]}")` }}
          />
        </section>

        <section className="development-enquiry">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>MAKE {development.name}<br />YOUR NEXT ADDRESS.</h2>
          <p>Contact STEMATIC Real Estate to enquire about this development.</p>
          <Link href="/contactus" className="hero-button">
            GET IN TOUCH <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
