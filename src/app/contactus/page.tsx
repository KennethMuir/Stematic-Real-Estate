import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { ContactNewsletter } from "@/components/contact-newsletter";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with STEMATIC Real Estate. Contact our Nairobi office, speak to our team or visit us at ABC Place, Waiyaki Way.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main className="contact-page">
        <section className="contact-heading">
          <span className="eyebrow">STEMATIC REAL ESTATE</span>
          <h1>GET IN TOUCH</h1>
          <p>
            We would love to hear from you. Reach out to our team or visit
            our offices at ABC Place, Nairobi.
          </p>
        </section>

        <section className="contact-information" aria-label="Contact information">
          <div className="contact-information-column">
            <span className="contact-section-label">GET IN TOUCH</span>
            <div className="contact-detail">
              <span className="contact-detail-symbol" aria-hidden="true">☎</span>
              <div>
                <a href="tel:+254742815261">+254 742 815261</a>
                <a href="tel:+254742815261">+254 742 815261</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-symbol" aria-hidden="true">✉</span>
              <a href="mailto:hello@stematicrealestate.com">hello@stematicrealestate.com</a>
            </div>
          </div>

          <div className="contact-information-column">
            <span className="contact-section-label">WORKING HOURS</span>
            <div className="contact-hours">
              <div>
                <h2>MONDAY - FRIDAY</h2>
                <p>8.00 AM - 5.00 PM</p>
              </div>
              <div>
                <h2>SATURDAY</h2>
                <p>9.00 AM - 1.00 PM</p>
              </div>
            </div>
          </div>

          <div className="contact-information-column">
            <span className="contact-section-label">WE&apos;RE SOCIAL</span>
            <p className="contact-social-intro">
              Connect with STEMATIC Real Estate and follow our latest updates.
            </p>
            <div className="contact-social-links">
              <a href="https://www.instagram.com/hassconsult/" target="_blank" rel="noreferrer">
                INSTAGRAM ↗
              </a>
</div>
          </div>
        </section>

        <section className="contact-location">
          <div className="contact-location-copy">
            <span className="contact-section-label">WHERE WE&apos;RE LOCATED</span>
            <h2>STEMATIC REAL ESTATE</h2>
            <address>
              ABC PLACE, WAIYAKI WAY<br />
              P.O. BOX 14090 - 00800<br />
              NAIROBI, KENYA
            </address>
            <a href="tel:+254742815261">+254 742 815261</a>
            <a href="mailto:hello@stematicrealestate.com">HELLO@STEMATICREALESTATE.COM</a>
            <a
              className="contact-directions"
              href="https://www.google.com/maps/search/?api=1&query=ABC+Place+Waiyaki+Way+Nairobi+Kenya"
              target="_blank"
              rel="noreferrer"
            >
              GET DIRECTIONS ↗
            </a>
          </div>

          <div className="contact-map">
            <iframe
              title="STEMATIC Real Estate office location at ABC Place, Nairobi"
              src="https://maps.google.com/maps?q=ABC%20Place%2C%20Waiyaki%20Way%2C%20Nairobi%2C%20Kenya&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <section className="contact-subscribe">
          <div>
            <span className="contact-section-label">STAY CONNECTED</span>
            <h2>SUBSCRIBE</h2>
            <p>Keep up with STEMATIC Real Estate news and property updates.</p>
          </div>
          <ContactNewsletter />
        </section>

        <section className="contact-closing">
          <span className="eyebrow">STEMATIC REAL ESTATE</span>
          <h2>WE&apos;LL BE IN TOUCH.</h2>
          <Link href="/developments" className="hero-button">
            EXPLORE OUR DEVELOPMENTS <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}