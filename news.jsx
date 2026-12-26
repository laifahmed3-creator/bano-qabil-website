import React from "react";
import "../styles/news.css";

const NEWS_ITEMS = [
  {
    id: "fall-session-5",
    category: "Announcements",
    date: "1 August 2026",
    title: "Registration Open for BanoQabil 5.0 Fall Session",
    description: "Enrol Now in 100% free industry-based IT courses",
    image: "/images/news1.jpg",
  },
  {
    id: "convocation-4",
    category: "Events",
    date: "20 July 2026",
    title: "BanoQabil 4th Annual Convocation",
    description:
      "Pakistan's Largest Convocation, held at UBL Sports Complex, Karachi, celebrating more than 10,000 graduates.",
    image: "/images/news2.jpg",
  },
  {
    id: "alibaba-mou",
    category: "Partnerships",
    date: "4 May 2026",
    title: "Alibaba Cloud and Alkhidmat Foundation Pakistan Sign MoU to Advance AI and...",
    description:
      "Alibaba Cloud and Alkhidmat Foundation Pakistan have signed MoU in Islamabad to establish dedicated Alibaba Cloud Training Centers in Pakistan under Alkhidmat's...",
    image: "/images/news3.jpg",
  },
  {
    id: "bq-5-open",
    category: "Announcements",
    date: "16 January 2026",
    title: "BanoQabil 5.0 — Registration Open",
    description:
      "BanoQabil 5.0 registrations are now open with advanced AI-driven courses. Don't wait — register yourself now.",
    image: "/images/news4.jpg",
  },
  {
    id: "cega-mou",
    category: "Partnerships",
    date: "4 December 2025",
    title: "Strategic MoU with CEGA for Gaming & Animation",
    description:
      "Empowering youth and supporting startups to position Pakistan as a regional hub for creative technology in gaming and animation sectors",
    image: "/images/news5.jpg",
  },
  {
    id: "nexus-summit",
    category: "Events",
    date: "27 October 2025",
    title: "BanoQabil Nexus Summit 2025 – Certificate Distribution Ceremony",
    description:
      "Distinguished industry leaders and experts honored emerging innovators and entrepreneurs at our Incubation Center's prestigious certification event.",
    image: "/images/news6.jpg",
  },
  {
    id: "graduation-3",
    category: "Achievements",
    date: "22 June 2025",
    title: "Bano Qabil Graduation Ceremony 3.0!",
    description:
      "Celebrating excellence as hundreds of graduates receive their certificates and step into promising tech careers",
    image: "/images/news7.jpg",
  },
  {
    id: "fossphorus-mou",
    category: "Partnerships",
    date: "14 May 2025",
    title: "MoU Signing Ceremony with Fossphorus",
    description:
      "Strategic partnership established for Satellite Incubation Center to provide youth with hands-on industry experience and advanced learning opportunities",
    image: null, // Shows clean fallback header matching the screenshot
  },
];

export default function News({ onNavigate = () => {} }) {
  return (
    <main className="news-page">
      {/* Hero Banner */}
      <section className="news-hero">
        <div className="news-hero-shape news-hero-shape-left" />
        <div className="news-hero-shape news-hero-shape-right" />
        <div className="news-hero-content">
          <span className="news-pill">Latest Updates</span>
          <h1>News &amp; Announcements</h1>
          <h2>Stay Informed. Stay Connected. Stay Inspired.</h2>
          <p>
            Discover the latest developments, achievements, and milestones from
            Bano Qabil as we continue to empower Pakistani youth through free IT
            education.
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <nav className="news-breadcrumb" aria-label="Breadcrumb">
        <div className="news-container">
          <button
            type="button"
            className="news-breadcrumb-link"
            onClick={() => {
              onNavigate("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Home
          </button>
          <span className="news-breadcrumb-sep">/</span>
          <span className="news-breadcrumb-current">News</span>
        </div>
      </nav>

      {/* News Grid */}
      <section className="news-grid-section">
        <div className="news-container">
          <div className="news-grid">
            {NEWS_ITEMS.map((item) => (
              <article className="news-card" key={item.id}>
                <div className={`news-card-media ${!item.image ? "is-empty" : ""}`}>
                  <span className="news-badge">{item.category}</span>
                  {item.image && <img src={item.image} alt={item.title} />}
                </div>
                <div className="news-card-body">
                  <div className="news-date">📅 {item.date}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="news-cta">
        <div className="news-cta-inner">
          <h2>Ready to Start Your Learning Journey?</h2>
          <p>
            Join thousands of students transforming their careers through free
            IT education with Bano Qabil.
          </p>
          <button
            type="button"
            className="news-cta-btn"
            onClick={() => {
              onNavigate("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Browse Courses
          </button>
          <button
            type="button"
            className="news-cta-link"
            onClick={() => {
              onNavigate("contact");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Contact Us
          </button>
        </div>
      </section>
    </main>
  );
}
