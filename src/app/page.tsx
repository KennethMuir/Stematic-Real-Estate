"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

const heroSlides = [
  {
    eyebrow: "ATLANTIS",
    title: "RIDE HIGH",
    description: "A new expression of coastal living. Discover a destination shaped by the ocean.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90",
    link: "/developments",
    action: "DISCOVER MORE",
  },
  {
    eyebrow: "NEW FEATURES",
    title: "THE NEW AGE OF LIVING",
    description: "Experience seamless living wrapped in resort-style comfort.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90",
    link: "/elevate",
    action: "KNOW MORE",
  },
  {
    eyebrow: "PROPERTY INTELLIGENCE",
    title: "EXPLORE PROPERTY INSIGHTS",
    description: "Peruse a carefully curated perspective on lifestyle, buying and property investment in Kenya.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2200&q=90",
    link: "/insights",
    action: "START READING",
  },
];

const latestLaunches = [
  {
    name: "SENSEI",
    location: "NYALI",
    descriptor: "BEACHFRONT RESIDENCES",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85",
    href: "/sensei",
  },
  {
    name: "ENCHANTING OAKS",
    location: "GREVILLEA GROVE",
    descriptor: "LUXURY VILLAS",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1100&q=85",
    href: "/enchantingoaks",
  },
  {
    name: "ANKORI",
    location: "WESTLANDS",
    descriptor: "URBAN RESORT RESIDENCES",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1100&q=85",
    href: "/ankori",
  },
  {
    name: "KAI",
    location: "DIANI",
    descriptor: "SEASIDE ESCAPE",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1100&q=85",
    href: "/kai",
  },
];

const constructionProjects = [
  {
    name: "NOUVEAU",
    location: "LENANA ROAD",
    descriptor: "FUTURE OF CITY LIVING",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85",
    href: "/nouveau",
  },
  {
    name: "1870 WEST",
    location: "WESTLANDS",
    descriptor: "LUXURY APARTMENTS",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=85",
    href: "/1870west",
  },
  {
    name: "COCO",
    location: "BROOKSIDE",
    descriptor: "VIBRANT RESIDENCES",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85",
    href: "/coco",
  },
  {
    name: "NATURA",
    location: "LAVINGTON",
    descriptor: "LUXURY VILLAS",
    image: "https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1100&q=85",
    href: "/natura",
  },
];

const communityImages = [
  {
    label: "LIVING TOWNSIDE",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "FOREST CAFE",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "ELEVATE",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "LIVING PARKSIDE",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  },
];

function SectionIntro({
  eyebrow,
  title,
  description,
  link,
  linkText,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  link?: string;
  linkText?: string;
}) {
  return (
    <div className="section-intro">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {link && (
        <Link className="text-link" href={link}>
          {linkText ?? "EXPLORE"} <span aria-hidden="true">↗</span>
        </Link>
      )}
    </div>
  );
}

function ProjectCard({
  project,
}: {
  project: {
    name: string;
    location: string;
    descriptor: string;
    image: string;
    href: string;
  };
}) {
  return (
    <Link href={project.href} className="project-card">
      <div
        className="project-card-image"
        role="img"
        aria-label={`${project.name} property`}
        style={{ backgroundImage: `url("${project.image}")` }}
      >
        <span className="project-card-arrow" aria-hidden="true">↗</span>
      </div>
      <div className="project-card-caption">
        <span>{project.location}</span>
        <h3>{project.name}</h3>
        <p>{project.descriptor}</p>
      </div>
    </Link>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const slide = heroSlides[activeSlide];

  function changeSlide(direction: number) {
    setActiveSlide((current) =>
      (current + direction + heroSlides.length) % heroSlides.length,
    );
  }

  return (
    <>
      <SiteHeader />

      <main>
        <section
          className="hero"
          style={{ backgroundImage: `url("${slide.image}")` }}
          aria-label="Featured STEMATIC Real Estate development"
        >
          <div className="hero-shade" />
          <div className="hero-content">
            <span className="hero-eyebrow">{slide.eyebrow}</span>
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>
            <Link href={slide.link} className="hero-button">
              {slide.action} <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="hero-controls">
            <button type="button" onClick={() => changeSlide(-1)} aria-label="Previous slide">←</button>
            <div className="hero-dots">
              {heroSlides.map((item, index) => (
                <button
                  type="button"
                  key={item.title}
                  className={index === activeSlide ? "active" : ""}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={index === activeSlide ? "true" : undefined}
                />
              ))}
            </div>
            <button type="button" onClick={() => changeSlide(1)} aria-label="Next slide">→</button>
          </div>
          <span className="hero-side-label">STEMATIC REAL ESTATE · NAIROBI</span>
        </section>

        <section className="feature-strip">
          <Link href="/elevate" className="feature-tile feature-tile-one">
            <span className="eyebrow">NEW FEATURES</span>
            <h2>DISCOVER<br />THE NEW</h2>
            <strong>Age of Living</strong>
            <p>Experience seamless living wrapped in resort-style comfort.</p>
            <span className="feature-action">KNOW MORE ↗</span>
          </Link>
          <Link href="/developments" className="feature-tile feature-tile-two">
            <span className="eyebrow">EXPLORE</span>
            <h2>BREATHTAKING<br />DEVELOPMENTS</h2>
            <p>Explore our properties for sale inspired by innovation and design.</p>
            <span className="feature-action">EXPLORE ↗</span>
          </Link>
          <Link href="/insights" className="feature-tile feature-tile-three">
            <span className="eyebrow">KNOW MORE</span>
            <h2>EXPLORE PROPERTY<br />INSIGHTS</h2>
            <p>Peruse a carefully curated blog for lifestyle, buying and property investment in Kenya.</p>
            <span className="feature-action">START READING ↗</span>
          </Link>
        </section>

        <section className="projects-section section-pad">
          <SectionIntro
            eyebrow="PROPERTY PORTFOLIO"
            title="DEVELOPMENTS"
            description="STEMATIC Real Estate offers high-end homes for sale all over Nairobi. Our developments are conceptualised by our development team as high-quality assets, using a data-driven approach in planning and design to gear property for high rental returns and an escalated rate of capital growth."
            link="/developments"
            linkText="VIEW ALL DEVELOPMENTS"
          />
          <div className="collection-heading">
            <span className="eyebrow">LATEST LAUNCHES</span>
            <span className="collection-rule" />
          </div>
          <div className="project-grid">
            {latestLaunches.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section className="construction-section section-pad">
          <SectionIntro
            eyebrow="DESIGN. QUALITY. LIFESTYLE."
            title="DEVELOPMENTS"
            description="Each of our developments has its own unique design aesthetic. Our real estate developments in Kenya are focused around providing a luxurious lifestyle."
            link="/developments"
            linkText="VIEW ALL DEVELOPMENTS"
          />
          <div className="collection-heading">
            <span className="eyebrow">UNDER CONSTRUCTION</span>
            <span className="collection-rule" />
          </div>
          <div className="project-grid">
            {constructionProjects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section className="community-section">
          <div className="community-heading">
            <span className="eyebrow">FEATURED COMMUNITY</span>
            <h2>ENAKI RESORT TOWN</h2>
            <p>A destination shaped around nature, connection and a more elevated way of living.</p>
            <Link className="light-outline-button" href="/enakiforestside">DISCOVER ENAKI ↗</Link>
          </div>
          <div className="community-grid">
            {communityImages.map((item) => (
              <div className="community-card" key={item.label}>
                <div
                  className="community-image"
                  role="img"
                  aria-label={item.label}
                  style={{ backgroundImage: `url("${item.image}")` }}
                />
                <span>ENAKI | {item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="index-section">
          <div className="index-copy">
            <span className="eyebrow">DATA DRIVEN DECISIONS</span>
            <h2>THE STEMATIC<br /><em>INDEX</em></h2>
            <p>
              STEMATIC Real Estate is committed to the quarterly publication of The STEMATIC
              Property Index. This has proven over the last decade to be a real
              estate tool for investors, homeowners, the financial industry and
              consumers, providing current and historical information about
              house price inflation and helping people make informed property
              investment decisions in Kenya.
            </p>
            <Link href="/property-index" className="index-button">TAKE ME THERE ↗</Link>
          </div>
          <div className="index-visual">
            <div className="index-visual-image" />
            <div className="index-stat">
              <span>PROPERTY INTELLIGENCE</span>
              <strong>INNATE<br />EXPERIENCE</strong>
            </div>
            <div className="index-chart">
              <span>STATISTICAL PROWESS</span>
              <div className="chart-bars" aria-label="Illustrative property market trend">
                {[32, 46, 39, 56, 52, 68, 61, 80, 74, 94].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="closing-cta">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>FIND YOUR PLACE<br />IN THE WORLD.</h2>
          <Link href="/contactus" className="hero-button">GET IN TOUCH ↗</Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
