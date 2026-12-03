"use client";

import Link from "next/link";
import { useState } from "react";

const buyLinks = [
  { label: "Developments", href: "/developments" },
  { label: "Buy Commercial", href: "/buycommercial" },
  { label: "Buy Land", href: "/buyland" },
];

const rentLinks = [
  { label: "Residential", href: "/rentresidential" },
  { label: "Commercial", href: "/rentcommercial" },
];

const moreLinks = [
  { label: "Services", href: "/services" },
  { label: "Careers", href: "/careers" },
  { label: "Virtual Tours", href: "/virtualtours" },
  { label: "Privacy Policy", href: "/privacypolicy" },
];

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Sibyl Real Estate home">
      <span className="brand-mark" aria-hidden="true" />
      <span className="brand-wordmark">
        <span className="brand-main">SIBYL</span>
        <span className="brand-sub">CONSULT</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  function closeMenus() {
    setOpenMenu(null);
    setMobileOpen(false);
  }

  function dropdown(
    label: string,
    key: string,
    links: { label: string; href: string }[],
  ) {
    const isOpen = openMenu === key;

    return (
      <div
        className={`nav-dropdown ${isOpen ? "is-open" : ""}`}
        onMouseEnter={() => setOpenMenu(key)}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <button
          className="nav-link nav-dropdown-trigger"
          type="button"
          aria-expanded={isOpen}
          onClick={() => setOpenMenu(isOpen ? null : key)}
        >
          {label}
          <span className="chevron" aria-hidden="true" />
        </button>
        <div className="dropdown-panel">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={closeMenus}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="header-top-inner">
          <span>REAL ESTATE. REIMAGINED.</span>
          <Link href="/contactus">GET IN TOUCH <span aria-hidden="true">↗</span></Link>
        </div>
      </div>

      <div className="header-main">
        <div className="header-inner">
          <Brand />

          <button
            className={`mobile-menu-toggle ${mobileOpen ? "active" : ""}`}
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`main-nav ${mobileOpen ? "mobile-open" : ""}`} aria-label="Main navigation">
            {dropdown("BUY", "buy", buyLinks)}
            {dropdown("RENT", "rent", rentLinks)}
            <Link className="nav-link" href="/elevatebysibyl" onClick={closeMenus}>ELEVATE BY SIBYL</Link>
            <Link className="nav-link" href="/sibylindex" onClick={closeMenus}>SIBYL INDEX</Link>
            <Link className="nav-link" href="/insights" onClick={closeMenus}>INSIGHTS</Link>
            <Link className="nav-link" href="/contactus" onClick={closeMenus}>CONTACT</Link>
            {dropdown("MORE", "more", moreLinks)}
            <Link className="mobile-contact-link" href="/contactus" onClick={closeMenus}>GET IN TOUCH ↗</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <Brand />
          <p className="footer-tagline">REAL ESTATE.<br />REIMAGINED.</p>
          <p className="footer-intro">
            Driving lifestyle transformation and wealth creation through
            innovative real estate solutions and data-driven property services.
          </p>
        </div>

        <div className="footer-contact">
          <span className="footer-label">SIBYL REAL ESTATE</span>
          <p>ABC PLACE, WAIYAKI WAY<br />P.O. BOX 14090 - 00800<br />NAIROBI, KENYA</p>
          <a href="tel:+254742815261">+254 742 815261</a>
          <a href="mailto:hello@sibylrealestate.com">HELLO@SIBYL REAL ESTATE.COM</a>
        </div>

        <div className="footer-links">
          <span className="footer-label">COMPANY</span>
          <Link href="/services">Services</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/contactus">Get in touch</Link>
          <Link href="/privacypolicy">Privacy policy</Link>
        </div>

        <div className="footer-links">
          <span className="footer-label">EXPLORE</span>
          <Link href="/">Sibyl home</Link>
          <Link href="/developments">Property for sale</Link>
          <Link href="/rentresidential">Property to let</Link>
          <Link href="/living-collection">Living Collection</Link>
          <Link href="/investment-collection">Investment Collection</Link>
          <Link href="/sibylindex">Sibyl Index</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 SIBYL REAL ESTATE. ALL RIGHTS RESERVED.</span>
        <div className="footer-social">
          <a href="https://www.instagram.com/hassconsult/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a>
          <a href="https://www.linkedin.com/in/sibyl-joy-ongiri-057b62240/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
        <span>NAIROBI, KENYA</span>
        <a
          className="footer-created-by"
          href="https://keitiemdigitallabs.com"
          aria-label="Created by KEITIEM Digital Labs — visit keitiemdigitallabs.com"
        >
          Created by <strong>KEITIEM Digital Labs</strong>
        </a>
      </div>
    </footer>
  );
}
