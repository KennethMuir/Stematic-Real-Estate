import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

const experiences = [
  {
    number: "01",
    title: "Fitness",
    description:
      "Guided classes, movement sessions and shared fitness experiences that make an active lifestyle part of everyday living.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    title: "Entertainment",
    description:
      "Thoughtfully planned entertainment and shared occasions that bring residents together and make more of home life.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    title: "Gastronomy",
    description:
      "Dining experiences and food-led gatherings that make discovering good food and sharing a table part of the community.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "04",
    title: "Work",
    description:
      "Spaces and opportunities that support productivity, flexible routines and the balance between professional and personal life.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "05",
    title: "Resident Events",
    description:
      "Curated gatherings, celebrations and activities that create opportunities to meet neighbours and build lasting connections.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "06",
    title: "Kids Zone",
    description:
      "Engaging activities and shared experiences designed to give younger residents room to learn, play and make friendships.",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "07",
    title: "Wellness",
    description:
      "Restorative experiences that encourage balance, personal wellbeing and moments to slow down.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85",
  },
];

const developments = [
  {
    name: "Enaki Forestside",
    descriptor: "A residential resort town",
    location: "Nyari, Nairobi",
    href: "/enakiforestside",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "1870 West",
    descriptor: "The crown jewel",
    location: "Westlands, Nairobi",
    href: "/1870west",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Nouveau",
    descriptor: "The future of city living",
    location: "Lenana Road, Nairobi",
    href: "/nouveau",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Enrogue",
    descriptor: "Contemporary urban living",
    location: "Kileleshwa, Nairobi",
    href: "/enrogue",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Ankori",
    descriptor: "Urban resort residences",
    location: "Westlands, Nairobi",
    href: "/ankori",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Coco",
    descriptor: "Vibrant residences",
    location: "Brookside, Nairobi",
    href: "/coco",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Elysian",
    descriptor: "A limited-edition investment",
    location: "General Mathenge, Nairobi",
    href: "/elysian",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=85",
  },
];

export const metadata = {
  title: "Elevate by STEMATIC | Experiences Beyond Home",
  description:
    "Discover Elevate by STEMATIC: fitness, wellness, dining, entertainment and community experiences designed to enrich residential living.",
};

export default function ElevateBySTEMATICPage() {
  return (
    <>
      <SiteHeader />
      <main className="elevate-page">
        <section className="elevate-hero">
          <div className="elevate-hero-shade" />
          <div className="elevate-hero-content">
            <span className="eyebrow">STEMATIC REAL ESTATE PRESENTS</span>
            <p className="elevate-overline">A MORE MEANINGFUL WAY TO LIVE</p>
            <h1>ELEVATE<br /><em>YOUR EVERYDAY.</em></h1>
            <p>
              Life beyond the home should be as considered as the home itself.
              Discover experiences that bring people together, inspire wellbeing
              and make every day more rewarding.
            </p>
            <a href="#elevate-experiences" className="hero-button">
              DISCOVER THE EXPERIENCES <span aria-hidden="true">↗</span>
            </a>
          </div>
          <span className="elevate-hero-caption">MORE THAN A PLACE TO LIVE</span>
        </section>

        <section className="elevate-intro section-pad">
          <div className="elevate-intro-heading">
            <span className="eyebrow">THE STEMATIC EXPERIENCE</span>
            <h2>HOME IS JUST<br />THE <em>BEGINNING.</em></h2>
          </div>
          <div className="elevate-intro-copy">
            <p>
              Elevate by STEMATIC is an approach to residential living that looks
              beyond architecture and amenities to consider the experiences
              that make a place feel like home.
            </p>
            <p>
              Through fitness, wellness, dining, leisure, work and community
              activities, Elevate creates more opportunities for residents to
              use shared spaces, connect with neighbours and enjoy where they
              live.
            </p>
            <p>
              It is about bringing spaces to life and creating a stronger sense
              of belonging in the places we call home.
            </p>
          </div>
        </section>

        <section className="elevate-experiences" id="elevate-experiences">
          <div className="elevate-section-heading">
            <span className="eyebrow">SEVEN SIGNATURE EXPERIENCES</span>
            <h2>MADE FOR LIVING.<br /><em>DESIGNED TO CONNECT.</em></h2>
            <p>
              A considered mix of experiences creates more reasons to gather,
              discover, move and unwind.
            </p>
          </div>

          <div className="elevate-experience-grid">
            {experiences.map((experience) => (
              <article className="elevate-experience-card" key={experience.number}>
                <div
                  className="elevate-experience-image"
                  role="img"
                  aria-label={`${experience.title} experience`}
                  style={{ backgroundImage: `url("${experience.image}")` }}
                />
                <div className="elevate-experience-content">
                  <span>{experience.number}</span>
                  <h3>{experience.title}</h3>
                  <p>{experience.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="elevate-community">
          <div className="elevate-community-image" role="img" aria-label="Residents enjoying a shared community space" />
          <div className="elevate-community-copy">
            <span className="eyebrow">THE POWER OF BELONGING</span>
            <h2>BETTER TOGETHER.<br /><em>EVERY DAY.</em></h2>
            <p>
              A fitness class can become a familiar morning ritual. A shared
              meal can become a new friendship. A community gathering can turn
              neighbours into a close-knit community.
            </p>
            <p>
              Elevate is about creating the opportunities for these everyday
              moments to happen naturally.
            </p>
            <Link href="/contactus" className="text-link">
              CONNECT WITH STEMATIC <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="elevate-developments section-pad">
          <div className="elevate-section-heading">
            <span className="eyebrow">A LIFESTYLE THAT TRAVELS</span>
            <h2>DEVELOPMENTS<br /><em>WELCOMING ELEVATE.</em></h2>
            <p>
              Explore developments in the STEMATIC portfolio and discover places
              designed around more considered ways of living.
            </p>
          </div>
          <div className="elevate-development-grid">
            {developments.map((development) => (
              <Link
                href={development.href}
                className="elevate-development-card"
                key={development.name}
              >
                <div
                  className="elevate-development-image"
                  role="img"
                  aria-label={`${development.name} illustrative property image`}
                  style={{ backgroundImage: `url("${development.image}")` }}
                />
                <div className="elevate-development-content">
                  <span>{development.location}</span>
                  <h3>{development.name}</h3>
                  <p>{development.descriptor}</p>
                  <strong>VIEW DEVELOPMENT ↗</strong>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="elevate-closing">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>MAKE ROOM<br />FOR MORE.</h2>
          <p>Discover a home and a community that give you more to experience.</p>
          <Link href="/developments" className="hero-button">
            EXPLORE DEVELOPMENTS <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
