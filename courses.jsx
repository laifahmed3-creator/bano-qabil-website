import React, { useEffect, useMemo, useState } from "react";
import "../styles/courses.css";

const FALLBACK_COURSE_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect width='640' height='360' fill='%230f3d38'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='22'%3EBano Qabil Course%3C/text%3E%3C/svg%3E";

const COURSE_CATEGORIES = [
  {
    id: "programming",
    title: "Programming & Software Development",
    courses: [
      {
        id: "ai-for-everyone",
        title: "AI for Everyone",
        subtitle:
          "Complete AI Course for Beginners - Understand and Master Generative AI Tools",
        incharge: "Muzammil Bilwani",
        duration: "2 months",
        badge: "Summer Camp",
        image: "/images/course-ai-everyone.jpg",
        overview:
          "A beginner-friendly introduction to artificial intelligence, prompt workflows, and practical AI tools for everyday productivity.",
      },
      {
        id: "backend-nodejs",
        title: "Backend Development with Node.js",
        subtitle:
          "Node.js, Express.js, MongoDB & REST APIs — Building Production Servers the AI-Assisted Way",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-nodejs.jpg",
        overview:
          "Design scalable APIs, authentication flows, database schemas, and server architectures with modern backend tooling.",
      },
      {
        id: "cit-foundations",
        title: "CIT & Programming Foundations",
        subtitle:
          "From Basic Tech Awareness to Programming Mastery — Built for the AI Era",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-cit.jpg",
        overview:
          "Build core computing, file/system literacy, programming logic, and problem-solving fundamentals.",
      },
      {
        id: "computer-info-tech",
        title: "Computer Information and Technology",
        subtitle:
          "Master Essential IT Skills - Google Sheets, Excel, Programming Logic, Prompt Engineering & Git",
        incharge: "Muzammil Bilwani",
        duration: "2 months",
        badge: "Summer Camp",
        image: "/images/course-it.jpg",
        overview:
          "Practical office productivity, spreadsheets, Git basics, and structured prompt engineering.",
      },
      {
        id: "cyber-security-essentials",
        title: "Cyber Security Essentials",
        subtitle:
          "Build an industry-grade cyber security foundation: from core principles to real-world defense, cloud security, and SOC...",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-cyber.jpg",
        overview:
          "Understand threat models, network defense, cloud security basics, and SOC monitoring concepts.",
      },
      {
        id: "data-analytics-bi",
        title: "Data Analytics & Business Intelligence",
        subtitle:
          "Master Google Sheets/Excel, SQL, Python, and Power BI for Real-World Data Analysis",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-data-bi.jpg",
        overview:
          "Clean datasets, write SQL queries, analyze trends in Python, and build interactive Power BI dashboards.",
      },
      {
        id: "devops-foundations",
        title: "DevOps Foundations",
        subtitle:
          "CI/CD, Docker, Kubernetes, AWS & Infrastructure as Code — Modern DevOps with AI-Powered Automation",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-devops.jpg",
        overview:
          "Automate builds, containerize applications, and manage cloud deployments reliably.",
      },
      {
        id: "digital-forensics-hacking",
        title: "Digital Forensic and Ethical Hacking",
        subtitle:
          "From Active Directory Compromise to Digital Forensic Investigation (Mapped to MITRE ATT&CK)",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-forensics.jpg",
        overview:
          "Learn incident response, log analysis, penetration testing concepts, and MITRE ATT&CK mapping.",
      },
      {
        id: "essentials-ai-prompts",
        title: "Essentials for AI & Prompt Mastery",
        subtitle:
          "AI and Prompt Engineering for Everyone — ChatGPT, MidJourney, DALL-E & the Modern Generative AI Toolkit",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-prompts.jpg",
        overview:
          "Craft reliable prompts for text, code, research, and visual generation workflows.",
      },
      {
        id: "frontend-web-dev",
        title: "Frontend Web Development",
        subtitle:
          "HTML, CSS, JavaScript, TypeScript & ReactJS — From Basics to Advanced, Built with Modern AI Coding Tools",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-frontend.jpg",
        overview:
          "Build responsive, accessible user interfaces using semantic HTML, CSS, TypeScript, and React.",
      },
      {
        id: "game-dev-blender",
        title: "Game Development with Blender",
        subtitle:
          "Design High-Fidelity 3D Assets — Master Modeling, Sculpting, and Character Animation in Blender.",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: "Coming Soon",
        image: "/images/course-blender.jpg",
        overview:
          "3D modeling, texturing, rigging, and animation fundamentals for games and media.",
      },
      {
        id: "game-dev-unity",
        title: "Game Development with Unity",
        subtitle:
          "Create Immersive 2D & 3D Games — Master C# Scripting and Advanced Gameplay Systems in Unity.",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: "Coming Soon",
        image: "/images/course-unity.jpg",
        overview:
          "Build physics, UI, AI behaviors, and playable 2D/3D experiences in Unity.",
      },
      {
        id: "generative-ai",
        title: "Generative AI",
        subtitle:
          "Mastering Transformer Architectures, RAG Systems, Fine-Tuning & Multi-Agent Orchestration",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-genai.jpg",
        overview:
          "Develop retrieval-augmented applications, evaluation pipelines, and agentic workflows.",
      },
      {
        id: "mobile-app-flutter",
        title: "Mobile Application Development with Flutter",
        subtitle:
          "Dart & Flutter — Build High-Performance iOS & Android Apps with AI-Assisted Development",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-flutter.jpg",
        overview:
          "Create cross-platform mobile apps with state management, API integration, and native feel.",
      },
      {
        id: "sqa-test-automation",
        title: "SQA & Test Automation",
        subtitle:
          "From Manual Testing to Full Automation with Selenium, Cypress & API Testing — Supercharged with AI Test Generation",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-sqa.jpg",
        overview:
          "Write test plans, automate end-to-end browser flows, and validate REST APIs.",
      },
      {
        id: "ui-ux-figma",
        title: "UI/UX Design with Figma",
        subtitle:
          "Wireframing, Prototyping, Design Systems & User-Centered Design — Enhanced with AI Design Tools",
        incharge: "Muzammil Bilwani",
        duration: "5 months",
        badge: null,
        image: "/images/course-figma.jpg",
        overview:
          "Conduct user flows, build reusable component libraries, and prototype interactive interfaces.",
      },
      {
        id: "web-dev-ai",
        title: "Web Development with AI",
        subtitle:
          "Complete Web Development Course - Learn HTML, CSS & JavaScript from Scratch to Build Responsive Websites",
        incharge: "Muzammil Bilwani",
        duration: "2 months",
        badge: "Summer Camp",
        image: "/images/course-web-ai.jpg",
        overview:
          "Hands-on web fundamentals covering layouts, DOM interactivity, and AI-assisted coding practices.",
      },
    ],
  },
  {
    id: "e-marketing",
    title: "E-Marketing",
    courses: [
      {
        id: "digital-content-creation",
        title: "Digital Content Creation",
        subtitle:
          "Automation-based content business using only a mobile phone, launch and manage monetized social media channels",
        incharge: "Haris Alam",
        duration: "5 months",
        badge: null,
        image: "/images/course-content.jpg",
        overview:
          "Plan short-form scripts, batch-produce mobile videos, and grow audience-first channels.",
      },
      {
        id: "digital-journalism",
        title: "Digital Journalism",
        subtitle:
          "Mobile Journalism & Content Creation - Video Production, Editing & Social Media Strategy",
        incharge: "Haris Alam",
        duration: "5 months",
        badge: null,
        image: "/images/course-journalism.jpg",
        overview:
          "Report, shoot, edit, and publish factual stories tailored for digital platforms.",
      },
      {
        id: "digital-marketing",
        title: "Digital Marketing",
        subtitle:
          "Complete Digital Marketing Course - Social Media, SEO, Google Ads & Freelancing Success",
        incharge: "Haris Alam",
        duration: "5 months",
        badge: null,
        image: "/images/course-marketing.jpg",
        overview:
          "Learn search optimization, paid campaigns, funnel tracking, and client acquisition.",
      },
      {
        id: "social-media-management",
        title: "Social Media Management",
        subtitle:
          "Social Media Manager Course - Facebook, Instagram Marketing, Content Strategy & Analytics",
        incharge: "Haris Alam",
        duration: "2 months",
        badge: "Summer Camp",
        image: "/images/course-smm.jpg",
        overview:
          "Build content calendars, manage community engagement, and measure campaign ROI.",
      },
    ],
  },
  {
    id: "e-commerce",
    title: "E-Commerce",
    courses: [
      {
        id: "ecommerce-complete",
        title: "Complete E-Commerce Course",
        subtitle:
          "Launch, manage, and scale online stores with product sourcing, conversion funnels, and fulfillment",
        incharge: "Ammad Alam",
        duration: "5 months",
        badge: null,
        image: "/images/course-ecom-1.jpg",
        overview:
          "End-to-end store setup, catalog management, payments, and order operations.",
      },
      {
        id: "ecommerce-platforms",
        title: "E-Commerce Platforms & Marketplaces",
        subtitle:
          "Sell across Shopify, Amazon, Daraz, and multi-channel e-commerce platforms",
        incharge: "Ammad Alam",
        duration: "5 months",
        badge: null,
        image: "/images/course-ecom-2.jpg",
        overview:
          "Optimize listings, pricing, inventory sync, and marketplace compliance.",
      },
      {
        id: "ecommerce-growth",
        title: "E-Commerce Operations & Growth",
        subtitle:
          "Retention, analytics, ad attribution, and scaling profitable online retail",
        incharge: "Ammad Alam",
        duration: "5 months",
        badge: null,
        image: "/images/course-ecom-3.jpg",
        overview:
          "Track unit economics, improve repeat purchases, and automate customer support.",
      },
    ],
  },
  {
    id: "graphics-animation",
    title: "Graphics & Video Animation",
    courses: [
      {
        id: "graphic-designing",
        title: "Graphic Designing",
        subtitle:
          "Learn Graphic Design - Master Adobe Illustrator & Photoshop for Professional Branding",
        incharge: "Haris Alam",
        duration: "5 months",
        badge: null,
        image: "/images/course-graphic-design.jpg",
        overview:
          "Typography, layout systems, vector logos, brand identity kits, and print/digital assets.",
      },
      {
        id: "video-editing-animations",
        title: "Video Editing & Animations",
        subtitle:
          "Professional Video Editing Course - Master Adobe Premiere Pro & After Effects for Motion Graphics",
        incharge: "Haris Alam",
        duration: "5 months",
        badge: null,
        image: "/images/course-video-animation.jpg",
        overview:
          "Cutting, color grading, sound design, keyframe motion graphics, and kinetic typography.",
      },
    ],
  },
];

export default function Courses({ onNavigate = () => {} }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeCourse, setActiveCourse] = useState(null);

  useEffect(() => {
    if (!activeCourse) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveCourse(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCourse]);

  const totalCourses = useMemo(
    () =>
      COURSE_CATEGORIES.reduce((sum, cat) => sum + cat.courses.length, 0),
    []
  );

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();

    return COURSE_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || cat.id === selectedCategory
    )
      .map((cat) => {
        if (!q) return cat;
        const matches = cat.courses.filter(
          (course) =>
            course.title.toLowerCase().includes(q) ||
            course.subtitle.toLowerCase().includes(q) ||
            course.incharge.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
        );
        return { ...cat, courses: matches };
      })
      .filter((cat) => cat.courses.length > 0);
  }, [search, selectedCategory]);

  const handleImageError = (event) => {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "true";
    img.src = FALLBACK_COURSE_IMAGE;
  };

  return (
    <main className="courses-page">
      {/* Hero */}
      <section className="courses-hero">
        <div className="courses-hero-shape courses-hero-shape-left" />
        <div className="courses-hero-shape courses-hero-shape-right" />
        <div className="courses-hero-content">
          <span className="courses-pill">
            📚 {totalCourses} Professional Courses
          </span>
          <h1>IT &amp; Technology Courses in Pakistan</h1>
          <h2>Master In-Demand Skills with Expert Instructors</h2>
          <p>
            Transform your career with our comprehensive range of professional
            courses. Master in-demand skills in Web Development, Cyber Security,
            Python, AI, Digital Marketing, and more with expert instructors.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="courses-toolbar-wrap">
        <div className="courses-container courses-toolbar">
          <label className="courses-search-box" htmlFor="courses-search">
            <span aria-hidden="true">🔍</span>
            <input
              id="courses-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses by name, topic, or description..."
            />
          </label>

          <select
            className="courses-select"
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {COURSE_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.title}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Category Sections */}
      <section className="courses-sections">
        <div className="courses-container">
          {filteredCategories.length === 0 ? (
            <div className="courses-empty">
              <h3>No courses found</h3>
              <p>Try clearing your search or switching categories.</p>
              <button
                type="button"
                className="courses-btn-primary"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("all");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => (
              <div className="courses-category" key={category.id}>
                <div className="courses-category-head">
                  <h2>{category.title}</h2>
                  <span>{category.courses.length} Courses Available</span>
                  <div className="courses-category-bar" />
                </div>

                <div className="courses-grid">
                  {category.courses.map((course) => (
                    <article className="course-card" key={course.id}>
                      <div className="course-card-media">
                        {course.badge && (
                          <span
                            className={`course-badge ${
                              course.badge === "Coming Soon" ? "is-soon" : ""
                            }`}
                          >
                            {course.badge}
                          </span>
                        )}
                        <img
                          src={course.image}
                          alt={course.title}
                          loading="lazy"
                          onError={handleImageError}
                        />
                      </div>

                      <div className="course-card-body">
                        <h3>{course.title}</h3>
                        <p className="course-subtitle">{course.subtitle}</p>

                        <div className="course-meta">
                          <div>👤 Incharge: {course.incharge}</div>
                          <div>🕒 Duration: {course.duration}</div>
                        </div>

                        <button
                          type="button"
                          className="course-details-btn"
                          onClick={() =>
                            setActiveCourse({
                              ...course,
                              category: category.title,
                            })
                          }
                        >
                          View Details &rarr;
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="courses-cta">
        <div className="courses-cta-inner">
          <h2>Ready to Start Your Learning Journey?</h2>
          <p>
            Join thousands of students who have transformed their careers with
            Bano Qabil. Get started today!
          </p>
          <button
            type="button"
            className="courses-cta-btn"
            onClick={() => {
              onNavigate("contact");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Get in Touch &rarr;
          </button>
          <button
            type="button"
            className="courses-cta-link"
            onClick={() => {
              onNavigate("about");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Learn More
          </button>
        </div>
      </section>

      {/* Course Details Modal */}
      {activeCourse && (
        <div
          className="course-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          onClick={() => setActiveCourse(null)}
        >
          <div className="course-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="course-modal-close"
              aria-label="Close course details"
              onClick={() => setActiveCourse(null)}
            >
              &times;
            </button>

            <span className="course-modal-cat">{activeCourse.category}</span>
            <h3 id="course-modal-title">{activeCourse.title}</h3>
            <p className="course-modal-sub">{activeCourse.subtitle}</p>
            <p className="course-modal-overview">{activeCourse.overview}</p>

            <div className="course-modal-meta">
              <span>👤 Incharge: {activeCourse.incharge}</span>
              <span>🕒 Duration: {activeCourse.duration}</span>
            </div>

            <div className="course-modal-actions">
              <button
                type="button"
                className="courses-btn-primary"
                onClick={() => {
                  setActiveCourse(null);
                  onNavigate("contact");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Inquire / Register
              </button>
              <button
                type="button"
                className="courses-btn-ghost"
                onClick={() => setActiveCourse(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
